"""Build the browser highway graph from Natural Earth 1:10m Roads v5.0.0.

Run from the repository root with Python 3, numpy, scipy, shapely 2 and pyshp:
python scripts/build-roads.py path/to/ne_10m_roads.zip
https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_roads.zip
"""
import gzip
import sys
from pathlib import Path

import numpy as np
import shapefile
import shapely as geo
from scipy.spatial import cKDTree


def highways(path):
    with shapefile.Reader(path) as reader:
        for feature in reader.iterShapeRecords():
            attrs, shape = feature.record, feature.shape
            if attrs.featurecla != 'Road' or attrs.type.startswith('Ferry') or attrs.type == 'Track':
                continue
            if attrs.expressway:
                rank = 0
            elif attrs.type in ('Major Highway', 'Beltway', 'Bypass'):
                rank = 1
            elif attrs.type == 'Secondary Highway' or attrs.scalerank < 8:
                rank = 2
            else:
                rank = 3
            for start, end in zip(shape.parts, [*shape.parts[1:], len(shape.points)]):
                if end > start + 1:
                    yield geo.LineString(shape.points[start:end]), rank


def build(source):
    lines, ranks = map(np.asarray, zip(*highways(source)))
    # Split crossings into graph junctions before simplifying the bends.
    parts = geo.get_parts(geo.node(geo.multilinestrings(lines)))
    parts = parts[geo.length(parts) > 0.00001]
    parents = geo.STRtree(lines).nearest(geo.line_interpolate_point(parts, .5, normalized=True))
    simple = geo.simplify(parts, .006, preserve_topology=False)
    keep = geo.length(simple) > 0.00001
    parents = parents[keep]
    parts = geo.segmentize(simple[keep], .095)
    xy, part_ids = geo.get_coordinates(parts, return_index=True)
    # Sorted latitude permits a narrow binary search for nearby roads.
    coords, ids = np.unique(np.rint(xy[:, ::-1]*1000).astype('i4'), axis=0, return_inverse=True)
    ids = ids.ravel()
    links = [dict() for _ in coords]

    def connect(a, b, rank):
        if a != b:
            cost = min(rank, links[a].get(b, 3))
            links[a][b] = cost
            links[b][a] = cost

    for i in np.flatnonzero(part_ids[1:] == part_ids[:-1]):
        connect(ids[i], ids[i+1], int(ranks[parents[part_ids[i]]]))

    # Join small digitizing gaps at dead ends, never arbitrary parallel roads.
    ends = [i for i, row in enumerate(links) if len(row) == 1]
    lat, lon = np.radians(coords.T/1000)
    xyz = np.column_stack((np.cos(lat)*np.cos(lon), np.cos(lat)*np.sin(lon), np.sin(lat)))
    nearby = cKDTree(xyz).query_ball_point(xyz[ends], 1.1/6371)
    for a, candidates in zip(ends, nearby):
        others = [b for b in candidates if b != a and b not in links[a]]
        if others:
            connect(a, min(others, key=lambda b: np.linalg.norm(xyz[a]-xyz[b])), 3)

    # Little-endian int32 arrays: vertex count, latitudes, longitudes, edge
    # offsets, neighbors. Store the rank in the low two bits of each neighbor.
    offsets = np.cumsum([0]+[len(row) for row in links])
    edges = [4*int(b)+rank for row in links for b, rank in sorted(row.items())]
    data = np.concatenate(([len(links)], coords[:,0], coords[:,1], offsets, edges)).astype('<i4')
    target = Path('public/highways.bin')
    target.write_bytes(gzip.compress(data.tobytes(), compresslevel=9, mtime=0))
    print(len(coords), 'points,', len(edges)//2, 'links,', target.stat().st_size, 'bytes')


if __name__ == '__main__':
    build(sys.argv[1])
