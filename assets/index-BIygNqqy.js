(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();const h1="modulepreload",p1=function(o,e){return new URL(o,e).href},x_={},m1=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(v){return Promise.all(v.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");l=m(i.map(v=>{if(v=p1(v,s),v in x_)return;x_[v]=!0;const p=v.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let b=d.length-1;b>=0;b--){const R=d[b];if(R.href===v&&(!p||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${y}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":h1,p||(S.as="script"),S.crossOrigin="",S.href=v,g&&S.setAttribute("nonce",g),document.head.appendChild(S),p)return new Promise((b,R)=>{S.addEventListener("load",b),S.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${v}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return l.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var vh={exports:{}},al={};var y_;function g1(){if(y_)return al;y_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return al.Fragment=e,al.jsx=i,al.jsxs=i,al}var S_;function v1(){return S_||(S_=1,vh.exports=g1()),vh.exports}var O=v1(),_h={exports:{}},de={};var M_;function _1(){if(M_)return de;M_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(z){return z===null||typeof z!="object"?null:(z=S&&z[S]||z["@@iterator"],typeof z=="function"?z:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function N(z,at,j){this.props=z,this.context=at,this.refs=x,this.updater=j||R}N.prototype.isReactComponent={},N.prototype.setState=function(z,at){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,at,"setState")},N.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function w(){}w.prototype=N.prototype;function A(z,at,j){this.props=z,this.context=at,this.refs=x,this.updater=j||R}var P=A.prototype=new w;P.constructor=A,M(P,N.prototype),P.isPureReactComponent=!0;var F=Array.isArray;function B(){}var Y={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(z,at,j){var rt=j.ref;return{$$typeof:o,type:z,key:at,ref:rt!==void 0?rt:null,props:j}}function G(z,at){return C(z.type,at,z.props)}function et(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function lt(z){var at={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(j){return at[j]})}var ut=/\/+/g;function it(z,at){return typeof z=="object"&&z!==null&&z.key!=null?lt(""+z.key):at.toString(36)}function k(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(B,B):(z.status="pending",z.then(function(at){z.status==="pending"&&(z.status="fulfilled",z.value=at)},function(at){z.status==="pending"&&(z.status="rejected",z.reason=at)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function ft(z,at,j,rt,Tt){var Nt=typeof z;(Nt==="undefined"||Nt==="boolean")&&(z=null);var Ct=!1;if(z===null)Ct=!0;else switch(Nt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(z.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=z._init,ft(Ct(z._payload),at,j,rt,Tt)}}if(Ct)return Tt=Tt(z),Ct=rt===""?"."+it(z,0):rt,F(Tt)?(j="",Ct!=null&&(j=Ct.replace(ut,"$&/")+"/"),ft(Tt,at,j,"",function(H){return H})):Tt!=null&&(et(Tt)&&(Tt=G(Tt,j+(Tt.key==null||z&&z.key===Tt.key?"":(""+Tt.key).replace(ut,"$&/")+"/")+Ct)),at.push(Tt)),1;Ct=0;var yt=rt===""?".":rt+":";if(F(z))for(var It=0;It<z.length;It++)rt=z[It],Nt=yt+it(rt,It),Ct+=ft(rt,at,j,Nt,Tt);else if(It=b(z),typeof It=="function")for(z=It.call(z),It=0;!(rt=z.next()).done;)rt=rt.value,Nt=yt+it(rt,It++),Ct+=ft(rt,at,j,Nt,Tt);else if(Nt==="object"){if(typeof z.then=="function")return ft(k(z),at,j,rt,Tt);throw at=String(z),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function W(z,at,j){if(z==null)return z;var rt=[],Tt=0;return ft(z,rt,"","",function(Nt){return at.call(j,Nt,Tt++)}),rt}function vt(z){if(z._status===-1){var at=z._result,j=at();j.then(function(rt){(z._status===0||z._status===-1)&&(z._status=1,z._result=rt,j.status===void 0&&(j.status="fulfilled",j.value=rt))},function(rt){(z._status===0||z._status===-1)&&(z._status=2,z._result=rt,j.status===void 0&&(j.status="rejected",j.reason=rt))}),z._status===-1&&(z._status=0,z._result=j)}if(z._status===1)return z._result.default;throw z._result}var V=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)};function pt(z){var at=Y.T,j={};j.types=at!==null?at.types:null,Y.T=j;try{var rt=z(),Tt=Y.S;Tt!==null&&Tt(j,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(B,V)}catch(Nt){V(Nt)}finally{at!==null&&j.types!==null&&(at.types=j.types),Y.T=at}}function Et(z){var at=Y.T;if(at!==null){var j=at.types;j===null?at.types=[z]:j.indexOf(z)===-1&&j.push(z)}else pt(Et.bind(null,z))}var ce={map:W,forEach:function(z,at,j){W(z,function(){at.apply(this,arguments)},j)},count:function(z){var at=0;return W(z,function(){at++}),at},toArray:function(z){return W(z,function(at){return at})||[]},only:function(z){if(!et(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return de.Activity=p,de.Children=ce,de.Component=N,de.Fragment=i,de.Profiler=l,de.PureComponent=A,de.StrictMode=s,de.Suspense=g,de.ViewTransition=y,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,de.__COMPILER_RUNTIME={__proto__:null,c:function(z){return Y.H.useMemoCache(z)}},de.addTransitionType=Et,de.cache=function(z){return function(){return z.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(z,at,j){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var rt=M({},z.props),Tt=z.key;if(at!=null)for(Nt in at.key!==void 0&&(Tt=""+at.key),at)!U.call(at,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&at.ref===void 0||(rt[Nt]=at[Nt]);var Nt=arguments.length-2;if(Nt===1)rt.children=j;else if(1<Nt){for(var Ct=Array(Nt),yt=0;yt<Nt;yt++)Ct[yt]=arguments[yt+2];rt.children=Ct}return C(z.type,Tt,rt)},de.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:f,_context:z},z},de.createElement=function(z,at,j){var rt,Tt={},Nt=null;if(at!=null)for(rt in at.key!==void 0&&(Nt=""+at.key),at)U.call(at,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(Tt[rt]=at[rt]);var Ct=arguments.length-2;if(Ct===1)Tt.children=j;else if(1<Ct){for(var yt=Array(Ct),It=0;It<Ct;It++)yt[It]=arguments[It+2];Tt.children=yt}if(z&&z.defaultProps)for(rt in Ct=z.defaultProps,Ct)Tt[rt]===void 0&&(Tt[rt]=Ct[rt]);return C(z,Nt,Tt)},de.createRef=function(){return{current:null}},de.forwardRef=function(z){return{$$typeof:h,render:z}},de.isValidElement=et,de.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:vt}},de.memo=function(z,at){return{$$typeof:m,type:z,compare:at===void 0?null:at}},de.startTransition=pt,de.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},de.use=function(z){return Y.H.use(z)},de.useActionState=function(z,at,j){return Y.H.useActionState(z,at,j)},de.useCallback=function(z,at){return Y.H.useCallback(z,at)},de.useContext=function(z){return Y.H.useContext(z)},de.useDebugValue=function(){},de.useDeferredValue=function(z,at){return Y.H.useDeferredValue(z,at)},de.useEffect=function(z,at){return Y.H.useEffect(z,at)},de.useEffectEvent=function(z){return Y.H.useEffectEvent(z)},de.useId=function(){return Y.H.useId()},de.useImperativeHandle=function(z,at,j){return Y.H.useImperativeHandle(z,at,j)},de.useInsertionEffect=function(z,at){return Y.H.useInsertionEffect(z,at)},de.useLayoutEffect=function(z,at){return Y.H.useLayoutEffect(z,at)},de.useMemo=function(z,at){return Y.H.useMemo(z,at)},de.useOptimistic=function(z,at){return Y.H.useOptimistic(z,at)},de.useReducer=function(z,at,j){return Y.H.useReducer(z,at,j)},de.useRef=function(z){return Y.H.useRef(z)},de.useState=function(z){return Y.H.useState(z)},de.useSyncExternalStore=function(z,at,j){return Y.H.useSyncExternalStore(z,at,j)},de.useTransition=function(){return Y.H.useTransition()},de.version="19.3.1",de}var E_;function Jp(){return E_||(E_=1,_h.exports=_1()),_h.exports}var te=Jp(),xh={exports:{}},rl={},yh={exports:{}},Sh={};var T_;function x1(){return T_||(T_=1,(function(o){function e(k,ft){var W=k.length;k.push(ft);t:for(;0<W;){var vt=W-1>>>1,V=k[vt];if(0<l(V,ft))k[vt]=ft,k[W]=V,W=vt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ft=k[0],W=k.pop();if(W!==ft){k[0]=W;t:for(var vt=0,V=k.length,pt=V>>>1;vt<pt;){var Et=2*(vt+1)-1,ce=k[Et],z=Et+1,at=k[z];if(0>l(ce,W))z<V&&0>l(at,ce)?(k[vt]=at,k[z]=W,vt=z):(k[vt]=ce,k[Et]=W,vt=Et);else if(z<V&&0>l(at,W))k[vt]=at,k[z]=W,vt=z;else break t}}return ft}function l(k,ft){var W=k.sortIndex-ft.sortIndex;return W!==0?W:k.id-ft.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],v=1,p=null,y=3,S=!1,b=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function A(k){for(var ft=i(m);ft!==null;){if(ft.callback===null)s(m);else if(ft.startTime<=k)s(m),ft.sortIndex=ft.expirationTime,e(g,ft);else break;ft=i(m)}}function P(k){if(R=!1,A(k),!b)if(i(g)!==null)b=!0,F||(F=!0,et());else{var ft=i(m);ft!==null&&it(P,ft.startTime-k)}}var F=!1,B=-1,Y=5,U=-1;function C(){return M?!0:!(o.unstable_now()-U<Y)}function G(){if(M=!1,F){var k=o.unstable_now();U=k;var ft=!0;try{t:{b=!1,R&&(R=!1,N(B),B=-1),S=!0;var W=y;try{e:{for(A(k),p=i(g);p!==null&&!(p.expirationTime>k&&C());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,y=p.priorityLevel;var V=vt(p.expirationTime<=k);if(k=o.unstable_now(),typeof V=="function"){p.callback=V,A(k),ft=!0;break e}p===i(g)&&s(g),A(k)}else s(g);p=i(g)}if(p!==null)ft=!0;else{var pt=i(m);pt!==null&&it(P,pt.startTime-k),ft=!1}}break t}finally{p=null,y=W,S=!1}ft=void 0}}finally{ft?et():F=!1}}}var et;if(typeof w=="function")et=function(){w(G)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ut=lt.port2;lt.port1.onmessage=G,et=function(){ut.postMessage(null)}}else et=function(){x(G,0)};function it(k,ft){B=x(function(){k(o.unstable_now())},ft)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var ft=3;break;default:ft=y}var W=y;y=ft;try{return k()}finally{y=W}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,ft){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var W=y;y=k;try{return ft()}finally{y=W}},o.unstable_scheduleCallback=function(k,ft,W){var vt=o.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?vt+W:vt):W=vt,k){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=W+V,k={id:v++,callback:ft,priorityLevel:k,startTime:W,expirationTime:V,sortIndex:-1},W>vt?(k.sortIndex=W,e(m,k),i(g)===null&&k===i(m)&&(R?(N(B),B=-1):R=!0,it(P,W-vt))):(k.sortIndex=V,e(g,k),b||S||(b=!0,F||(F=!0,et()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var ft=y;return function(){var W=y;y=ft;try{return k.apply(this,arguments)}finally{y=W}}}})(Sh)),Sh}var b_;function y1(){return b_||(b_=1,yh.exports=x1()),yh.exports}var Mh={exports:{}},wn={};var A_;function S1(){if(A_)return wn;A_=1;var o=Jp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:v,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,y)},wn.flushSync=function(v){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:R}):y==="script"&&s.d.X(v,{crossOrigin:S,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},wn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(v,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,p){return v(p)},wn.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var R_;function M1(){if(R_)return Mh.exports;R_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Mh.exports=S1(),Mh.exports}var C_;function E1(){if(C_)return rl;C_=1;var o=y1(),e=Jp(),i=M1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===r)return g(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var _=!1,T=c.child;T;){if(T===a){_=!0,a=c,r=u;break}if(T===r){_=!0,r=c,a=u;break}T=T.sibling}if(!_){for(T=u.child;T;){if(T===a){_=!0,a=u,r=c;break}if(T===r){_=!0,r=u,a=c;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,N=null;function w(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function A(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(x=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var B=Object.assign,Y=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),it=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ft=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),Et=Symbol.for("react.legacy_hidden"),ce=Symbol.for("react.memo_cache_sentinel"),z=Symbol.for("react.view_transition"),at=Symbol.for("react.recoverable"),j=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case lt:return"Profiler";case et:return"StrictMode";case ft:return"Suspense";case W:return"SuspenseList";case pt:return"Activity";case z:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case it:return t.displayName||"Context";case ut:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case V:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Ct=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},Ee=[],qt=-1;function Zt(t){return{current:t}}function Ut(t){0>qt||(t.current=Ee[qt],Ee[qt]=null,qt--)}function ie(t,n){qt++,Ee[qt]=t.current,t.current=n}var Ft=Zt(null),Lt=Zt(null),oe=Zt(null),fe=Zt(null);function L(t,n){switch(ie(oe,n),ie(Lt,t),ie(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Cv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Cv(n),t=wv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ut(Ft),ie(Ft,t)}function E(){Ut(Ft),Ut(Lt),Ut(oe)}function $(t){var n=t.memoizedState;n!==null&&(Bs._currentValue=n.memoizedState,ie(fe,t)),n=Ft.current;var a=wv(n,t.type);n!==a&&(ie(Lt,t),ie(Ft,a))}function gt(t){Lt.current===t&&(Ut(Ft),Ut(Lt)),fe.current===t&&(Ut(fe),Bs._currentValue=H)}var Mt,mt;function Ht(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+mt}var Dt=!1;function Kt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Bt){var Z=Bt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Bt){Z=Bt}xt=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){Z=Bt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Bt){if(Bt&&Z&&typeof Bt.stack=="string")return[Bt.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],T=u[1];if(_&&T){var I=_.split(`
`),Q=T.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===Q.length)for(r=I.length-1,c=Q.length-1;1<=r&&0<=c&&I[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==Q[c]){var ot=`
`+I[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=c);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ht(a):""}function ee(t,n){switch(t.tag){case 26:case 27:case 5:return Ht(t.type);case 16:return Ht("Lazy");case 13:return t.child!==n&&n!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Ht("Activity");case 30:return Ht("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=ee(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ot=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,jt=o.unstable_cancelCallback,Gt=o.unstable_shouldYield,pe=o.unstable_requestPaint,q=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Pt=o.unstable_ImmediatePriority,Wt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,St=o.unstable_LowPriority,$t=o.unstable_IdlePriority,he=o.log,Xe=o.unstable_setDisableYieldValue,Ae=null,en=null;function pn(t){if(typeof he=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ae,t)}catch{}}var Dn=Math.clz32?Math.clz32:Nl,Ji=Math.log,po=Math.LN2;function Nl(t){return t>>>=0,t===0?32:31-(Ji(t)/po|0)|0}var hr=256,$i=262144,pr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function mr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~u,r!==0?c=li(r):(_&=T,_!==0?c=li(_):a||(a=T&~t,a!==0&&(c=li(a))))):(T=r&~u,T!==0?c=li(T):_!==0?c=li(_):a||(a=r&~t,a!==0&&(c=li(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ll(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),c=1<<r;n|=t[r],a&=~c}return n}function Xu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=pr;return pr<<=1,(pr&62914560)===0&&(pr=4194304),t}function mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ju(t,n,a,r,c,u){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=_&~a;0<a;){var ot=31-Dn(a),xt=1<<ot;T[ot]=0,I[ot]=-1;var Z=Q[ot];if(Z!==null)for(Q[ot]=null,ot=0;ot<Z.length;ot++){var st=Z[ot];st!==null&&(st.lane&=-536870913)}a&=~xt}r!==0&&D(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function dt(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:d_(t.type))}function Vt(t,n){var a=It.p;try{return It.p=t,n()}finally{It.p=a}}var Xt=Math.random().toString(36).slice(2),zt="__reactFiber$"+Xt,Qt="__reactProps$"+Xt,le="__reactContainer$"+Xt,re="__reactEvents$"+Xt,Me="__reactListeners$"+Xt,Ie="__reactHandles$"+Xt,$e="__reactResources$"+Xt,ze="__reactMarker$"+Xt,Ue="__reactLoad$"+Xt;function se(t){delete t[zt],delete t[Qt],delete t[Me],delete t[Ie]}function Pe(t){var n;if(n=t[zt])return n;for(var a=t.parentNode;a;){if(n=a[le]||a[zt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=qv(t);t!==null;){if(a=t[zt])return a;t=qv(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[zt]||t[le]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function ba(t){t[Ue]=void 0}var Ke=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ts={},zi={};function Ny(t){return Ot.call(zi,t)?!0:Ot.call(ts,t)?!1:Un.test(t)?zi[t]=!0:(ts[t]=!0,!1)}var Le=!1;function pm(){var t=Le;return Le=!1,t}function zl(t,n,a){if(Ny(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ly(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qu(t){if(!t._valueTracker){var n=mm(t)?"checked":"value";t._valueTracker=Ly(t,n,""+t[n])}}function gm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=mm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Oy=/[\n"\\]/g;function ci(t){return t.replace(Oy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Yu(t,n,a,r,c,u,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Wu(t,Kn(t.value)):Wu(t,Kn(n)):a!=null?Wu(t,Kn(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+Kn(T):t.removeAttribute("name")}function vm(t,n,a,r,c,u,_,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){qu(t);return}a=a!=null?""+Kn(a):"",n=n!=null?""+Kn(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),qu(t)}function Wu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function es(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function _m(t,n,a){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kn(a):""}function xm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),qu(t)}function ns(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var zy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ym(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||zy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(ym(t,c,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&ym(t,u,n[u])}function Zu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Py=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),By=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return By.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var Ku=null;function Qu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var is=null,as=null;function Mm(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[Qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Yu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Qt]||null;if(!c)throw Error(s(90));Yu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&gm(r)}break t;case"textarea":_m(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&es(t,!!a.multiple,n,!1)}}}var Ju=!1;function Em(t,n,a){if(Ju)return t(n,a);Ju=!0;try{var r=t(n);return r}finally{if(Ju=!1,(is!==null||as!==null)&&(Bc(),is&&(n=is,t=as,as=is=null,Mm(n),t)))for(n=0;n<t.length;n++)Mm(t[n])}}function go(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Qt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$u=!1;if(ea)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){$u=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{$u=!1}var Aa=null,tf=null,Il=null;function Tm(){if(Il)return Il;var t,n=tf,a=n.length,r,c="value"in Aa?Aa.value:Aa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[u-r];r++);return Il=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function bm(){return!1}function Bn(t){function n(a,r,c,u,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hl:bm,this.isPropagationStopped=bm,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Bn(Ra),_o=B({},Ra,{view:0,detail:0}),Iy=Bn(_o),ef,nf,xo,Vl=B({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?(ef=t.screenX-xo.screenX,nf=t.screenY-xo.screenY):nf=ef=0,xo=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),Am=Bn(Vl),Fy=B({},Vl,{dataTransfer:0}),Hy=Bn(Fy),Gy=B({},_o,{relatedTarget:0}),af=Bn(Gy),Vy=B({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),ky=Bn(Vy),Xy=B({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),jy=Bn(Xy),qy=B({},Ra,{data:0}),Rm=Bn(qy),Yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ky(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Zy[t])?!!n[t]:!1}function rf(){return Ky}var Qy=B({},_o,{key:function(t){if(t.key){var n=Yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jy=Bn(Qy),$y=B({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=Bn($y),tS=B({},Ra,{submitter:0}),eS=Bn(tS),nS=B({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),iS=Bn(nS),aS=B({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=Bn(aS),sS=B({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oS=Bn(sS),lS=B({},Ra,{newState:0,oldState:0,source:0}),cS=Bn(lS),uS=[9,13,27,32],sf=ea&&"CompositionEvent"in window,yo=null;ea&&"documentMode"in document&&(yo=document.documentMode);var fS=ea&&"TextEvent"in window&&!yo,wm=ea&&(!sf||yo&&8<yo&&11>=yo),Dm=" ",Um=!1;function Nm(t,n){switch(t){case"keyup":return uS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rs=!1;function dS(t,n){switch(t){case"compositionend":return Lm(n);case"keypress":return n.which!==32?null:(Um=!0,Dm);case"textInput":return t=n.data,t===Dm&&Um?null:t;default:return null}}function hS(t,n){if(rs)return t==="compositionend"||!sf&&Nm(t,n)?(t=Tm(),Il=tf=Aa=null,rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wm&&n.locale!=="ko"?null:n.data;default:return null}}var pS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!pS[t.type]:n==="textarea"}function zm(t,n,a,r){is?as?as.push(r):as=[r]:is=r,n=kc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var So=null,Mo=null;function mS(t){Mv(t,0)}function kl(t){var n=mn(t);if(gm(n))return t}function Pm(t,n){if(t==="change")return n}var Bm=!1;if(ea){var of;if(ea){var lf="oninput"in document;if(!lf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),lf=typeof Im.oninput=="function"}of=lf}else of=!1;Bm=of&&(!document.documentMode||9<document.documentMode)}function Fm(){So&&(So.detachEvent("onpropertychange",Hm),Mo=So=null)}function Hm(t){if(t.propertyName==="value"&&kl(Mo)){var n=[];zm(n,Mo,t,Qu(t)),Em(mS,n)}}function gS(t,n,a){t==="focusin"?(Fm(),So=n,Mo=a,So.attachEvent("onpropertychange",Hm)):t==="focusout"&&Fm()}function vS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Mo)}function _S(t,n){if(t==="click")return kl(n)}function xS(t,n){if(t==="input"||t==="change")return kl(n)}function yS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:yS;function Eo(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Ot.call(n,c)||!Qn(t[c],n[c]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vm(t,n){var a=Gm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gm(a)}}function km(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?km(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function uf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var SS=ea&&"documentMode"in document&&11>=document.documentMode,ss=null,ff=null,To=null,df=!1;function jm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;df||ss==null||ss!==cf(r)||(r=ss,"selectionStart"in r&&uf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),To&&Eo(To,r)||(To=r,r=kc(ff,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ss)))}function vr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var os={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionrun:vr("Transition","TransitionRun"),transitionstart:vr("Transition","TransitionStart"),transitioncancel:vr("Transition","TransitionCancel"),transitionend:vr("Transition","TransitionEnd")},hf={},qm={};ea&&(qm=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function _r(t){if(hf[t])return hf[t];if(!os[t])return t;var n=os[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in qm)return hf[t]=n[a];return t}var Ym=_r("animationend"),Wm=_r("animationiteration"),Zm=_r("animationstart"),MS=_r("transitionrun"),ES=_r("transitionstart"),TS=_r("transitioncancel"),Km=_r("transitionend"),Qm=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function yi(t,n){Qm.set(t,n),ln(n,[t])}var bS=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var a=bS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Jm(t){if(t==null||typeof t=="string")return t;var n=null,a=Rs;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ia(t,n){return t=Jm(t),n=Jm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],ls=0,mf=0;function jl(){for(var t=ls,n=mf=ls=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}u!==0&&$m(a,c,u)}}function ql(t,n,a,r){ui[ls++]=t,ui[ls++]=n,ui[ls++]=a,ui[ls++]=r,mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gf(t,n,a,r){return ql(t,n,a,r),Yl(t)}function xr(t,n){return ql(t,null,null,n),Yl(t)}function $m(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Dn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<qo)throw qo=0,Pc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var cs={};function AS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,r){return new AS(t,n,a,r)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function tg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,r,c,u){var _=0;if(r=t,typeof r=="function")vf(r)&&(_=1);else if(typeof r=="string")_=t1(t,a,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case pt:return t=Vn(31,a,n,c),t.elementType=pt,t.lanes=u,t;case G:return yr(a.children,c,u,n);case et:_=8,c|=24;break;case lt:return t=Vn(12,a,n,c|2),t.elementType=lt,t.lanes=u,t;case ft:return t=Vn(13,a,n,c),t.elementType=ft,t.lanes=u,t;case W:return t=Vn(19,a,n,c),t.elementType=W,t.lanes=u,t;case Et:case z:return t=c|32,t=Vn(30,a,n,t),t.elementType=z,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:_=10;break t;case ut:_=9;break t;case k:_=11;break t;case vt:_=14;break t;case V:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function yr(t,n,a,r){return t=Vn(7,t,r,n),t.lanes=a,t}function _f(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function eg(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function xf(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var ng=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=ng.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},ng.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var us=[],fs=0,Zl=null,bo=0,di=[],hi=0,Ca=null,Bi=1,Ii="";function ra(t,n){us[fs++]=bo,us[fs++]=Zl,Zl=t,bo=n}function ig(t,n,a){di[hi++]=Bi,di[hi++]=Ii,di[hi++]=Ca,Ca=t;var r=Bi;t=Ii;var c=32-Dn(r)-1;r&=~(1<<c),a+=1;var u=32-Dn(n)+c;if(30<u){var _=c-c%5;u=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Bi=1<<32-Dn(n)+c|a<<c|r,Ii=u+t}else Bi=1<<u|a<<c|r,Ii=t}function Kl(t){t.return!==null&&(ra(t,1),ig(t,1,0))}function yf(t){for(;t===Zl;)Zl=us[--fs],us[fs]=null,bo=us[--fs],us[fs]=null;for(;t===Ca;)Ca=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null}function ag(t,n){di[hi++]=Bi,di[hi++]=Ii,di[hi++]=Ca,Bi=n.id,Ii=n.overflow,Ca=t}var yn=null,Qe=null,Se=!1,wa=null,pi=!1,Sf=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(fi(n,t)),Sf}function rg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[zt]=t,n[Qt]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<Wo.length;a++)be(Wo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),vm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),xm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Av(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Da(t,!0)}function Ql(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function ds(t){if(t!==yn)return!1;if(!Se)return Ql(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qd(t.type,t.memoizedProps)),a=!a),a&&Qe&&Da(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=jv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=jv(t)}else n===27?(n=Qe,qa(t.type)?(t=sh,sh=null,Qe=t):Qe=n):Qe=yn?gi(t.stateNode.nextSibling):null;return!0}function Sr(){Qe=yn=null,Se=!1}function Mf(){var t=wa;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),wa=null),t}function Ao(t){wa===null?wa=[t]:wa.push(t)}var Ef=Zt(null),Mr=null,sa=null;function Ua(t,n,a){ie(Ef,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=Ef.current,Ut(Ef)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var _=c.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=c;for(var I=0;I<n.length;I++)if(T.context===n[I]){u.lanes|=a,T=u.alternate,T!==null&&(T.lanes|=a),Jl(u.return,a,t),r||(_=null);break t}u=T.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,u=_.alternate,u!==null&&(u.lanes|=a),Jl(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),Jl(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Er(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=c.type;Qn(c.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(c===fe.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Bs):t=[Bs])}c=c.return}return t!==null&&Tf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return sg(Mr,t)}function tc(t,n){return Mr===null&&Tr(t),sg(t,n)}function sg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(s(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var RS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},CS=o.unstable_scheduleCallback,wS=o.unstable_NormalPriority,cn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new RS,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&CS(wS,function(){t.controller.abort()})}function og(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Co=null;function DS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var wo=null,Af=0,br=0,hs=null;function US(t,n){if(wo===null){var a=wo=[];Af=0,br=Vd(),hs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Af++,n.then(lg,lg),n}function lg(){if(--Af===0&&(Co=null,wo!==null)){hs!==null&&(hs.status="fulfilled");var t=wo;wo=null,br=0,hs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function NS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var cg=yt.S;yt.S=function(t,n){if(ev=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&US(t,n),Co!==null)for(var a=Us;a!==null;)og(a,Co),a=a.next;if(a=t.types,a!==null){for(var r=Us;r!==null;)og(r,a),r=r.next;if(br!==0){r=Co,r===null&&(r=Co=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}cg!==null&&cg(t,n)};var Ar=Zt(null);function Rf(){var t=Ar.current;return t!==null?t:Ze.pooledCache}function ec(t,n){n===null?ie(Ar,Ar.current):ie(Ar,n.pool)}function ug(){var t=Rf();return t===null?null:{parent:cn._currentValue,pool:t}}var ps=Error(s(460)),Cf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function fg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function dg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,pg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,pg(t),t}throw Cr=n,ps}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cr=a,ps):a}}var Cr=null;function hg(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function pg(t){if(t===ps||t===nc)throw Error(s(483))}var ms=null,Do=0;function ac(t){var n=Do;return Do+=1,ms===null&&(ms=[]),dg(ms,t,n)}function Na(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function rc(t,n){throw n.$$typeof===Y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function mg(t){function n(K,X){if(t){var nt=K.deletions;nt===null?(K.deletions=[X],K.flags|=16):nt.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function c(K,X){return K=aa(K,X),K.index=0,K.sibling=null,K}function u(K,X,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<X?(K.flags|=2,X):nt):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,X,nt,_t){return X===null||X.tag!==6?(X=_f(nt,K.mode,_t),X.return=K,X):(X=c(X,nt),X.return=K,X)}function I(K,X,nt,_t){var Yt=nt.type;return Yt===G?(K=ot(K,X,nt.props.children,_t,nt.key),Na(K,nt),K):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===V&&Rr(Yt)===X.type)?(X=c(X,nt.props),Na(X,nt),X.return=K,X):(X=Wl(nt.type,nt.key,nt.props,null,K.mode,_t),Na(X,nt),X.return=K,X)}function Q(K,X,nt,_t){return X===null||X.tag!==4||X.stateNode.containerInfo!==nt.containerInfo||X.stateNode.implementation!==nt.implementation?(X=xf(nt,K.mode,_t),X.return=K,X):(X=c(X,nt.children||[]),X.return=K,X)}function ot(K,X,nt,_t,Yt){return X===null||X.tag!==7?(X=yr(nt,K.mode,_t,Yt),X.return=K,X):(X=c(X,nt),X.return=K,X)}function xt(K,X,nt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=_f(""+X,K.mode,nt),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return nt=Wl(X.type,X.key,X.props,null,K.mode,nt),Na(nt,X),nt.return=K,nt;case C:return X=xf(X,K.mode,nt),X.return=K,X;case V:return X=Rr(X),xt(K,X,nt)}if(Ct(X)||rt(X))return X=yr(X,K.mode,nt,null),X.return=K,X;if(typeof X.then=="function")return xt(K,ac(X),nt);if(X.$$typeof===it)return xt(K,tc(K,X),nt);rc(K,X)}return null}function Z(K,X,nt,_t){var Yt=X!==null?X.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Yt!==null?null:T(K,X,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:return nt.key===Yt?I(K,X,nt,_t):null;case C:return nt.key===Yt?Q(K,X,nt,_t):null;case V:return nt=Rr(nt),Z(K,X,nt,_t)}if(Ct(nt)||rt(nt))return Yt!==null?null:ot(K,X,nt,_t,null);if(typeof nt.then=="function")return Z(K,X,ac(nt),_t);if(nt.$$typeof===it)return Z(K,X,tc(K,nt),_t);rc(K,nt)}return null}function st(K,X,nt,_t,Yt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(nt)||null,T(X,K,""+_t,Yt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case U:return K=K.get(_t.key===null?nt:_t.key)||null,I(X,K,_t,Yt);case C:return K=K.get(_t.key===null?nt:_t.key)||null,Q(X,K,_t,Yt);case V:return _t=Rr(_t),st(K,X,nt,_t,Yt)}if(Ct(_t)||rt(_t))return K=K.get(nt)||null,ot(X,K,_t,Yt,null);if(typeof _t.then=="function")return st(K,X,nt,ac(_t),Yt);if(_t.$$typeof===it)return st(K,X,nt,tc(X,_t),Yt);rc(X,_t)}return null}function Bt(K,X,nt,_t){for(var Yt=null,Ce=null,ae=X,ue=X=0,dn=null;ae!==null&&ue<nt.length;ue++){ae.index>ue?(dn=ae,ae=null):dn=ae.sibling;var De=Z(K,ae,nt[ue],_t);if(De===null){ae===null&&(ae=dn);break}t&&ae&&De.alternate===null&&n(K,ae),X=u(De,X,ue),Ce===null?Yt=De:Ce.sibling=De,Ce=De,ae=dn}if(ue===nt.length)return a(K,ae),Se&&ra(K,ue),Yt;if(ae===null){for(;ue<nt.length;ue++)ae=xt(K,nt[ue],_t),ae!==null&&(X=u(ae,X,ue),Ce===null?Yt=ae:Ce.sibling=ae,Ce=ae);return Se&&ra(K,ue),Yt}for(ae=r(ae);ue<nt.length;ue++)dn=st(ae,K,ue,nt[ue],_t),dn!==null&&(t&&(De=dn.alternate,De!==null&&ae.delete(De.key===null?ue:De.key)),X=u(dn,X,ue),Ce===null?Yt=dn:Ce.sibling=dn,Ce=dn);return t&&ae.forEach(function(Qa){return n(K,Qa)}),Se&&ra(K,ue),Yt}function Jt(K,X,nt,_t){if(nt==null)throw Error(s(151));for(var Yt=null,Ce=null,ae=X,ue=X=0,dn=null,De=nt.next();ae!==null&&!De.done;ue++,De=nt.next()){ae.index>ue?(dn=ae,ae=null):dn=ae.sibling;var Qa=Z(K,ae,De.value,_t);if(Qa===null){ae===null&&(ae=dn);break}t&&ae&&Qa.alternate===null&&n(K,ae),X=u(Qa,X,ue),Ce===null?Yt=Qa:Ce.sibling=Qa,Ce=Qa,ae=dn}if(De.done)return a(K,ae),Se&&ra(K,ue),Yt;if(ae===null){for(;!De.done;ue++,De=nt.next())De=xt(K,De.value,_t),De!==null&&(X=u(De,X,ue),Ce===null?Yt=De:Ce.sibling=De,Ce=De);return Se&&ra(K,ue),Yt}for(ae=r(ae);!De.done;ue++,De=nt.next())De=st(ae,K,ue,De.value,_t),De!==null&&(t&&(dn=De.alternate,dn!==null&&ae.delete(dn.key===null?ue:dn.key)),X=u(De,X,ue),Ce===null?Yt=De:Ce.sibling=De,Ce=De);return t&&ae.forEach(function(d1){return n(K,d1)}),Se&&ra(K,ue),Yt}function ge(K,X,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:t:{for(var Yt=nt.key;X!==null;){if(X.key===Yt){if(Yt=nt.type,Yt===G){if(X.tag===7){a(K,X.sibling),_t=c(X,nt.props.children),Na(_t,nt),_t.return=K,K=_t;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===V&&Rr(Yt)===X.type){a(K,X.sibling),_t=c(X,nt.props),Na(_t,nt),_t.return=K,K=_t;break t}a(K,X);break}else n(K,X);X=X.sibling}nt.type===G?(_t=yr(nt.props.children,K.mode,_t,nt.key),Na(_t,nt),_t.return=K,K=_t):(_t=Wl(nt.type,nt.key,nt.props,null,K.mode,_t),Na(_t,nt),_t.return=K,K=_t)}return _(K);case C:t:{for(Yt=nt.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===nt.containerInfo&&X.stateNode.implementation===nt.implementation){a(K,X.sibling),_t=c(X,nt.children||[]),_t.return=K,K=_t;break t}else{a(K,X);break}else n(K,X);X=X.sibling}_t=xf(nt,K.mode,_t),_t.return=K,K=_t}return _(K);case V:return nt=Rr(nt),ge(K,X,nt,_t)}if(Ct(nt))return Bt(K,X,nt,_t);if(rt(nt)){if(Yt=rt(nt),typeof Yt!="function")throw Error(s(150));return nt=Yt.call(nt),Jt(K,X,nt,_t)}if(typeof nt.then=="function")return ge(K,X,ac(nt),_t);if(nt.$$typeof===it)return ge(K,X,tc(K,nt),_t);rc(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,X!==null&&X.tag===6?(a(K,X.sibling),_t=c(X,nt),_t.return=K,K=_t):(a(K,X),_t=_f(nt,K.mode,_t),_t.return=K,K=_t),_(K)):a(K,X)}return function(K,X,nt,_t){try{Do=0;var Yt=ge(K,X,nt,_t);return ms=null,Yt}catch(ae){if(ae===ps||ae===nc)throw ae;var Ce=Vn(29,ae,null,K.mode);return Ce.lanes=_t,Ce.return=K,Ce}}}var wr=mg(!0),gg=mg(!1),La=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Be&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Yl(t),$m(t,null,a),n}return ql(t,r,n,a),Yl(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function Uf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=_:u=u.next=_,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function No(){if(Nf){var t=hs;if(t!==null)throw t}}function Lo(t,n,a,r){Nf=!1;var c=t.updateQueue;La=!1;var u=c.firstBaseUpdate,_=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var I=T,Q=I.next;I.next=null,_===null?u=Q:_.next=Q,_=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,T=ot.lastBaseUpdate,T!==_&&(T===null?ot.firstBaseUpdate=Q:T.next=Q,ot.lastBaseUpdate=I))}if(u!==null){var xt=c.baseState;_=0,ot=Q=I=null,T=u;do{var Z=T.lane&-536870913,st=Z!==T.lane;if(st?(Re&Z)===Z:(r&Z)===Z){Z!==0&&Z===br&&(Nf=!0),ot!==null&&(ot=ot.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Bt=t,Jt=T;Z=n;var ge=a;switch(Jt.tag){case 1:if(Bt=Jt.payload,typeof Bt=="function"){xt=Bt.call(ge,xt,Z);break t}xt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=Jt.payload,Z=typeof Bt=="function"?Bt.call(ge,xt,Z):Bt,Z==null)break t;xt=B({},xt,Z);break t;case 2:La=!0}}Z=T.callback,Z!==null&&(t.flags|=64,st&&(t.flags|=8192),st=c.callbacks,st===null?c.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ot===null?(Q=ot=st,I=xt):ot=ot.next=st,_|=Z;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;st=T,T=st.next,st.next=null,c.lastBaseUpdate=st,c.shared.pending=null}}while(!0);ot===null&&(I=xt),c.baseState=I,c.firstBaseUpdate=Q,c.lastBaseUpdate=ot,u===null&&(c.shared.lanes=0),Va|=_,t.lanes=_,t.memoizedState=xt}}function vg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function _g(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)vg(a[t],n)}var Pa=Zt(null),sc=Zt(0);function xg(t,n){t=da,ie(sc,t),ie(Pa,n),da=t|n.baseLanes}function Lf(){ie(sc,da),ie(Pa,Pa.current)}function Of(){da=sc.current,Ut(Pa),Ut(sc)}var bn=Zt(null),Nn=null;function Ba(t){var n=t.alternate;ie(An,An.current&1),ie(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function zf(t){ie(An,An.current),ie(bn,t),Nn===null&&(Nn=t)}function yg(t){t.tag===22?(ie(An,An.current),ie(bn,t),Nn===null&&(Nn=t)):Ia()}function Ia(){ie(An,An.current),ie(bn,bn.current)}function Jn(t){Ut(bn),Nn===t&&(Nn=null),Ut(An)}var An=Zt(0);function Oo(t,n){ie(bn,bn.current),ie(An,n)}function Pf(t){Ut(An),Ut(bn),Nn===t&&(Nn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ah(a)||rh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,me=null,je=null,un=null,lc=!1,gs=!1,Dr=!1,cc=0,zo=0,vs=null,LS=0;function rn(){throw Error(s(321))}function Bf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function If(t,n,a,r,c,u){return la=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?i0:a0,Dr=!1,u=a(r,c),Dr=!1,gs&&(u=Mg(n,a,r,c)),Sg(t),u}function Sg(t){yt.H=gc;var n=je!==null&&je.next!==null;if(la=0,un=je=me=null,lc=!1,zo=0,vs=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&$l(t)&&(fn=!0))}function Mg(t,n,a,r){me=t;var c=0;do{if(gs&&(vs=null),zo=0,gs=!1,25<=c)throw Error(s(301));if(c+=1,un=je=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}yt.H=GS,u=n(a,r)}while(gs);return u}function OS(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Po(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(me.flags|=1024),n}function Ff(){var t=cc!==0;return cc=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}la=0,un=je=me=null,gs=!1,zo=cc=0,vs=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?me.memoizedState=un=t:un=un.next=t,un}function on(){if(je===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=un===null?me.memoizedState:un.next;if(n!==null)un=n,je=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},un===null?me.memoizedState=un=t:un=un.next=t}return un}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(t){var n=zo;return zo+=1,vs===null&&(vs=[]),t=dg(vs,t,n),n=me,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?i0:a0),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Po(t);if(t.$$typeof===at)return;if(t.$$typeof===it)return Tn(t)}throw Error(s(438,String(t)))}function Vf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ce;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=on();return kf(n,je,t)}function kf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var _=c.next;c.next=u.next,u.next=_}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var T=_=null,I=null,Q=n,ot=!1;do{var xt=Q.lane&-536870913;if(xt!==Q.lane?(Re&xt)===xt:(la&xt)===xt){var Z=Q.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),xt===br&&(ot=!0);else if((la&Z)===Z){Q=Q.next,Z===br&&(ot=!0);continue}else xt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=xt,_=u):I=I.next=xt,me.lanes|=Z,Va|=Z;xt=Q.action,Dr&&a(u,xt),u=Q.hasEagerState?Q.eagerState:a(u,xt)}else Z={lane:xt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=Z,_=u):I=I.next=Z,me.lanes|=xt,Va|=xt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?_=u:I.next=T,!Qn(u,t.memoizedState)&&(fn=!0,ot&&(a=hs,a!==null)))throw a;t.memoizedState=u,t.baseState=_,t.baseQueue=I,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Xf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do u=t(u,_.action),_=_.next;while(_!==c);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function Eg(t,n,a){var r=me,c=on(),u=Se;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Qn((je||c).memoizedState,a);if(_&&(c.memoizedState=a,fn=!0),c=c.queue,Yf(Ag.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},bg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));u||(la&127)!==0||Tg(r,n,a)}return a}function Tg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=uc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function bg(t,n,a,r){n.value=a,n.getSnapshot=r,Rg(n)&&Cg(t)}function Ag(t,n,a){return a(function(){Rg(n)&&Cg(t)})}function Rg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function Cg(t){var n=xr(t,2);n!==null&&qn(n,t,2)}function jf(t){var n=In();if(typeof t=="function"){var a=t;if(t=a(),Dr){pn(!0);try{a()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function wg(t,n,a,r){return t.baseState=a,kf(t,je,typeof r=="function"?r:ca)}function zS(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};yt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,Dg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function Dg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=yt.T,_={};_.types=u!==null?u.types:null,yt.T=_;try{var T=a(c,r),I=yt.S;I!==null&&I(_,T),Ug(t,n,T)}catch(Q){qf(t,n,Q)}finally{u!==null&&_.types!==null&&(u.types=_.types),yt.T=u}}else try{u=a(c,r),Ug(t,n,u)}catch(Q){qf(t,n,Q)}}function Ug(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ng(t,n,r)},function(r){return qf(t,n,r)}):Ng(t,n,a)}function Ng(t,n,a){n.status="fulfilled",n.value=a,Lg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Dg(t,a)))}function qf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Lg(n),n=n.next;while(n!==r)}t.action=null}function Lg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Og(t,n){return n}function zg(t,n){if(Se){var a=Ze.formState;if(a!==null){t:{var r=me;if(Se){if(Qe){e:{for(var c=Qe,u=pi;c.nodeType!==8;){if(!u){c=null;break e}if(c=gi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Qe=gi(c.nextSibling),r=c.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=In(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Og,lastRenderedState:n},a.queue=r,a=t0.bind(null,me,r),r.dispatch=a,r=jf(!1),u=Jf.bind(null,me,!1,r.queue),r=In(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=zS.bind(null,me,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Pg(t){var n=on();return Bg(n,je,t)}function Bg(t,n,a){if(n=kf(t,n,Og)[0],t=dc(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Po(n)}catch(_){throw _===ps?nc:_}else r=n;n=on();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(me.flags|=2048,_s(9,{destroy:void 0},PS.bind(null,c,a),null)),[r,u,t]}function PS(t,n){t.action=n}function Ig(t){var n=on(),a=je;if(a!==null)return Bg(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function _s(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=uc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Fg(){return on().memoizedState}function hc(t,n,a,r){var c=In();me.flags|=t,c.memoizedState=_s(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=on();r=r===void 0?null:r;var u=c.memoizedState.inst;je!==null&&r!==null&&Bf(r,je.memoizedState.deps)?c.memoizedState=_s(n,u,a,r):(me.flags|=t,c.memoizedState=_s(1|n,u,a,r))}function Hg(t,n){hc(8390656,8,t,n)}function Yf(t,n){pc(2048,8,t,n)}function BS(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=uc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Gg(t){var n=on().memoizedState;return BS({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Vg(t,n){return pc(4,2,t,n)}function kg(t,n){return pc(4,4,t,n)}function Xg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function jg(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,Xg.bind(null,n,t),a)}function Wf(){}function qg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Bf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Yg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Bf(n,r[1]))return r[0];if(r=t(),Dr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r}function Zf(t,n,a){return a===void 0||(la&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=iv(),me.lanes|=t,Va|=t,a)}function Wg(t,n,a,r){return Qn(a,n)?a:Pa.current!==null?(t=Zf(t,a,r),Qn(t,n)||(fn=!0),t):(la&106)===0||(la&1073741824)!==0&&(Re&261930)===0?(fn=!0,t.memoizedState=a):(t=iv(),me.lanes|=t,Va|=t,n)}function Zg(t,n,a,r,c){var u=It.p;It.p=u!==0&&8>u?u:8;var _=yt.T,T={};T.types=_!==null?_.types:null,yt.T=T,Jf(t,!1,n,a);try{var I=c(),Q=yt.S;if(Q!==null&&Q(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=NS(I,r);Bo(t,n,ot,ni(t))}else Bo(t,n,r,ni(t))}catch(xt){Bo(t,n,{then:function(){},status:"rejected",reason:xt},ni())}finally{It.p=u,_!==null&&T.types!==null&&(_.types=T.types),yt.T=_}}function IS(){}function Kf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Kg(t).queue;Zg(t,c,n,H,a===null?IS:function(){return Qg(t),a(r)})}function Kg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Qg(t){var n=Kg(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},ni())}function Qf(){return Tn(Bs)}function Jg(){return on().memoizedState}function $g(){return on().memoizedState}function FS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ni();t=Oa(a);var r=za(n,t,a);r!==null&&(qn(r,n,a),Uo(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function HS(t,n,a){var r=ni();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?e0(n,a):(a=gf(t,n,a,r),a!==null&&(qn(a,t,r),n0(a,n,r)))}function t0(t,n,a){var r=ni();Bo(t,n,a,r)}function Bo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))e0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,T=u(_,a);if(c.hasEagerState=!0,c.eagerState=T,Qn(T,_))return ql(t,n,c,0),Ze===null&&jl(),!1}catch{}if(a=gf(t,n,c,r),a!==null)return qn(a,t,r),n0(a,n,r),!0}return!1}function Jf(t,n,a,r){if(r={lane:2,revertLane:Vd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=gf(t,a,r,2),n!==null&&qn(n,t,2)}function mc(t){var n=t.alternate;return t===me||n!==null&&n===me}function e0(t,n){gs=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function n0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var gc={readContext:Tn,use:fc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},i0={readContext:Tn,use:fc,useCallback:function(t,n){return In().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:Hg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,Xg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=In();n=n===void 0?null:n;var r=t();if(Dr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=In();if(a!==void 0){var c=a(n);if(Dr){pn(!0);try{a(n)}finally{pn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=HS.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var n=In();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=t0.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=In();return Zf(a,t,n)},useTransition:function(){var t=jf(!1);return t=Zg.bind(null,me,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=me,c=In();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Re&127)!==0||Tg(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Hg(Ag.bind(null,r,u,t),[t]),r.flags|=2048,_s(9,{destroy:void 0},bg.bind(null,r,u,a,n),null),a},useId:function(){var t=In(),n=Ze.identifierPrefix;if(Se){var a=Ii,r=Bi;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=LS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:zg,useActionState:zg,useOptimistic:function(t){var n=In();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return In().memoizedState=FS.bind(null,me)},useEffectEvent:function(t){var n=In(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},a0={readContext:Tn,use:fc,useCallback:qg,useContext:Tn,useEffect:Yf,useImperativeHandle:jg,useInsertionEffect:Vg,useLayoutEffect:kg,useMemo:Yg,useReducer:dc,useRef:Fg,useState:function(){return dc(ca)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=on();return Wg(a,je.memoizedState,t,n)},useTransition:function(){var t=dc(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Po(t),n]},useSyncExternalStore:Eg,useId:Jg,useHostTransitionStatus:Qf,useFormState:Pg,useActionState:Pg,useOptimistic:function(t,n){var a=on();return wg(a,je,t,n)},useMemoCache:Vf,useCacheRefresh:$g,useEffectEvent:Gg},GS={readContext:Tn,use:fc,useCallback:qg,useContext:Tn,useEffect:Yf,useImperativeHandle:jg,useInsertionEffect:Vg,useLayoutEffect:kg,useMemo:Yg,useReducer:Xf,useRef:Fg,useState:function(){return Xf(ca)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=on();return je===null?Zf(a,t,n):Wg(a,je.memoizedState,t,n)},useTransition:function(){var t=Xf(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Po(t),n]},useSyncExternalStore:Eg,useId:Jg,useHostTransitionStatus:Qf,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=on();return je!==null?wg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:$g,useEffectEvent:Gg};function $f(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:B({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var td={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),Uo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),Uo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ni(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(qn(n,t,a),Uo(n,t,a))}};function r0(t,n,a,r,c,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!Eo(a,r)||!Eo(c,u):!0}function s0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&td.enqueueReplaceState(n,n.state,null)}function Ur(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=B({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function o0(t){Xl(t)}function l0(t){console.error(t)}function c0(t){Xl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function u0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ed(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function f0(t){return t=Oa(t),t.tag=3,t}function d0(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){u0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){u0(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function VS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Fd(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Fd(t,r,c)),!1}throw Error(s(435,a.tag))}return Fd(t,r,c),Ic(),!1}if(Se)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Sf&&(t=Error(s(422),{cause:r}),Ao(fi(t,a)))):(r!==Sf&&(n=Error(s(423),{cause:r}),Ao(fi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=fi(r,a),c=ed(t.stateNode,r,c),Uf(t,c),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,a),jo===null?jo=[u]:jo.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ed(a.stateNode,r,t),Uf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=f0(c),d0(c,t,a,r),Uf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nd=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?gg(n,null,a,r):wr(n,t.child,a,r)}function h0(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Tr(n),r=If(t,n,a,_,u,c),T=Ff(),t!==null&&!fn?(Hf(t,n,c),ua(t,n,c)):(Se&&T&&Kl(n),n.flags|=1,gn(t,n,r,c),n.child)}function p0(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!vf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,m0(t,n,u,r,c)):(t=Wl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ud(t,c)){var _=u.memoizedProps;if(a=a.compare,a=a!==null?a:Eo,a(_,r)&&t.ref===n.ref)return ua(t,n,c)}return n.flags|=1,t=aa(u,r),t.ref=n.ref,t.return=n,n.child=t}function m0(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Eo(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,ud(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ua(t,n,c)}return id(t,n,a,r,c)}function g0(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return v0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,u!==null?u.cachePool:null),u!==null?xg(n,u):Lf(),yg(n);else return r=n.lanes=536870912,v0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(ec(n,u.cachePool),xg(n,u),Ia(),n.memoizedState=null):(t!==null&&ec(n,null),Lf(),Ia());return gn(t,n,c,a),n.child}function Io(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function v0(t,n,a,r,c){var u=Rf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&ec(n,null),Lf(),yg(n),t!==null&&Er(t,n,r,!0),n.childLanes=c,null}function _c(t,n){return n=xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function _0(t,n,a){return wr(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function kS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=_c(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(zf(n),(t=Qe)?(t=Xv(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=eg(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return _c(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(zf(n),c)if(n.flags&256)n.flags&=-257,n=_0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Er(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Pa.current===null){if(r=Ze,r!==null&&(_=dt(r,a),_!==0&&_!==u.retryLane))throw u.retryLane=_,xr(t,_),qn(r,t,_),nd;Ic()}n=_0(t,n,a)}else t=u.treeContext,Qe=gi(_.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&ag(n,t),n=_c(n,r),n.flags|=134221824;return n}return t=aa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function id(t,n,a,r,c){return Tr(n),a=If(t,n,a,r,void 0,c),r=Ff(),t!==null&&!fn?(Hf(t,n,c),ua(t,n,c)):(Se&&r&&Kl(n),n.flags|=1,gn(t,n,a,c),n.child)}function x0(t,n,a,r,c,u){return Tr(n),n.updateQueue=null,a=Mg(n,r,a,c),Sg(t),r=Ff(),t!==null&&!fn?(Hf(t,n,u),ua(t,n,u)):(Se&&r&&Kl(n),n.flags|=1,gn(t,n,a,u),n.child)}function y0(t,n,a,r,c){if(Tr(n),n.stateNode===null){var u=cs,_=a.contextType;typeof _=="object"&&_!==null&&(u=Tn(_)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=td,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},wf(n),_=a.contextType,u.context=typeof _=="object"&&_!==null?Tn(_):cs,u.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&($f(n,a,_,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&td.enqueueReplaceState(u,u.state,null),Lo(n,r,u,c),No(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var T=n.memoizedProps,I=Ur(a,T);u.props=I;var Q=u.context,ot=a.contextType;_=cs,typeof ot=="object"&&ot!==null&&(_=Tn(ot));var xt=a.getDerivedStateFromProps;ot=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ot||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||Q!==_)&&s0(n,u,r,_),La=!1;var Z=n.memoizedState;u.state=Z,Lo(n,r,u,c),No(),Q=n.memoizedState,T||Z!==Q||La?(typeof xt=="function"&&($f(n,a,xt,r),Q=n.memoizedState),(I=La||r0(n,a,I,r,Z,Q,_))?(ot||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),u.props=r,u.state=Q,u.context=_,r=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Df(t,n),_=n.memoizedProps,ot=Ur(a,_),u.props=ot,xt=n.pendingProps,Z=u.context,Q=a.contextType,I=cs,typeof Q=="object"&&Q!==null&&(I=Tn(Q)),T=a.getDerivedStateFromProps,(Q=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==xt||Z!==I)&&s0(n,u,r,I),La=!1,Z=n.memoizedState,u.state=Z,Lo(n,r,u,c),No();var st=n.memoizedState;_!==xt||Z!==st||La||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof T=="function"&&($f(n,a,T,r),st=n.memoizedState),(ot=La||r0(n,a,ot,r,Z,st,I)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,st,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,st,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=st),u.props=r,u.state=st,u.context=I,r=ot):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,xs(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=wr(n,t.child,null,c),n.child=wr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ua(t,n,c),t}function S0(t,n,a,r){return Sr(),n.flags|=256,gn(t,n,a,r),n.child}var ad={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rd(t){return{baseLanes:t,cachePool:ug()}}function sd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function M0(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(c?Ba(n):Ia(),(t=Qe)?(t=Xv(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=eg(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw Da(n);return rh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Ia(),c=n.mode,u=xc({mode:"hidden",children:u},c),r=yr(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=rd(a),r.childLanes=sd(t,_,a),n.memoizedState=ad,Io(null,r)):(Ba(n),od(n,u))}var T=t.memoizedState;if(T!==null){var I=T.dehydrated;if(I!==null)return XS(t,n,u,_,r,I,T,a)}return c?(Ia(),c=r.fallback,u=n.mode,T=t.child,I=T.sibling,r=aa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,I!==null?c=aa(I,c):(c=yr(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Io(null,r),r=n.child,c=t.child.memoizedState,c===null?c=rd(a):(u=c.cachePool,u!==null?(T=cn._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=ug(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=sd(t,_,a),n.memoizedState=ad,Io(t.child,r)):(Ba(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function od(t,n){return n=xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return wr(n,t.child,null,a),t=od(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function XS(t,n,a,r,c,u,_,T){if(a)return n.flags&256?(Ba(n),n.flags&=-257,yc(t,n,T)):n.memoizedState!==null?(Ia(),n.child=t.child,n.flags|=128,null):(Ia(),u=c.fallback,_=n.mode,c=xc({mode:"visible",children:c.children},_),u=yr(u,_,T,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,wr(n,t.child,null,T),c=n.child,c.memoizedState=rd(T),c.childLanes=sd(t,r,T),n.memoizedState=ad,Io(null,c));if(Ba(n),rh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ao({value:c,source:null,stack:null})),yc(t,n,T)}if(fn||Er(t,n,T,!1),r=(T&t.childLanes)!==0,fn||r){if(Pa.current!==null)return yc(t,n,T);if(r=Ze,r!==null&&(c=dt(r,T),c!==0&&c!==_.retryLane))throw _.retryLane=c,xr(t,c),qn(r,t,c),nd;return ah(u)||Ic(),yc(t,n,T)}return ah(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Qe=gi(u.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&ag(n,t),n=od(n,c.children),n.flags|=134221824,n)}function E0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function T0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,r,c,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=u)}function ld(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var _=An.current;if(n.flags&128)return Oo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Oo(n,_),c==="backwards"&&t!==null?(ld(t),gn(t,n,r,a),ld(t)):gn(t,n,r,a),r=Se?bo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E0(t,a,n);else if(t.tag===19)E0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=T0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ld(n)),Sc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=T0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,r)}return n.child}function b0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ua(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ud(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function jS(t,n,a){switch(n.tag){case 3:L(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),Sr();break;case 27:case 5:$(n);break;case 4:L(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ba(n),n.flags|=128,null;r=Er(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?M0(t,n,a):(Ba(n),t=ua(t,n,a),t!==null?t.sibling:null)}Ba(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Er(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return cd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Oo(n,An.current),r)break;return null;case 22:return n.lanes=0,g0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return ua(t,n,a)}function A0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ud(t,a)&&(n.flags&128)===0)return fn=!1,jS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,Se&&(n.flags&1048576)!==0&&ig(n,bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")vf(t)?(r=Ur(t,r),n.tag=1,n=y0(null,n,t,r,a)):(n.tag=0,n=id(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===k){n.tag=11,n=h0(null,n,t,r,a);break t}else if(c===vt){n.tag=14,n=p0(null,n,t,r,a);break t}else if(c===it){n.tag=10,n.type=t,n=b0(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return id(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ur(r,n.pendingProps),y0(t,n,r,c,a);case 3:t:{if(L(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Df(t,n),Lo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ua(n,cn,r),r!==u.cache&&Tf(n,[cn],a,!0),No(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=S0(t,n,r,a);break t}else if(r!==c){c=fi(Error(s(424)),n),Ao(c),n=S0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=gi(t.firstChild),yn=n,Se=!0,wa=null,pi=!0,a=gg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Sr(),r===c){n=ua(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return xs(t,n),t===null?(a=Qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Dv(n.type,n.pendingProps,oe.current,n)):n.memoizedState=Qv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return $(n),t===null&&Se&&(r=n.stateNode=Yv(n.type,n.pendingProps,oe.current),yn=n,pi=!0,c=Qe,qa(n.type)?(sh=c,Qe=gi(r.firstChild)):Qe=c),gn(t,n,n.pendingProps.children,a),xs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((c=r=Qe)&&(r=FM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Qe=gi(r.firstChild),pi=!1,c=!0):c=!1),c||Da(n)),$(n),c=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,Qd(c,u)?r=null:_!==null&&Qd(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=If(t,n,OS,null,null,a),Bs._currentValue=c),xs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Qe)&&(a=HM(a,n.pendingProps,pi),a!==null?(n.stateNode=a,yn=n,Qe=null,t=!0):t=!1),t||Da(n)),null;case 13:return M0(t,n,a);case 4:return L(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=wr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return h0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,xs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return b0(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Tr(n),c=Tn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return p0(t,n,n.type,n.pendingProps,a);case 15:return m0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return kS(t,n,a);case 22:return g0(t,n,a,n.pendingProps);case 24:return Tr(n),r=Tn(cn),t===null?(c=Rf(),c===null&&(c=Ze,u=bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},wf(n),Ua(n,cn,c)):((t.lanes&a)!==0&&(Df(t,n),Lo(n,null,null,a),No()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ua(n,cn,r)):(r=u.cache,Ua(n,cn,r),r!==c.cache&&Tf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:xs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function fa(t){t.flags|=4}function fd(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?e_(n,r):e_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(ov())t.flags|=8192;else throw Cr=ic,Cf}else t.flags&=-16777217}function R0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!n_(n))if(ov())t.flags|=8192;else throw Cr=ic,Cf}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,Ts|=n)}function Fo(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function qS(t,n,a){var r=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),oa(cn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ds(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),Je(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(fa(n),u!==null?(Je(n),R0(n,u)):(Je(n),fd(n,c,null,r,a))):u?u!==t.memoizedState?(fa(n),Je(n),R0(n,u)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&fa(n),Je(n),fd(n,c,t,r,a)),null;case 27:if(gt(n),a=oe.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ft.current,ds(n)?rg(n):(t=Yv(c,r,a),n.stateNode=t,fa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(u=Ft.current,ds(n))rg(n);else{var _=Ko(oe.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}u[zt]=n,u[Qt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Cn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&fa(n)}}return Je(n),n.subtreeFlags&=-33554433,fd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=oe.current,ds(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[zt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Av(t.nodeValue,a)),t||Da(n,!0)}else t=Ko(t).createTextNode(r),t[zt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=ds(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[zt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ds(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[zt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),c=!1}else c=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&qd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return oa(n.type),Je(n),null;case 19:if(Pf(n),r=n.memoizedState,r===null)return Je(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Fo(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=oc(t),u!==null){for(n.flags|=128,Fo(r,!1),t=u.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)tg(a,t),a=a.sibling;return Oo(n,An.current&1|2),Se&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Oc&&(n.flags|=128,c=!0,Fo(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Fo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!Se)return Je(n),null}else 2*q()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Fo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,u=An.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Oo(n,u):(a=u,ie(bn,n),ie(An,a),Nn===null&&(Nn=n)),Se&&ra(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return Jn(n),Of(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ut(Ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(cn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function YS(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(cn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Pf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return oa(n.type),null;case 22:case 23:return Jn(n),Of(),t!==null&&Ut(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(cn),null;case 25:return null;default:return null}}function C0(t,n){switch(yf(n),n.tag){case 3:oa(cn),E();break;case 26:case 27:case 5:gt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Pf(n);break;case 10:oa(n.type);break;case 22:case 23:Jn(n),Of(),t!==null&&Ut(Ar);break;case 24:oa(cn)}}function Ho(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,_=a.inst;r=u(),_.destroy=r}a=a.next}while(a!==c)}}catch(T){Ve(n,n.return,T)}}function Fa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,c=n;var I=a,Q=T;try{Q()}catch(ot){Ve(c,I,ot)}}}r=r.next}while(r!==u)}}catch(ot){Ve(n,n.return,ot)}}function w0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{_g(n,a)}catch(r){Ve(t,t.return,r)}}}function D0(t,n,a){a.props=Ur(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=na(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Bv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ii(t);p(t.child,!1,BM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){Ve(t,n,T)}}function Rn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)kv(t.stateNode,n[a])}function U0(t){for(var n=t.return;n!==null&&(hd(n)&&kv(t.stateNode,n.stateNode),!dd(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(hd(n)&&IM(t.stateNode,n.stateNode),!dd(n));)n=n.return}function dd(t){return t.tag===5||t.tag===3||t.tag===27}function hd(t){return t&&t.tag===7&&t.stateNode!==null}function pd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(t,t.return,c)}}function md(t,n,a){try{var r=t.stateNode;xM(r,t.type,a,n),r[Qt]=n}catch(c){Ve(t,t.return,c)}}function N0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function gd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||N0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,r),t=t.sibling;t!==null;)vd(t,n,a,r),t=t.sibling}function Tc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tc(t,n,a,r),t=t.sibling;t!==null;)Tc(t,n,a,r),t=t.sibling}function L0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Cn(n,r,a),n[zt]=t,n[Qt]=a}catch(u){Ve(t,t.return,u)}}var bc=!1,$n=null;function O0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bc=!0)}var Hi=null;function z0(){var t=Hi;return Hi=null,t}var kn=0;function ys(t,n,a,r,c){return kn=0,P0(t.child,n,a,r,c)}function P0(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=th(_);r.push(T),T.view&&(u=!0)}else u||th(_).view&&(u=!0);bc=!0,zv(_,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||P0(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?Pv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(ys(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function _d(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=na(r,a),u=ia(r.default,a.paired?r.share:r.enter);u!=="none"?ys(t,c,u,null,!1)?(Ac(t),a.paired||n||Cs(t,r.onEnter)):Gi(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_d(t,n),t=t.sibling;else Ac(t)}function xd(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ia(a.default,a.share);if(u!=="none"&&(ys(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Cs(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}xd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),r=$n!==null?$n.get(a):void 0,c=ia(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(ys(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,$n.delete(a),Cs(t,n.onShare)):Cs(t,n.onExit):Gi(t.child,!1)),$n!==null&&xd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else $n!==null&&xd(t)}function B0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&ys(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&B0(t);t=t.sibling}}function Sd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}Sd(t)}t=t.sibling}}function Rc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),Sd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rc(t),t=t.sibling;else Sd(t)}function I0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&I0(t),t=t.sibling}function Md(t,n,a,r,c,u,_){for(var T=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&kn<u.length){var Q=u[kn],ot=th(I);(Q.view||ot.view)&&(T=!0);var xt;if(xt=(t.flags&4)===0)if(ot.clip)xt=!0;else{xt=Q.rect;var Z=ot.rect;xt=xt.y!==Z.y||xt.x!==Z.x||xt.height!==Z.height||xt.width!==Z.width}xt&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&zv(I,kn===0?a:a+"_"+kn,c),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(I,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Md(t,n.child,a,r,c,u,_)&&(T=!0));n=n.sibling}return T}function F0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=na(a,r),u=ia(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;kn=0,c=Md(r,T,c,c,u,_,!1),(t.flags&4)!==0&&c&&Cs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&F0(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,Ed=!1,H0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ki=!1,Vo=!1,Cc=!1,Td=!1;function WS(t,n,a){if(t=t.containerInfo,Zd=Is,t=Xm(t),uf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,I=-1,Q=-1,ot=0,xt=0,Z=t,st=null;e:for(;;){for(var Bt;Z!==r||u!==0&&Z.nodeType!==3||(I=T+u),Z!==_||c!==0&&Z.nodeType!==3||(Q=T+c),Z.nodeType===3&&(T+=Z.nodeValue.length),(Bt=Z.firstChild)!==null;)st=Z,Z=Bt;for(;;){if(Z===t)break e;if(st===r&&++ot===u&&(I=T),st===_&&++xt===c&&(Q=T),(Bt=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=Bt}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Kd={focusedElem:t,selectionRange:r},Is=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&yd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&O0(t),wc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&yd(r),wc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&O0(t),wc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(a&&B0(t),wc(a))}}$n=null}function wc(t){for(;Mn!==null;){var n=Mn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Ur(n.type,c);a=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(T){Ve(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ih(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ih(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=na(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ia(c.default,c.update),c!=="none"&&ys(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function G0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),r&4&&Ho(5,a);break;case 1:if(Xi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ve(a,a.return,_)}else{var c=Ur(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ve(a,a.return,_)}}r&64&&w0(a),r&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{_g(t,n)}catch(_){Ve(a,a.return,_)}}break;case 27:n===null&&r&4&&L0(a);case 26:case 5:Xi(t,a),n===null&&r&4&&pd(a),r&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),r&4&&j0(t,a);break;case 13:Xi(t,a),r&4&&q0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=sM.bind(null,a),GM(t,a))));break;case 22:if(r=a.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,c=Fe,Sn=r,(Fe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Xi(t,a),Sn=n,Fe=c}break;case 30:Xi(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:Xi(t,a)}}function bd(t,n){for(t=t.child;t!==null;)V0(t,n),t=t.sibling}function V0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){Ve(t,t.return,I)}Ad(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(I){Ve(t,t.return,I)}break;case 18:try{var T=t.stateNode;n?Ov(T,!0):Ov(t.stateNode,!1)}catch(I){Ve(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Ad(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:V0(a,r);break t;case 22:a.memoizedState===null&&Ad(a,r);break t;default:Ad(a,r)}}t=t.sibling}}function k0(t){var n=t.alternate;n!==null&&(t.alternate=null,k0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Xn=!1;function Si(t,n,a){for(a=a.child;a!==null;)X0(t,n,a),a=a.sibling}function X0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Fe||Rn(a,n),Si(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Rn(a,n),Go(a);var r=tn,c=Xn;qa(a.type)&&(tn=a.stateNode,Xn=!1),Si(t,n,a),Wv(a.stateNode,a.type,a.memoizedProps),tn=r,Xn=c;break;case 5:Fe||Rn(a,n),Go(a);case 6:if(a.tag===6&&Go(a),r=tn,c=Xn,tn=null,Si(t,n,a),tn=r,Xn=c,tn!==null)if(Xn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}else try{tn.removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}break;case 18:tn!==null&&(Xn?(t=tn,Lv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fs(t)):Lv(tn,a.stateNode));break;case 4:r=tn,c=Xn,tn=a.stateNode.containerInfo,Xn=!0,Si(t,n,a),tn=r,Xn=c;break;case 0:case 11:case 14:case 15:Fa(2,a,n),Fe||Fa(4,a,n),Si(t,n,a);break;case 1:Fe||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&D0(a,n,r)),Si(t,n,a);break;case 21:Si(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Si(t,n,a),Fe=r;break;case 30:Rn(a,n),Si(t,n,a);break;case 7:Fe||Rn(a,n),Si(t,n,a);break;default:Si(t,n,a)}}function j0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fs(t)}catch(a){Ve(n,n.return,a)}}}function q0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fs(t)}catch(a){Ve(n,n.return,a)}}function ZS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new H0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new H0),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=ZS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=oM.bind(null,t,r);r.then(c,c)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],_=t,T=n,I=T;t:for(;I!==null;){switch(I.tag){case 27:if(qa(I.type)){tn=I.stateNode,Xn=!1;break t}break;case 5:tn=I.stateNode,Xn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Xn=!0;break t}I=I.return}if(tn===null)throw Error(s(160));X0(_,T,u),tn=null,Xn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Y0(n,t,a),n=n.sibling}var Mi=null;function Y0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Fn(n,t,a),Hn(t),c&4&&(Fa(3,t,t.return),Ho(3,t),Fa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Mi,Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=Dv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[zt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Cn(r,n,a),r[zt]=t,Ne(r),n=r;break t;case"link":if(u=t_("link","href",c).get(n+(a.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=t_("meta","content",c).get(n+(a.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[zt]=t,Ne(r),n=r}t.stateNode=n}else Sn||uh(u,t.type,t.stateNode);else t.stateNode=$v(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Sn||uh(u,t.type,t.stateNode):$v(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&md(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&c&4&&md(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Fn(n,t,a),Vi=u,Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{ns(n,""),Le=!0}catch(ot){Ve(t,t.return,ot)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,md(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Ed=!0);break;case 6:if(Fn(n,t,a),Hn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(ot){Ve(t,t.return,ot)}}break;case 3:if(Le=!1,jc=null,u=Mi,Mi=Qo(n.containerInfo),Fn(n,t,a),Mi=u,Hn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Fs(n.containerInfo)}catch(ot){Ve(t,t.return,ot)}Ed&&(Ed=!1,W0(t)),Le=!1;break;case 4:c=Vi,Vi=Sn,r=pm(),u=Mi,Mi=Qo(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Mi=u,Le&&Vo&&(Cc=!0),Le=r,Vi=c;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Sn,I=Fe,Q=Vi;Sn=T||u,Vi=Q||u,Fe=I||_,Fn(n,t,a),Fe=I,Vi=Q,Sn=T,Hn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Sn||Fe||(n=_||Fe,a=Sn,r=Fe,Sn=u||Sn,Fe=n,Ha(t,2),Sn=a,Fe=r),!u&&Vi||bd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Fe||r===null||Rn(r,r.return)),c=pm(),u=Vo,_=(a&335544064)===a,T=t.memoizedProps,Vo=_&&ia(T.default,T.update)!=="none",Fn(n,t,a),Hn(t),_&&r!==null&&Le&&(t.flags|=4),Vo=u,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(N0(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(hd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(dd(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,I=gd(t);Tc(t,I,T,_);break;case 5:var Q=a.stateNode;a.flags&32&&(ns(Q,""),a.flags&=-33);var ot=gd(t);Tc(t,ot,Q,_);break;case 3:case 4:var xt=a.stateNode.containerInfo,Z=gd(t);vd(t,Z,xt,_);break;default:throw Error(s(161))}}catch(st){Ve(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function W0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;W0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function Ss(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Z0(n,t),n=n.sibling;else F0(n)}function Z0(t,n){var a=t.alternate;if(a===null)_d(t,!1);else switch(t.tag){case 3:if(Td=ki=!1,z0(),Ss(n,t),!ki&&!Cc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Pv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Td=!0}Hi=null;break;case 5:Ss(n,t);break;case 4:r=ki,ki=!1,Ss(n,t),ki&&(Cc=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_d(t,!1):Ss(n,t));break;case 30:r=ki,c=z0(),ki=!1,Ss(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=na(u,_),_=na(a.memoizedProps,_);var T=ia(u.default,u.update);T==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=Md(t,a,n,_,T,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cs(t,t.memoizedProps.onUpdate),Hi=c):c!==null&&(c.push.apply(c,Hi),Hi=c),ki=(t.flags&32)!==0?!0:r;break;default:Ss(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)G0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Fa(4,a,a.return),Ha(a,r);break;case 1:Rn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&D0(a,a.return,c),Ha(a,r);break;case 27:(r&2)!==0&&Wv(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||Go(a),Ha(a,r);break;case 6:Go(a);break;case 26:Rn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:Rn(a,a.return),Ha(a,r);break;case 7:Rn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,_=u.flags,T=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(c,u,a),Ho(4,u);break;case 1:if(Ei(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ot){Ve(r,r.return,ot)}if(r=u,c=r.updateQueue,c!==null){var I=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)vg(Q[c],I)}catch(ot){Ve(r,r.return,ot)}}T&&_&64&&w0(u),Fi(u,u.return);break;case 27:(a&2)!==0&&L0(u);case 5:u.tag!==5&&u.tag!==27||U0(u),Ei(c,u,a),T&&r===null&&_&4&&pd(u),Fi(u,u.return);break;case 6:U0(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||Sn||uh(Qo(I.ownerDocument),u.type,I),Ei(c,u,a),T&&r===null&&_&4&&pd(u),Fi(u,u.return);break;case 12:Ei(c,u,a);break;case 31:Ei(c,u,a),T&&_&4&&j0(c,u);break;case 13:Ei(c,u,a),T&&_&4&&q0(c,u);break;case 22:u.memoizedState===null&&Ei(c,u,a),Fi(u,u.return);break;case 30:Ei(c,u,a),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ei(c,u,a)}n=n.sibling}}function Rd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ro(a))}function Cd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function mi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)K0(t,n,a,r),n=n.sibling;else c&&I0(n)}function K0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Rc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,r),u&2048&&Ho(9,n);break;case 1:mi(t,n,a,r);break;case 3:mi(t,n,a,r),c&&Td&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Ro(u)));break;case 12:if(u&2048){mi(t,n,a,r),u=n.stateNode;try{var _=n.memoizedProps,T=_.id,I=_.onPostCommit;typeof I=="function"&&I(T,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Ve(n,n.return,Q)}}else mi(t,n,a,r);break;case 31:mi(t,n,a,r);break;case 13:mi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Rc(T),_._visibility&2?mi(t,n,a,r):ko(t,n)):(c&&T!==null&&T.memoizedState!==null&&Rc(n),_._visibility&2?mi(t,n,a,r):(_._visibility|=2,Ms(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Rd(T,n);break;case 24:mi(t,n,a,r),u&2048&&Cd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(t,n,a,r);break;default:mi(t,n,a,r)}}function Ms(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,T=a,I=r,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Ms(u,_,T,I,c),Ho(8,_);break;case 23:break;case 22:var ot=_.stateNode;_.memoizedState!==null?ot._visibility&2?Ms(u,_,T,I,c):ko(u,_):(ot._visibility|=2,Ms(u,_,T,I,c)),c&&Q&2048&&Rd(_.alternate,_);break;case 24:Ms(u,_,T,I,c),c&&Q&2048&&Cd(_.alternate,_);break;default:Ms(u,_,T,I,c)}n=n.sibling}}function ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:ko(a,r),c&2048&&Rd(r.alternate,r);break;case 24:ko(a,r),c&2048&&Cd(r.alternate,r);break;default:ko(a,r)}n=n.sibling}}var Nr=8192;function Lr(t,n,a){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)Q0(t,n,a),t=t.sibling}function Q0(t,n,a){switch(t.tag){case 26:Lr(t,n,a),t.flags&Nr&&(t.memoizedState!==null?e1(a,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&a_(a,t)));break;case 5:Lr(t,n,a),t.flags&Nr&&(t=t.stateNode,(n&335544128)===n&&a_(a,t));break;case 3:case 4:var r=Mi;Mi=Qo(t.stateNode.containerInfo),Lr(t,n,a),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Lr(t,n,a),Nr=r):Lr(t,n,a));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,$n===null&&($n=new Map),$n.set(r,c)}Lr(t,n,a);break;default:Lr(t,n,a)}}function J0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Xo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,tv(r,t)}J0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$0(t),t=t.sibling}function $0(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Fa(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uc(t)):Xo(t);break;default:Xo(t)}}function Uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,tv(r,t)}J0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uc(n));break;default:Uc(n)}t=t.sibling}}function tv(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Fa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ro(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else t:for(a=t;Mn!==null;){r=Mn;var c=r.sibling,u=r.return;if(k0(r),r===a){Mn=null;break t}if(c!==null){c.return=u,Mn=c;break t}Mn=u}}}var KS={getCacheForType:function(t){var n=Tn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(cn).controller.signal}},QS=typeof WeakMap=="function"?WeakMap:Map,Be=0,Ze=null,Te=null,Re=0,Ge=0,ti=null,Ga=!1,Es=!1,wd=!1,da=0,sn=0,Va=0,Or=0,Nc=0,ei=0,Ts=0,jo=null,jn=null,Dd=!1,Lc=0,ev=0,Oc=1/0,zc=null,ka=null,nn=0,Ti=null,zr=null,ji=0,Ud=0,Nd=null,nv=null,bs=null,As=null,Rs=null,qo=0,Pc=null;function ni(){return(Be&2)!==0&&Re!==0?Re&-Re:yt.T!==null?Vd():Rt()}function iv(){if(ei===0)if((Re&536870912)===0||Se){var t=$i;$i<<=1,($i&3932160)===0&&($i=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function Cs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Bv(na(t.memoizedProps,a))),As===null&&(As=[]),As.push(n.bind(null,r))}}function qn(t,n,a){(t===Ze&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(ws(t,0),Xa(t,Re,ei,!1)),gr(t,a),((Be&2)===0||t!==Ze)&&(t===Ze&&((Be&2)===0&&(Or|=a),sn===4&&Xa(t,Re,ei,!1)),qi(t))}function av(t,n,a){if((Be&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),c=r?tM(t,n):Od(t,n,!0),u=r;do{if(c===0){Es&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!JS(a)){c=Od(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;c=jo;var I=T.current.memoizedState.isDehydrated;if(I&&(ws(T,_).flags|=256),_=Od(T,_,!1),_!==2&&_!==6){if(wd&&!I){T.errorRecoveryDisabledLanes|=u,Or|=u,c=4;break t}u=jn,jn=c,u!==null&&(jn===null?jn=u:jn.push.apply(jn,u))}c=_}if(u=!1,c!==2)continue}}if(c===1){ws(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ei,!Ga);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-q(),10<c)){if(Xa(r,n,ei,!Ga),mr(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=$d(rv.bind(null,r,a,jn,zc,Dd,n,ei,Or,Ts,Ga,u,"Throttled",-0,0),c);break t}rv(r,a,jn,zc,Dd,n,ei,Or,Ts,Ga,u,null,-0,0)}}break}while(!0);qi(t)}function rv(t,n,a,r,c,u,_,T,I,Q,ot,xt,Z,st){t.timeoutHandle=-1;var Bt=n.subtreeFlags,Jt=(u&335544064)===u;if(xt=null,(Jt||Bt&8192||(Bt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,Q0(n,u,xt),Jt&&(Bt=xt,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=tl.bind(Bt),Jt.finished.then(Bt,Bt))),Bt=(u&62914560)===u?Lc-q():(u&4194048)===u?ev-q():0,Bt=n1(xt,Bt),Bt!==null)){ji=u,t.cancelPendingCommit=Bt(hv.bind(null,t,n,u,a,r,c,_,T,I,Q,ot,xt,null,Z,st)),Xa(t,u,_,!Q);return}hv(t,n,u,a,r,c,_,T,I,Q,ot,xt)}function JS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!Qn(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=Ll(t,n),n&=~Nc,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Dn(c),_=1<<u;r[u]=-1,c&=~_}a!==0&&D(t,a,n)}function Bc(){return(Be&6)===0?(Yo(0),!1):!0}function Ld(){if(Te!==null){if(Ge===0)var t=Te.return;else t=Te,sa=Mr=null,Gf(t),ms=null,Do=0,t=Te;for(;t!==null;)C0(t.alternate,t),t=t.return;Te=null}}function ws(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,MM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ld(),Ze=t,Te=a=aa(t.current,null),Re=n,Ge=0,ti=null,Ga=!1,Es=Ta(t,n),wd=!1,Ts=ei=Nc=Or=Va=sn=0,jn=jo=null,Dd=!1,da=Ll(t,n),jl(),a}function sv(t,n){me=null,yt.H=gc,n===ps||n===nc?(n=hg(),Ge=3):n===Cf?(n=hg(),Ge=4):Ge=n===nd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Te===null&&(sn=1,vc(t,fi(n,t.current)))}function ov(){var t=bn.current;return t===null?!0:(Re&4194048)===Re?Nn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Nn:!1}function lv(){var t=yt.H;return yt.H=gc,t===null?gc:t}function cv(){var t=yt.A;return yt.A=KS,t}function Ic(){sn=4,Ga||(Re&4194048)!==Re&&bn.current!==null||(Es=!0),(Va&134217727)===0&&(Or&134217727)===0||Ze===null||Xa(Ze,Re,ei,!1)}function Od(t,n,a){var r=Be;Be|=2;var c=lv(),u=cv();(Ze!==t||Re!==n)&&(zc=null,ws(t,n)),n=!1;var _=sn;t:do try{if(Ge!==0&&Te!==null){var T=Te,I=ti;switch(Ge){case 8:Ld(),_=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var Q=Ge;if(Ge=0,ti=null,Ds(t,T,I,Q),a&&Es){_=0;break t}break;default:Q=Ge,Ge=0,ti=null,Ds(t,T,I,Q)}}$S(),_=sn;break}catch(ot){sv(t,ot)}while(!0);return n&&t.shellSuspendCounter++,sa=Mr=null,Be=r,yt.H=c,yt.A=u,Te===null&&(Ze=null,Re=0,jl()),_}function $S(){for(;Te!==null;)uv(Te)}function tM(t,n){var a=Be;Be|=2;var r=lv(),c=cv();Ze!==t||Re!==n?(zc=null,Oc=q()+500,ws(t,n)):Es=Ta(t,n);t:do try{if(Ge!==0&&Te!==null){n=Te;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,Ds(t,n,u,1);break;case 2:case 9:if(fg(u)){Ge=0,ti=null,fv(n);break}n=function(){Ge!==2&&Ge!==9||Ze!==t||(Ge=7),qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:fg(u)?(Ge=0,ti=null,fv(n)):(Ge=0,ti=null,Ds(t,n,u,7));break;case 5:var _=null;switch(Te.tag){case 26:_=Te.memoizedState;case 5:case 27:var T=Te;if(_?n_(_):T.stateNode.complete){Ge=0,ti=null;var I=T.sibling;if(I!==null)Te=I;else{var Q=T.return;Q!==null?(Te=Q,Fc(Q)):Te=null}break e}}Ge=0,ti=null,Ds(t,n,u,5);break;case 6:Ge=0,ti=null,Ds(t,n,u,6);break;case 8:Ld(),sn=6;break t;default:throw Error(s(462))}}eM();break}catch(ot){sv(t,ot)}while(!0);return sa=Mr=null,yt.H=r,yt.A=c,Be=a,Te!==null?0:(Ze=null,Re=0,jl(),sn)}function eM(){for(;Te!==null&&!Gt();)uv(Te)}function uv(t){var n=A0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Fc(t):Te=n}function fv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=x0(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=x0(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Gf(n);var r=n;r===yn&&(Se?(Ql(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(Ql(r),Se=!0));default:C0(a,n),n=Te=tg(n,da),n=A0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Te=n}function Ds(t,n,a,r){sa=Mr=null,Gf(n),ms=null,Do=0;var c=n.return;try{if(VS(t,c,n,a,Re)){sn=1,vc(t,fi(a,t.current)),Te=null;return}}catch(u){if(c!==null)throw Te=c,u;sn=1,vc(t,fi(a,t.current)),Te=null;return}n.flags&32768?(Se||r===1?t=!0:Es||(Re&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),dv(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){dv(n,Ga);return}t=n.return;var a=qS(n.alternate,n,da);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);sn===0&&(sn=5)}function dv(t,n){do{var a=YS(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);sn=6,Te=null}function hv(t,n,a,r,c,u,_,T,I,Q,ot,xt){t.cancelPendingCommit=null;do Hc();while(nn!==0);if((Be&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(Te=Ze=null,Re=0),zr=n,Ti=t,ji=a,Nd=c,nv=r,nM(t,n,a,_,T,I,xt)}}function nM(t,n,a,r,c,u,_){var T=n.lanes|n.childLanes;if(Ud=T,T|=mf,ju(t,a,T,r,c,u),As=null,(a&335544064)===a?(Rs=DS(t),r=10262):(Rs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,lM(bt,function(){return Id(),null})):(t.callbackNode=null,t.callbackPriority=0),bc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,c=It.p,It.p=2,u=Be,Be|=4;try{WS(t,n,a)}finally{Be=u,It.p=c,yt.T=r}}nn=1,bc?bs=CM(_,t.containerInfo,Rs,zd,Pd,aM,Bd,Id,iM):(zd(),Pd(),Bd())}function iM(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function aM(){nn===3&&(nn=0,Z0(zr,Ti),nn=4)}function zd(){if(nn===1){nn=0;var t=Ti,n=zr,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var c=It.p;It.p=2;var u=Be;Be|=4;try{Vo=Cc=!1,Y0(n,t,a),a=Kd;var _=Xm(t.containerInfo),T=a.focusedElem,I=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&km(T.ownerDocument.documentElement,T)){if(I!==null&&uf(T)){var Q=I.start,ot=I.end;if(ot===void 0&&(ot=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(ot,T.value.length);else{var xt=T.ownerDocument||document,Z=xt&&xt.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),Bt=T.textContent.length,Jt=Math.min(I.start,Bt),ge=I.end===void 0?Jt:Math.min(I.end,Bt);!st.extend&&Jt>ge&&(_=ge,ge=Jt,Jt=_);var K=Vm(T,Jt),X=Vm(T,ge);if(K&&X&&(st.rangeCount!==1||st.anchorNode!==K.node||st.anchorOffset!==K.offset||st.focusNode!==X.node||st.focusOffset!==X.offset)){var nt=xt.createRange();nt.setStart(K.node,K.offset),st.removeAllRanges(),Jt>ge?(st.addRange(nt),st.extend(X.node,X.offset)):(nt.setEnd(X.node,X.offset),st.addRange(nt))}}}}for(xt=[],st=T;st=st.parentNode;)st.nodeType===1&&xt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<xt.length;T++){var _t=xt[T];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Is=!!Zd,Kd=Zd=null}finally{Be=u,It.p=c,yt.T=r}}t.current=n,nn=2}}function Pd(){if(nn===2){nn=0;var t=Ti,n=zr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=It.p;It.p=2;var c=Be;Be|=4;try{G0(t,n.alternate,n)}finally{Be=c,It.p=r,yt.T=a}}nn=3}}function Bd(){if(nn===4||nn===3){nn=0;var t=bs;bs=null,pe();var n=Ti,a=zr,r=ji,c=nv,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,zr=Ti=null,pv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),tt(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=yt.T,u=It.p,It.p=2,yt.T=null;try{for(var _=n.onRecoverableError,T=0;T<c.length;T++){var I=c[T];_(I.value,{componentStack:I.stack})}}finally{yt.T=a,It.p=u}}if(c=As,_=Rs,Rs=null,c!==null&&(As=null,_===null&&(_=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Hc(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Pc?qo++:(qo=0,Pc=n):(qo=0,Pc=null),Yo(0)}}function pv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Hc(){return bs!==null&&(bs.skipTransition(),bs=null),zd(),Pd(),Bd(),Id()}function Id(){if(nn!==5)return!1;var t=Ti,n=Ud;Ud=0;var a=tt(ji),r=yt.T,c=It.p;try{It.p=32>a?32:a,yt.T=null,a=Nd,Nd=null;var u=Ti,_=ji;if(nn=0,zr=Ti=null,ji=0,(Be&6)!==0)throw Error(s(331));var T=Be;if(Be|=4,$0(u.current),K0(u,u.current,_,a),Be=T,Yo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ae,u)}catch{}return!0}finally{It.p=c,yt.T=r,pv(t,n)}}function mv(t,n,a){n=fi(a,n),n=ed(t.stateNode,n,2),t=za(t,n,2),t!==null&&(gr(t,2),qi(t))}function Ve(t,n,a){if(t.tag===3)mv(t,t,a);else for(;n!==null;){if(n.tag===3){mv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=f0(2),r=za(n,a,2),r!==null&&(d0(a,r,n,t),gr(r,2),qi(r));break}}n=n.return}}function Fd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new QS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(wd=!0,c.add(a),t=rM.bind(null,t,n,a),n.then(t,t))}function rM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Re&a)===a&&((sn===4||sn===3&&(Re&62914560)===Re&&300>q()-Lc)&&(Be&2)===0?ws(t,0):Nc|=a,Ts===Re&&(Ts=0)),qi(t)}function gv(t,n){n===0&&(n=Ol()),t=xr(t,n),t!==null&&(gr(t,n),qi(t))}function sM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),gv(t,a)}function oM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),gv(t,a)}function lM(t,n){return ne(t,n)}var Us=null,Ns=null,Hd=!1,Gc=!1,Gd=!1,ja=0;function qi(t){t!==Ns&&t.next===null&&(Ns===null?Us=Ns=t:Ns=Ns.next=t),Gc=!0,Hd||(Hd=!0,uM())}function Yo(t,n){if(!Gd&&Gc){Gd=!0;do for(var a=!1,r=Us;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var _=r.suspendedLanes,T=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=c&~(_&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,yv(r,u))}else u=Re,u=mr(r,r===Ze?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ta(r,u)||(a=!0,yv(r,u));r=r.next}while(a);Gd=!1}}function cM(){vv()}function vv(){Gc=Hd=!1;var t=0;ja!==0&&SM()&&(t=ja);for(var n=q(),a=null,r=Us;r!==null;){var c=r.next,u=_v(r,n);u===0?(r.next=null,a===null?Us=c:a.next=c,c===null&&(Ns=a)):(a=r,(t!==0||(u&3)!==0)&&(Gc=!0)),r=c}nn!==0&&nn!==5||Yo(t),ja!==0&&(ja=0)}function _v(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-Dn(u),T=1<<_,I=c[_];I===-1?((T&a)===0||(T&r)!==0)&&(c[_]=Xu(T,n)):I<=n&&(t.expiredLanes|=T),u&=~T}if(n=Ze,a=Re,a=mr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&jt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&jt(r),tt(a)){case 2:case 8:a=Wt;break;case 32:a=bt;break;case 268435456:a=$t;break;default:a=bt}return r=xv.bind(null,t),a=ne(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&jt(r),t.callbackPriority=2,t.callbackNode=null,2}function xv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=Re;return r=mr(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(av(t,r,n),_v(t,q()),t.callbackNode!=null&&t.callbackNode===a?xv.bind(null,t):null)}function yv(t,n){if(Hc())return null;av(t,n,!0)}function uM(){EM(function(){(Be&6)!==0?ne(Pt,cM):vv()})}function Vd(){if(ja===0){var t=br;t===0&&(t=hr,hr<<=1,(hr&261888)===0&&(hr=256)),ja=t}return ja}function Sv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function fM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=Sv((c[Qt]||null).action),_=r.submitter;_&&(n=(n=_[Qt]||null)?Sv(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var T=new Gl("action","action",null,r,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var I=new FormData(c,_);Kf(a,{pending:!0,data:I,method:c.method,action:u},null,I)}}else typeof u=="function"&&(T.preventDefault(),I=new FormData(c,_),Kf(a,{pending:!0,data:I,method:c.method,action:u},u,I))},currentTarget:c}]})}}for(var kd=0;kd<pf.length;kd++){var Xd=pf[kd],dM=Xd.toLowerCase(),hM=Xd[0].toUpperCase()+Xd.slice(1);yi(dM,"on"+hM)}yi(Ym,"onAnimationEnd"),yi(Wm,"onAnimationIteration"),yi(Zm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(MS,"onTransitionRun"),yi(ES,"onTransitionStart"),yi(TS,"onTransitionCancel"),yi(Km,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function Mv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],I=T.instance,Q=T.currentTarget;if(T=T.listener,I!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=Q;try{u(c)}catch(ot){Xl(ot)}c.currentTarget=null,u=I}else for(_=0;_<r.length;_++){if(T=r[_],I=T.instance,Q=T.currentTarget,T=T.listener,I!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=Q;try{u(c)}catch(ot){Xl(ot)}c.currentTarget=null,u=I}}}}function be(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(Ev(n,t,2,!1),a.add(r))}function jd(t,n,a){var r=0;n&&(r|=4),Ev(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function qd(t){if(!t[Vc]){t[Vc]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(pM.has(a)||jd(a,!1,t),jd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,jd("selectionchange",!1,n))}}function Ev(t,n,a,r){switch(d_(n)){case 2:var c=s1;break;case 8:c=o1;break;default:c=dh}a=c.bind(null,n,a,t),c=void 0,!$u||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Yd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===c)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;T!==null;){if(_=Pe(T),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=u=_;continue t}T=T.parentNode}}r=r.return}Em(function(){var Q=u,ot=Qu(a),xt=[];t:{var Z=Qm.get(t);if(Z!==void 0){var st=Gl,Bt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":st=Jy;break;case"focusin":Bt="focus",st=af;break;case"focusout":Bt="blur",st=af;break;case"beforeblur":case"afterblur":st=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=Hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=iS;break;case Ym:case Wm:case Zm:st=ky;break;case Km:st=rS;break;case"scroll":case"scrollend":st=Iy;break;case"wheel":st=oS;break;case"copy":case"cut":case"paste":st=jy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Cm;break;case"submit":st=eS;break;case"toggle":case"beforetoggle":st=cS}var Jt=(n&4)!==0,ge=!Jt&&(t==="scroll"||t==="scrollend"),K=Jt?Z!==null?Z+"Capture":null:Z;Jt=[];for(var X=Q,nt;X!==null;){var _t=X;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||K===null||(_t=go(X,K),_t!=null&&Jt.push(Zo(X,_t,nt))),ge)break;X=X.return}0<Jt.length&&(Z=new st(Z,Bt,null,a,ot),xt.push({event:Z,listeners:Jt}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",st&&a!==Ku&&(Bt=a.relatedTarget||a.fromElement)&&(Pe(Bt)||Bt[le]))break t;(Z||st)&&(Bt=ot.window===ot?ot:(st=ot.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=Q,st=st?Pe(st):null,st!==null&&(ge=f(st),Jt=st.tag,st!==ge||Jt!==5&&Jt!==27&&Jt!==6)&&(st=null)):(Z=null,st=Q),Z!==st&&(Jt=Am,_t="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=Cm,_t="onPointerLeave",K="onPointerEnter",X="pointer"),ge=Z==null?Bt:mn(Z),nt=st==null?Bt:mn(st),Bt=new Jt(_t,X+"leave",Z,a,ot),Bt.target=ge,Bt.relatedTarget=nt,_t=null,Pe(ot)===Q&&(Jt=new Jt(K,X+"enter",st,a,ot),Jt.target=nt,Jt.relatedTarget=ge,_t=Jt),ge=_t,Jt=Z&&st?F(Z,st,mM):null,Z!==null&&Tv(xt,Bt,Z,Jt,!1),st!==null&&ge!==null&&Tv(xt,ge,st,Jt,!0)))}t:{if(Z=Q?mn(Q):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var Yt=Pm;else if(Om(Z))if(Bm)Yt=xS;else{Yt=vS;var Ce=gS}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Zu(Q.elementType)&&(Yt=Pm):Yt=_S;if(Yt&&(Yt=Yt(t,Q))){zm(xt,Yt,a,ot);break t}Ce&&Ce(t,Z,Q)}switch(Ce=Q?mn(Q):window,t){case"focusin":(Om(Ce)||Ce.contentEditable==="true")&&(ss=Ce,ff=Q,To=null);break;case"focusout":To=ff=ss=null;break;case"mousedown":df=!0;break;case"contextmenu":case"mouseup":case"dragend":df=!1,jm(xt,a,ot);break;case"selectionchange":if(SS)break;case"keydown":case"keyup":jm(xt,a,ot)}var ae;if(sf)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else rs?Nm(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(wm&&a.locale!=="ko"&&(rs||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&rs&&(ae=Tm()):(Aa=ot,tf="value"in Aa?Aa.value:Aa.textContent,rs=!0)),Ce=kc(Q,ue),0<Ce.length&&(ue=new Rm(ue,t,null,a,ot),xt.push({event:ue,listeners:Ce}),ae?ue.data=ae:(ae=Lm(a),ae!==null&&(ue.data=ae)))),(ae=fS?dS(t,a):hS(t,a))&&(ue=kc(Q,"onBeforeInput"),0<ue.length&&(Ce=new Rm("onBeforeInput","beforeinput",null,a,ot),xt.push({event:Ce,listeners:ue}),Ce.data=ae)),fM(xt,t,Q,a,ot)}Mv(xt,n)})}function Zo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=go(t,a),c!=null&&r.unshift(Zo(t,c,u)),c=go(t,n),c!=null&&r.push(Zo(t,c,u))),t.tag===3)return r;t=t.return}return[]}function mM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Tv(t,n,a,r,c){for(var u=n._reactName,_=[];a!==null&&a!==r;){var T=a,I=T.alternate,Q=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||Q===null||(I=Q,c?(Q=go(a,u),Q!=null&&_.unshift(Zo(a,Q,I))):c||(Q=go(a,u),Q!=null&&_.push(Zo(a,Q,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var gM=/\r\n?/g,vM=/\u0000|\uFFFD/g;function bv(t){return(typeof t=="string"?t:""+t).replace(gM,`
`).replace(vM,"")}function Av(t,n){return n=bv(n),bv(t)===n}function ke(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ns(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ns(t,""+r);else return;break;case"className":Pl(t,"class",r);break;case"tabIndex":Pl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,r);break;case"style":Sm(t,r,u);return;case"data":if(n!=="object"){Pl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),zl(t,"popover",r);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":zl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Py.get(a)||a,zl(t,a,r);else return}Le=!0}function Wd(t,n,a,r,c,u){switch(a){case"style":Sm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ns(t,r);else if(typeof r=="number"||typeof r=="bigint")ns(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):zl(t,a,r)}return}Le=!0}function Cn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var _=a[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,_,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var T=u=_=c=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":c=ot;break;case"type":_=ot;break;case"checked":I=ot;break;case"defaultChecked":Q=ot;break;case"value":u=ot;break;case"defaultValue":T=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ke(t,n,r,ot,a,null)}}vm(t,u,T,I,Q,_,c,!1);return;case"select":be("invalid",t),r=_=u=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":u=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:ke(t,n,c,T,a,null)}n=u,a=_,t.multiple=!!r,n!=null?es(t,!!r,n,!1):a!=null&&es(t,!!r,a,!0);return;case"textarea":be("invalid",t),u=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":c=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:ke(t,n,_,T,a,null)}xm(t,r,c,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,I,r,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)be(Wo[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Q,r,a,null)}return;default:if(Zu(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&Wd(t,n,ot,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&ke(t,n,T,r,a,null))}var _M={};function xM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,_=null,T=null,I=null,Q=null,ot=null;for(st in a){var xt=a[st];if(a.hasOwnProperty(st)&&xt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=xt;default:r.hasOwnProperty(st)||ke(t,n,st,null,r,xt)}}for(var Z in r){var st=r[Z];if(xt=a[Z],r.hasOwnProperty(Z)&&(st!=null||xt!=null))switch(Z){case"type":st!==xt&&(Le=!0),u=st;break;case"name":st!==xt&&(Le=!0),c=st;break;case"checked":st!==xt&&(Le=!0),Q=st;break;case"defaultChecked":st!==xt&&(Le=!0),ot=st;break;case"value":st!==xt&&(Le=!0),_=st;break;case"defaultValue":st!==xt&&(Le=!0),T=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==xt&&ke(t,n,Z,st,r,xt)}}Yu(t,_,T,I,Q,ot,u,c);return;case"select":st=_=T=Z=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":st=I;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,I)}for(c in r)if(u=r[c],I=a[c],r.hasOwnProperty(c)&&(u!=null||I!=null))switch(c){case"value":u!==I&&(Le=!0),Z=u;break;case"defaultValue":u!==I&&(Le=!0),T=u;break;case"multiple":u!==I&&(Le=!0),_=u;default:u!==I&&ke(t,n,c,u,r,I)}n=T,a=_,r=st,Z!=null?es(t,!!a,Z,!1):!!r!=!!a&&(n!=null?es(t,!!a,n,!0):es(t,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:ke(t,n,T,null,r,c)}for(_ in r)if(c=r[_],u=a[_],r.hasOwnProperty(_)&&(c!=null||u!=null))switch(_){case"value":c!==u&&(Le=!0),Z=c;break;case"defaultValue":c!==u&&(Le=!0),st=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&ke(t,n,_,c,r,u)}_m(t,Z,st);return;case"option":for(var Bt in a)Z=a[Bt],a.hasOwnProperty(Bt)&&Z!=null&&!r.hasOwnProperty(Bt)&&(Bt==="selected"?t.selected=!1:ke(t,n,Bt,null,r,Z));for(I in r)Z=r[I],st=a[I],r.hasOwnProperty(I)&&Z!==st&&(Z!=null||st!=null)&&(I==="selected"?(Z!==st&&(Le=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):ke(t,n,I,Z,r,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)Z=a[Jt],a.hasOwnProperty(Jt)&&Z!=null&&!r.hasOwnProperty(Jt)&&ke(t,n,Jt,null,r,Z);for(Q in r)if(Z=r[Q],st=a[Q],r.hasOwnProperty(Q)&&Z!==st&&(Z!=null||st!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:ke(t,n,Q,Z,r,st)}return;default:if(Zu(n)){for(var ge in a)Z=a[ge],a.hasOwnProperty(ge)&&Z!==void 0&&!r.hasOwnProperty(ge)&&Wd(t,n,ge,void 0,r,Z);for(ot in r)Z=r[ot],st=a[ot],!r.hasOwnProperty(ot)||Z===st||Z===void 0&&st===void 0||Wd(t,n,ot,Z,r,st);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&ke(t,n,K,null,r,Z);for(xt in r)Z=r[xt],st=a[xt],!r.hasOwnProperty(xt)||Z===st||Z==null&&st==null||ke(t,n,xt,Z,r,st)}function Rv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,_=c.initiatorType,T=c.duration;if(u&&T&&Rv(_)){for(_=0,T=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>T)break;var ot=I.transferSize,xt=I.initiatorType;ot&&Rv(xt)&&(I=I.responseEnd,_+=ot*(I<T?1:(T-Q)/(I-Q)))}if(--r,n+=8*(u+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Zd=null,Kd=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function Cv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Dv(t,n,a,r){return a=Ko(a).createElement(t),a[zt]=r,a[Qt]=n,Cn(a,t,n),Ne(a),a}function Qd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jd=null;function SM(){var t=window.event;return t&&t.type==="popstate"?t===Jd?!1:(Jd=t,!0):(Jd=null,!1)}var $d=typeof setTimeout=="function"?setTimeout:void 0,MM=typeof clearTimeout=="function"?clearTimeout:void 0,Uv=typeof Promise=="function"?Promise:void 0,Nv=typeof requestAnimationFrame=="function"?requestAnimationFrame:$d,EM=typeof queueMicrotask=="function"?queueMicrotask:typeof Uv<"u"?function(t){return Uv.resolve(null).then(t).catch(TM)}:$d;function TM(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function Lv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Fs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")oh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,oh(a);for(var u=a.firstChild;u;){var _=u.nextSibling,T=u.nodeName;u[ze]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=_}}else a==="body"&&oh(t.ownerDocument.body);a=c}while(a);Fs(n)}function Ov(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function zv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Pv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function bM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function th(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return bM(n,a,t)}function AM(t){return t.documentElement.clientHeight}function RM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function CM(t,n,a,r,c,u,_,T,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var Z=Q.defaultView,st=Z.navigation&&Z.navigation.transition,Bt=Q.fonts.status;r();var Jt=[];if(Bt==="loaded"&&(AM(Q),Q.fonts.status==="loading"&&Jt.push(Q.fonts.ready)),Bt=Jt.length,t!==null)for(var ge=t.suspenseyImages,K=0,X=0;X<ge.length;X++){var nt=ge[X];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Z.innerHeight&&_t.left<Z.innerWidth){if(K+=i_(nt),K>qc){Jt.length=Bt;break}nt=new Promise(RM.bind(nt)),Jt.push(nt)}}}if(0<Jt.length)return Z=Promise.race([Promise.all(Jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(c,c),(st?Promise.allSettled([st.finished,Z]):Z).then(u,u);if(c(),st)return st.finished.then(u,u);u()},types:a});Q.__reactViewTransition=ot;var xt=[];return ot.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var Bt=Z[st],Jt=Bt.effect,ge=Jt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){xt.push(Bt),Bt=Jt.getKeyframes();for(var K=ge=void 0,X=!0,nt=0;nt<Bt.length;nt++){var _t=Bt[nt],Yt=_t.width;if(ge===void 0)ge=Yt;else if(ge!==Yt){X=!1;break}if(Yt=_t.height,K===void 0)K=Yt;else if(K!==Yt){X=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}X&&ge!==void 0&&K!==void 0&&(Jt.setKeyframes(Bt),X=getComputedStyle(Jt.target,Jt.pseudoElement),X.width!==ge||X.height!==K)&&(X=Bt[0],X.width=ge,X.height=K,X=Bt[Bt.length-1],X.width=ge,X.height=K,Jt.setKeyframes(Bt))}}_()},function(Z){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&I(Z)}finally{r(),c(),_()}}),ot.finished.finally(function(){for(var Z=0;Z<xt.length;Z++)xt[Z].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),T()}),ot}catch{return r(),c(),_(),null}}function Pr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Pr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:B({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Pr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bv(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Fv(u,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(I){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ls(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),p(this._fragmentFiber.child,!1,wM,t,T,r)}this._eventListeners=u}};function wM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Fv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Ls(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,DM,t,a,c),r.splice(n,1),u!==null&&u()}};function DM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ls(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Iv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Fv(t,n,a,r){if(t.length===0)return-1;r=Iv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Iv(u.optionsOrUseCapture)===r)return c}return-1}ii.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Hv,t,void 0,void 0)};function Hv(t,n){return t.tag===6?!1:(t=M(t),VM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,eh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Hv(n[a],t);a--);};function eh(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Ko(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,UM,t,void 0,void 0))};function UM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,NM,t,void 0,void 0)};function NM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,LM,t,void 0,void 0);for(var a=n=0;a<bi.length;a++){var r=bi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function LM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var bi=[],nh=!1;function OM(t,n,a){bi.push({fragmentInstance:t,observer:n,instance:a}),nh||(nh=!0,kM(function(){nh=!1;var r=bi;bi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,zM,t,void 0,void 0),t};function zM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,eh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||I||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||PM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function PM(t,n,a,r,c){var u=Pe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=F(a,u,P),n===null?n=!1:(p(n,!0,w,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=F(r,u,P),n===null?n=!1:(p(n,!0,A,u,r),u=x,N=x=null,n=u!==null)),n):!1}function Gv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,eh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Gv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Gv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function BM(t,n){return t=M(t),Vv(t,n),!1}function Vv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function kv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var _=0,T=0;T<bi.length;T++){var I=bi[T];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(bi[_++]=I)}bi.length=_,u.observe(t)}),Vv(t,n))}function IM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?OM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ih(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ih(a),se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function FM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function HM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function Xv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function ah(t){return t.data==="$?"||t.data==="$~"}function rh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function GM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sh=null;function jv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function qv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function VM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function kM(t){Nv(function(){Nv(function(n){return t(n)})})}function Yv(t,n,a){switch(n=Ko(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Wv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(t,n,r,null,_M,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),se(t)}function oh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);se(t)}var vi=new Map,Zv=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ha=It.d;It.d={f:XM,r:jM,D:qM,C:YM,L:WM,m:ZM,X:QM,S:KM,M:JM};function XM(){var t=ha.f(),n=Bc();return t||n}function jM(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?Qg(n):ha.r(t)}var Os=typeof document>"u"?null:document;function Kv(t,n,a){var r=Os;if(r&&typeof n=="string"&&n){var c=ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Zv.has(c)||(Zv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function qM(t){ha.D(t),Kv("dns-prefetch",t,null)}function YM(t,n){ha.C(t,n),Kv("preconnect",t,n)}function WM(t,n,a){ha.L(t,n,a);var r=Os;if(r&&t&&n){var c='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+ci(a.imageSizes)+'"]')):c+='[href="'+ci(t)+'"]';var u=c;switch(n){case"style":u=zs(t);break;case"script":u=Ps(t)}if(!(vi.has(u)||(t=B({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),vi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Jo(u))||n==="script"&&r.querySelector($o(u))))){var _=r.createElement("link");Cn(_,"link",t),n==="style"&&(_[Ue]=!0,_.onload=_.onerror=function(){ba(_)}),Ne(_),r.head.appendChild(_)}}}function ZM(t,n){ha.m(t,n);var a=Os;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ps(t)}if(!vi.has(u)&&(t=B({rel:"modulepreload",href:t},n),vi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($o(u)))return}r=a.createElement("link"),Cn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function KM(t,n,a){ha.S(t,n,a);var r=Os;if(r&&t){var c=Zn(r).hoistableStyles,u=zs(t);n=n||"default";var _=c.get(u);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(Jo(u)))T.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":n},a),(a=vi.get(u))&&lh(t,a);var I=_=r.createElement("link");Ne(I),Cn(I,"link",t),I._p=new Promise(function(Q,ot){I.onload=Q,I.onerror=ot}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Xc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},c.set(u,_)}}}function QM(t,n){ha.X(t,n);var a=Os;if(a&&t){var r=Zn(a).hoistableScripts,c=Ps(t),u=r.get(c);u||(u=a.querySelector($o(c)),u||(t=B({src:t,async:!0},n),(n=vi.get(c))&&ch(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function JM(t,n){ha.M(t,n);var a=Os;if(a&&t){var r=Zn(a).hoistableScripts,c=Ps(t),u=r.get(c);u||(u=a.querySelector($o(c)),u||(t=B({src:t,async:!0,type:"module"},n),(n=vi.get(c))&&ch(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Qv(t,n,a,r){var c=(c=oe.current)?Qo(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zs(a.href),n=Zn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zs(a.href);var u=Zn(c).hoistableStyles,_=u.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=c.querySelector(Jo(t)))?u._p||(_.instance=u,_.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vi.set(t,u)),$M(c,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ps(a),n=Zn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function zs(t){return'href="'+ci(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function Jv(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function $M(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ba.bind(null,n),Cn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ps(t){return'[src="'+ci(t)+'"]'}function $o(t){return"script[async]"+t}function $v(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var c=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",c),Xc(r,a.precedence,t),n.instance=r;case"stylesheet":c=zs(a.href);var u=t.querySelector(Jo(c));if(u)return n.state.loading|=4,n.instance=u,Ne(u),u;r=Jv(a),(c=vi.get(c))&&lh(r,c),u=(t.ownerDocument||t).createElement("link"),Ne(u);var _=u;return _._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),Cn(u,"link",r),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Ps(a.src),(c=t.querySelector($o(u)))?(n.instance=c,Ne(c),c):(r=a,(c=vi.get(u))&&(r=B({},a),ch(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ne(c),Cn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xc(r,a.precedence,t));return n.instance}function Xc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)u=T;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var jc=null;function t_(t,n,a){if(jc===null){var r=new Map,c=jc=new Map;c.set(a,r)}else c=jc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[ze]||u[zt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(u):r.set(_,[u])}}return r}function uh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function t1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function e_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function n_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function i_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function a_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=i_(n),t.suspenseyImages.push(n)),t=i1.bind(t),n.decode().then(t,t))}function e1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=zs(r.href),u=n.querySelector(Jo(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ne(u);return}u=n.ownerDocument||n,r=Jv(r),(c=vi.get(c))&&lh(r,c),u=u.createElement("link"),Ne(u);var _=u;_._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),Cn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function n1(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*yM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function r_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,r_(this)}function i1(){this.imgCount--,r_(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(a1,t),Yc=null,tl.call(t))}function a1(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var r=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var _=c[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),u=a.get(_)||r,u===r&&a.set(null,c),a.set(_,c),this.count++,r=tl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Bs={$$typeof:it,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function r1(t,n,a,r,c,u,_,T,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mo(0),this.hiddenUpdates=mo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function s_(t,n,a,r,c,u,_,T,I,Q,ot,xt){return t=new r1(t,n,a,_,I,Q,ot,xt,T),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},wf(u),t}function o_(t){return t?(t=cs,t):cs}function l_(t,n,a,r,c,u){c=o_(c),r.context===null?r.context=c:r.pendingContext=c,r=Oa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=za(t,r,n),a!==null&&(qn(a,t,n),Uo(a,t,n))}function c_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fh(t,n){c_(t,n),(t=t.alternate)&&c_(t,n)}function u_(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&qn(n,t,67108864),fh(t,67108864)}}function f_(t){if(t.tag===13||t.tag===31){var n=ni();n=ht(n);var a=xr(t,n);a!==null&&qn(a,t,n),fh(t,n)}}var Is=!0;function s1(t,n,a,r){var c=yt.T;yt.T=null;var u=It.p;try{It.p=2,dh(t,n,a,r)}finally{It.p=u,yt.T=c}}function o1(t,n,a,r){var c=yt.T;yt.T=null;var u=It.p;try{It.p=8,dh(t,n,a,r)}finally{It.p=u,yt.T=c}}function dh(t,n,a,r){if(Is){var c=hh(r);if(c===null)Yd(t,n,r,Zc,a),h_(t,r);else if(c1(c,t,n,a,r))r.stopPropagation();else if(h_(t,r),n&4&&-1<l1.indexOf(t)){for(;c!==null;){var u=ye(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=li(u.pendingLanes);if(_!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var I=1<<31-Dn(_);T.entanglements[1]|=I,_&=~I}qi(u),(Be&6)===0&&(Oc=q()+500,Yo(0))}}break;case 31:case 13:T=xr(u,2),T!==null&&qn(T,u,2),Bc(),fh(u,2)}if(u=hh(r),u===null&&Yd(t,n,r,Zc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else Yd(t,n,r,null,a)}}function hh(t){return t=Qu(t),ph(t)}var Zc=null;function ph(t){if(Zc=null,t=Pe(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function d_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Pt:return 2;case Wt:return 8;case bt:case St:return 32;case $t:return 268435456;default:return 32}default:return 32}}var mh=!1,Ya=null,Wa=null,Za=null,el=new Map,nl=new Map,Ka=[],l1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function h_(t,n){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ye(n),n!==null&&u_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function c1(t,n,a,r,c){switch(n){case"focusin":return Ya=il(Ya,t,n,a,r,c),!0;case"dragenter":return Wa=il(Wa,t,n,a,r,c),!0;case"mouseover":return Za=il(Za,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return el.set(u,il(el.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,nl.set(u,il(nl.get(u)||null,t,n,a,r,c)),!0}return!1}function p_(t){var n=Pe(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Vt(t.priority,function(){f_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Vt(t.priority,function(){f_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=hh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Ku=r,a.target.dispatchEvent(r),Ku=null}else return n=ye(a),n!==null&&u_(n),t.blockedOn=a,!1;n.shift()}return!0}function m_(t,n,a){Kc(t)&&a.delete(n)}function u1(){mh=!1,Ya!==null&&Kc(Ya)&&(Ya=null),Wa!==null&&Kc(Wa)&&(Wa=null),Za!==null&&Kc(Za)&&(Za=null),el.forEach(m_),nl.forEach(m_)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,mh||(mh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,u1)))}var Jc=null;function g_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(ph(r||a)===null)continue;break}var u=ye(a);u!==null&&(t.splice(n,3),n-=3,Kf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Fs(t){function n(I){return Qc(I,t)}Ya!==null&&Qc(Ya,t),Wa!==null&&Qc(Wa,t),Za!==null&&Qc(Za,t),el.forEach(n),nl.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)p_(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],_=c[Qt]||null;if(typeof u=="function")_||g_(a);else if(_){var T=null;if(u&&u.hasAttribute("formAction")){if(c=u,_=u[Qt]||null)T=_.formAction;else if(ph(c)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),g_(a)}}}function v_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function gh(t){this._internalRoot=t}$c.prototype.render=gh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ni();l_(a,r,t,n,null,null)},$c.prototype.unmount=gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;l_(t.current,2,null,t,null,null),Bc(),n[le]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=Rt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&p_(t)}};var __=e.version;if(__!=="19.3.1")throw Error(s(527,__,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var f1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Ae=tu.inject(f1),en=tu}catch{}}return rl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=o0,u=l0,_=c0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=s_(t,1,!1,null,null,a,r,null,c,u,_,v_),t[le]=n.current,qd(t),new gh(n)},rl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=o0,_=l0,T=c0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=s_(t,1,!0,n,a??null,r,c,I,u,_,T,v_),n.context=o_(null),a=n.current,r=ni(),r=ht(r),c=Oa(r),c.callback=null,za(a,c,r),a=r,n.current.lanes=a,gr(n,a),qi(n),t[le]=n.current,qd(t),new $c(n)},rl.version="19.3.1",rl}var w_;function T1(){if(w_)return xh.exports;w_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xh.exports=E1(),xh.exports}var b1=T1();const A1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),R1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),D_=o=>{const e=R1(o);return e.charAt(0).toUpperCase()+e.slice(1)},Px=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),C1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var w1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const D1=te.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},g)=>te.createElement("svg",{ref:g,...w1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Px("lucide",l),...!f&&!C1(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,v])=>te.createElement(m,v)),...Array.isArray(f)?f:[f]]));const _e=(o,e)=>{const i=te.forwardRef(({className:s,...l},f)=>te.createElement(D1,{ref:f,iconNode:e,className:Px(`lucide-${A1(D_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=D_(o),i};const U1=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],N1=_e("arrow-down",U1);const L1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Bx=_e("arrow-right",L1);const O1=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],z1=_e("arrow-up",O1);const P1=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],B1=_e("bike",P1);const I1=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],F1=_e("bus",I1);const H1=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],G1=_e("calendar-days",H1);const V1=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],k1=_e("car-front",V1);const X1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],pl=_e("check",X1);const j1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],wu=_e("chevron-down",j1);const q1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Y1=_e("chevron-right",q1);const W1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Z1=_e("circle-question-mark",W1);const K1=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],Q1=_e("clipboard-paste",K1);const J1=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],$1=_e("clock-3",J1);const tE=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],eE=_e("copy",tE);const nE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Ix=_e("download",nE);const iE=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],aE=_e("ellipsis",iE);const rE=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],sE=_e("file-text",rE);const oE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],lE=_e("footprints",oE);const cE=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],uE=_e("gauge",cE);const fE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],dE=_e("grip-vertical",fE);const hE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],pE=_e("list",hE);const mE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],U_=_e("loader-circle",mE);const gE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Du=_e("map-pin",gE);const vE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],_E=_e("maximize",vE);const xE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],yE=_e("minimize",xE);const SE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],ME=_e("pause",SE);const EE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],TE=_e("plane",EE);const bE=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],AE=_e("play",bE);const RE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Fx=_e("plus",RE);const CE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],wE=_e("rectangle-horizontal",CE);const DE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],UE=_e("rectangle-vertical",DE);const NE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Hx=_e("rotate-ccw",NE);const LE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],N_=_e("search",LE);const OE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],zE=_e("shield-check",OE);const PE=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],BE=_e("ship",PE);const IE=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],FE=_e("sliders-horizontal",IE);const HE=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],GE=_e("sparkles",HE);const VE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],kE=_e("square",VE);const XE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],jE=_e("train-front",XE);const qE=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],YE=_e("trash-2",qE);const WE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Gx=_e("x",WE),Uu=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],Bu=[.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,5],ZE=[5,10,15,20,25,30,35,40,45,50,55,60];function L_(o){return Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0")}const vl=120,Iu=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],KE=new Intl.DisplayNames(["en"],{type:"region"}),$p=o=>o?KE.of(o)||o:"Custom location",Vx=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",Eh=o=>o[5]||o[0];function Fu(o,e){const i=Math.PI/180,s=Math.sin((e[2]-o[2])*i/2)**2+Math.cos(o[2]*i)*Math.cos(e[2]*i)*Math.sin((e[3]-o[3])*i/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const kx=o=>o.slice(1).reduce((e,i,s)=>e+Fu(o[s].place,i.place),0);function Xx(o,{seconds:e,summary:i}){const s=e-(i?.5:0),l=o.slice(1).map((p,y)=>{const S=Fu(o[y].place,p.place),b=Bu.includes(p.speed??1)?p.speed??1:1;return(1+.48*Math.min(1,Math.sqrt(S/8800)))/b}),f=Math.max(l.length,Math.round(30*(s-Math.min(1.25,s*.13))));if(f===l.length)return{end:s,duration:f/30,frames:l.map(()=>1)};let d=f,h=l.reduce((p,y)=>p+y,0);for(const p of[...l].sort((y,S)=>y-S)){if(p*d>=h)break;d--,h-=p}let g=0,m=0;const v=l.map(p=>{g+=Math.max(1,p*d/h);const y=Math.round(g),S=y-m;return m=y,S});return{end:s,duration:f/30,frames:v}}const ap=o=>Math.round(o).toLocaleString("en-US"),Nu=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let jx=[];const QE=[["16th St. Mission","US",37.765062,-122.419694,"CA"],["Oaks Card Club Emeryville","US",37.83195,-122.28046,"CA"],["Uber HQ Mission Bay","US",37.77004,-122.38879,"CA"],["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],JE={"16th street mission":"16th st mission","16th st/mission":"16th st mission","oaks card club":"oaks card club emeryville",nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function $E(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();jx=[...Iu.map(i=>i.place),...e,...QE].map(i=>({p:i,n:Nu(i[0]),detail:Nu(i[6]||"")}))}const ml=o=>!o[1]||o[7]==="gps",Lu=o=>[o[0],o[1]].filter(Boolean).join(", "),O_=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:15}),gl=o=>O_.format(o[2])+", "+O_.format(o[3]),tT=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/;function rp(o,e){const i=e.trim().replaceAll("−","-").match(tT);if(!i)throw Error("Enter latitude, longitude in decimal degrees, e.g. 37.76506, -122.41969.");const s=Number(i[1]),l=Number(i[2]);if(Math.abs(s)>90)throw Error("Latitude must be between −90 and 90. Enter latitude first.");if(Math.abs(l)>180)throw Error("Longitude must be between −180 and 180.");const f=o.trim()||"GPS pin";if(f.length>100||/[|@→\r\n]|->/.test(f)||f.endsWith("\\"))throw Error("Use a name of up to 100 characters without itinerary separators.");const d=f.match(/^(.+),\s*([a-z]{2})$/i);return d?[d[1].trim(),d[2].toUpperCase(),s,l,"","","","gps"]:[f,"",s,l]}function qx(o){const e=o.lastIndexOf("@");if(e>=0)return rp(o.slice(0,e),o.slice(e+1));if(/^[+−\d.-][\d.]*\s*,/.test(o.trim()))return rp("",o)}function Yx(o,e=!1){try{const h=qx(o);if(h)return[h]}catch{return[]}const[i,...s]=Nu(o).split(",").map(h=>h.trim());if(!i)return[];const l=i.toUpperCase(),f=[];for(const{p:h,n:g,detail:m}of jx){const v=g===i||g===JE[i],p=h[5],y=p===l,S=p?.startsWith(l);if(!y&&!v&&(e||!g.startsWith(i)&&!S&&!(i.length>2&&(m.includes(i)||g.includes(i))))||!s.every(R=>!R||h[1].toLowerCase()===R||h[4]?.toLowerCase()===R||Nu($p(h[1]))===R||{uk:"GB",usa:"US",uae:"AE"}[R]===h[1]))continue;let b=6;y?b=-1:v?b=p?2:g===i?0:1:S?b=3:g.startsWith(i)&&(b=p?5:4),f.push([b,h])}f.sort((h,g)=>h[0]-g[0]);const d=[];for(const[,h]of f)if(d.some(g=>h[5]?h[5]===g[5]:!g[5]&&g[0]===h[0]&&g[1]===h[1]&&Fu(g,h)<12)||d.push(h),d.length===9)break;return d}const sp=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,z_=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For stations, venues and other custom stops, use Name, CC @ latitude, longitude with decimal GPS coordinates I provide. The two-letter country code is optional. For example, | 16th St. Mission, US @ 37.765062, -122.419694 | Train. Ask me for missing coordinates if needed. Never guess coordinates.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${Bu.map(o=>o+"x").join(", ")}.

Example output:
${sp}

My travel notes:
[Paste your notes here]`,eu=o=>o.map(({place:e,date:i,mode:s,speed:l},f)=>[i,e[5]||(ml(e)?Lu(e)+" @ "+gl(e):[e[0],e[4],e[1]].filter(Boolean).join(", ")),f?s:"Start",...f&&l&&l!==1?[l+"x"]:[]].join(" | ")).join(`
`);function eT(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/&(?:#x0*(?:20|a0)|#0*(?:32|160)|nbsp);/gi," ").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(s=>s.trim()).filter(Boolean);if(e.length<2||e.length>vl)throw Error("Enter 2–"+vl+" stops, one per line or separated by arrows.");const i=new Map;return e.map((s,l)=>{const f=s.split("|").map(R=>R.trim()),[d,h,g]=f.length===1?["",s,"Flight"]:f,m=R=>{throw Error("Stop "+(l+1)+" — "+R)};[1,3,4].includes(f.length)||m("Use date | place | mode with an optional speed.");const v=(f[3]||"1").replace(/\s*[x×]$/i,""),p=Bu.find(R=>R===Number(v));(!p||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(v))&&m("Choose a supported speed from 0.25x to 5x."),!l&&p!==1&&m("Set speed on the destination, after the start."),d&&(!/^\d{4}-\d{2}-\d{2}$/.test(d)||isNaN(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)&&m("Use YYYY-MM-DD or leave the date blank.");const y=Uu.find(R=>R.toLowerCase()===g?.toLowerCase());!y&&!(l===0&&g?.toLowerCase()==="start")&&m("Use "+Uu.join(", ")+".");let S;try{S=qx(h)}catch(R){m(R.message)}S&&h.includes("@")&&i.set(Lu(S).toLowerCase(),S);const b=S??Yx(h,!0)[0]??i.get(h.toLowerCase());return b?{place:b,date:d,mode:y||"Flight",speed:p??1}:m(`Cannot find “${h}”. Try a city, airport code or “${h} @ latitude, longitude”.`)})}const tm="180",nT=0,P_=1,iT=2,Wx=1,aT=2,xa=3,ur=0,Wn=1,Wi=2,lr=0,io=1,B_=2,I_=3,F_=4,rT=5,qr=100,sT=101,oT=102,lT=103,cT=104,uT=200,fT=201,dT=202,hT=203,op=204,lp=205,pT=206,mT=207,gT=208,vT=209,_T=210,xT=211,yT=212,ST=213,MT=214,cp=0,up=1,fp=2,ro=3,dp=4,hp=5,pp=6,mp=7,Zx=0,ET=1,TT=2,cr=0,bT=1,AT=2,RT=3,CT=4,wT=5,DT=6,UT=7,Kx=300,so=301,oo=302,gp=303,vp=304,Hu=306,_l=1e3,Wr=1001,_p=1002,si=1003,NT=1004,nu=1005,Ni=1006,Th=1007,Zr=1008,Ma=1009,Qx=1010,Jx=1011,xl=1012,em=1013,Qr=1014,ya=1015,Rl=1016,nm=1017,im=1018,yl=1020,$x=35902,ty=35899,ey=1021,ny=1022,Li=1023,Sl=1026,Ml=1027,am=1028,rm=1029,iy=1030,sm=1031,om=1033,Tu=33776,bu=33777,Au=33778,Ru=33779,xp=35840,yp=35841,Sp=35842,Mp=35843,Ep=36196,Tp=37492,bp=37496,Ap=37808,Rp=37809,Cp=37810,wp=37811,Dp=37812,Up=37813,Np=37814,Lp=37815,Op=37816,zp=37817,Pp=37818,Bp=37819,Ip=37820,Fp=37821,Hp=36492,Gp=36494,Vp=36495,kp=36283,Xp=36284,jp=36285,qp=36286,LT=3200,OT=3201,zT=0,PT=1,rr="",xi="srgb",lo="srgb-linear",Ou="linear",qe="srgb",Hs=7680,H_=519,BT=512,IT=513,FT=514,ay=515,HT=516,GT=517,VT=518,kT=519,G_=35044,V_="300 es",Zi=2e3,zu=2001;class uo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=Math.PI/180,Yp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function we(o,e,i){return Math.max(e,Math.min(i,o))}function XT(o,e){return(o%e+e)%e}function Ah(o,e,i){return(1-i)*o+i*e}function sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,i=0){He.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(we(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let g=s[l+0],m=s[l+1],v=s[l+2],p=s[l+3];const y=f[d+0],S=f[d+1],b=f[d+2],R=f[d+3];if(h===0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=y,e[i+1]=S,e[i+2]=b,e[i+3]=R;return}if(p!==R||g!==y||m!==S||v!==b){let M=1-h;const x=g*y+m*S+v*b+p*R,N=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const P=Math.sqrt(w),F=Math.atan2(P,x*N);M=Math.sin(M*F)/P,h=Math.sin(h*F)/P}const A=h*N;if(g=g*M+y*A,m=m*M+S*A,v=v*M+b*A,p=p*M+R*A,M===1-h){const P=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=P,m*=P,v*=P,p*=P}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],g=s[l+1],m=s[l+2],v=s[l+3],p=f[d],y=f[d+1],S=f[d+2],b=f[d+3];return e[i]=h*b+v*p+g*S-m*y,e[i+1]=g*b+v*y+m*p-h*S,e[i+2]=m*b+v*S+h*y-g*p,e[i+3]=v*b-h*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),v=h(l/2),p=h(f/2),y=g(s/2),S=g(l/2),b=g(f/2);switch(d){case"XYZ":this._x=y*v*p+m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p-y*S*b;break;case"YXZ":this._x=y*v*p+m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p+y*S*b;break;case"ZXY":this._x=y*v*p-m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p-y*S*b;break;case"ZYX":this._x=y*v*p-m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p+y*S*b;break;case"YZX":this._x=y*v*p+m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p-y*S*b;break;case"XZY":this._x=y*v*p-m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p+y*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],v=i[6],p=i[10],y=s+h+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(f-m)*S,this._z=(d-l)*S}else if(s>h&&s>p){const S=2*Math.sqrt(1+s-h-p);this._w=(v-g)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(f+m)/S}else if(h>p){const S=2*Math.sqrt(1+h-s-p);this._w=(f-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+p-s-h);this._w=(d-l)/S,this._x=(f+m)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,v=i._w;return this._x=s*v+d*h+l*m-f*g,this._y=l*v+d*g+f*h-s*m,this._z=f*v+d*m+s*g-l*h,this._w=d*v-s*h-l*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,h),p=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=l*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ct{constructor(e=0,i=0,s=0){ct.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(k_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(k_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*l-h*s),v=2*(h*i-f*l),p=2*(f*s-d*i);return this.x=i+g*m+d*p-h*v,this.y=s+g*v+h*m-f*p,this.z=l+g*p+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-s*g,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(we(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rh=new ct,k_=new wl;class ve{constructor(e,i,s,l,f,d,h,g,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m)}set(e,i,s,l,f,d,h,g,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],v=s[4],p=s[7],y=s[2],S=s[5],b=s[8],R=l[0],M=l[3],x=l[6],N=l[1],w=l[4],A=l[7],P=l[2],F=l[5],B=l[8];return f[0]=d*R+h*N+g*P,f[3]=d*M+h*w+g*F,f[6]=d*x+h*A+g*B,f[1]=m*R+v*N+p*P,f[4]=m*M+v*w+p*F,f[7]=m*x+v*A+p*B,f[2]=y*R+S*N+b*P,f[5]=y*M+S*w+b*F,f[8]=y*x+S*A+b*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8];return i*d*v-i*h*m-s*f*v+s*h*g+l*f*m-l*d*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=v*d-h*m,y=h*g-v*f,S=m*f-d*g,b=i*p+s*y+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=p*R,e[1]=(l*m-v*s)*R,e[2]=(h*s-l*d)*R,e[3]=y*R,e[4]=(v*i-l*g)*R,e[5]=(l*f-h*i)*R,e[6]=S*R,e[7]=(s*g-m*i)*R,e[8]=(d*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-l*m,l*g,-l*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Ch.makeScale(e,i)),this}rotate(e){return this.premultiply(Ch.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ch.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ch=new ve;function ry(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function El(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function jT(){const o=El("canvas");return o.style.display="block",o}const X_={};function Tl(o){o in X_||(X_[o]=!0,console.warn(o))}function qT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const j_=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q_=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YT(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=ao(l.r),l.g=ao(l.g),l.b=ao(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===rr?Ou:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Tl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Tl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[lo]:{primaries:e,whitePoint:s,transfer:Ou,toXYZ:j_,fromXYZ:q_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:j_,fromXYZ:q_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Oe=YT();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gs;class WT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Gs===void 0&&(Gs=El("canvas")),Gs.width=e.width,Gs.height=e.height;const l=Gs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Gs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=El("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZT=0;class lm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(wh(l[d].image)):f.push(wh(l[d]))}else f=wh(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function wh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?WT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KT=0;const Dh=new ct;class zn extends uo{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Wr,l=Wr,f=Ni,d=Zr,h=Li,g=Ma,m=zn.DEFAULT_ANISOTROPY,v=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=Cl(),this.name="",this.source=new lm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case _p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case _p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Kx;zn.DEFAULT_ANISOTROPY=1;class Ye{constructor(e=0,i=0,s=0,l=1){Ye.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const g=e.elements,m=g[0],v=g[4],p=g[8],y=g[1],S=g[5],b=g[9],R=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(p-R)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(p+R)<.1&&Math.abs(b+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const w=(m+1)/2,A=(S+1)/2,P=(x+1)/2,F=(v+y)/4,B=(p+R)/4,Y=(b+M)/4;return w>A&&w>P?w<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(w),l=F/s,f=B/s):A>P?A<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(A),s=F/l,f=Y/l):P<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(P),s=B/f,l=Y/f),this.set(s,l,f,i),this}let N=Math.sqrt((M-b)*(M-b)+(p-R)*(p-R)+(y-v)*(y-v));return Math.abs(N)<.001&&(N=1),this.x=(M-b)/N,this.y=(p-R)/N,this.z=(y-v)/N,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this.w=we(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this.w=we(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QT extends uo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Ye(0,0,e,i),this.scissorTest=!1,this.viewport=new Ye(0,0,e,i);const l={width:e,height:i,depth:s.depth},f=new zn(l);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new lm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jr extends QT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class sy extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JT extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl{constructor(e=new ct(1/0,1/0,1/0),i=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),iu.copy(s.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),au.subVectors(this.max,ol),Vs.subVectors(e.a,ol),ks.subVectors(e.b,ol),Xs.subVectors(e.c,ol),Ja.subVectors(ks,Vs),$a.subVectors(Xs,ks),Br.subVectors(Vs,Xs);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Br.z,Br.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Br.z,0,-Br.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Br.y,Br.x,0];return!Uh(i,Vs,ks,Xs,au)||(i=[1,0,0,0,1,0,0,0,1],!Uh(i,Vs,ks,Xs,au))?!1:(ru.crossVectors(Ja,$a),i=[ru.x,ru.y,ru.z],Uh(i,Vs,ks,Xs,au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Ai=new ct,iu=new Dl,Vs=new ct,ks=new ct,Xs=new ct,Ja=new ct,$a=new ct,Br=new ct,ol=new ct,au=new ct,ru=new ct,Ir=new ct;function Uh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=l.x*Math.abs(Ir.x)+l.y*Math.abs(Ir.y)+l.z*Math.abs(Ir.z),g=e.dot(Ir),m=i.dot(Ir),v=s.dot(Ir);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>h)return!1}return!0}const $T=new Dl,ll=new ct,Nh=new ct;class cm{constructor(e=new ct,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):$T.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);const i=ll.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ll,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(Nh)),this.expandByPoint(ll.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ma=new ct,Lh=new ct,su=new ct,tr=new ct,Oh=new ct,ou=new ct,zh=new ct;class tb{constructor(e=new ct,i=new ct(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Lh.copy(e).add(i).multiplyScalar(.5),su.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(Lh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(su),h=tr.dot(this.direction),g=-tr.dot(su),m=tr.lengthSq(),v=Math.abs(1-d*d);let p,y,S,b;if(v>0)if(p=d*g-h,y=d*h-g,b=f*v,p>=0)if(y>=-b)if(y<=b){const R=1/v;p*=R,y*=R,S=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y<=-b?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m):y<=b?(p=0,y=Math.min(Math.max(-f,-g),f),S=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Lh).addScaledVector(su,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),l=ma.dot(ma)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(h=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||h>l)||((h>s||s!==s)&&(s=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,s,l,f){Oh.subVectors(i,e),ou.subVectors(s,e),zh.crossVectors(Oh,ou);let d=this.direction.dot(zh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const g=h*this.direction.dot(ou.crossVectors(tr,ou));if(g<0)return null;const m=h*this.direction.dot(Oh.cross(tr));if(m<0||g+m>d)return null;const v=-h*tr.dot(zh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M)}set(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=m,x[6]=v,x[10]=p,x[14]=y,x[3]=S,x[7]=b,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/js.setFromMatrixColumn(e,0).length(),f=1/js.setFromMatrixColumn(e,1).length(),d=1/js.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(l),m=Math.sin(l),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=d*v,S=d*p,b=h*v,R=h*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=S+b*m,i[5]=y-R*m,i[9]=-h*g,i[2]=R-y*m,i[6]=b+S*m,i[10]=d*g}else if(e.order==="YXZ"){const y=g*v,S=g*p,b=m*v,R=m*p;i[0]=y+R*h,i[4]=b*h-S,i[8]=d*m,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=S*h-b,i[6]=R+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*v,S=g*p,b=m*v,R=m*p;i[0]=y-R*h,i[4]=-d*p,i[8]=b+S*h,i[1]=S+b*h,i[5]=d*v,i[9]=R-y*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*v,S=d*p,b=h*v,R=h*p;i[0]=g*v,i[4]=b*m-S,i[8]=y*m+R,i[1]=g*p,i[5]=R*m+y,i[9]=S*m-b,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,S=d*m,b=h*g,R=h*m;i[0]=g*v,i[4]=R-y*p,i[8]=b*p+S,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=S*p+b,i[10]=y-R*p}else if(e.order==="XZY"){const y=d*g,S=d*m,b=h*g,R=h*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=y*p+R,i[5]=d*v,i[9]=S*p-b,i[2]=b*p-S,i[6]=h*v,i[10]=R*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eb,e,nb)}lookAt(e,i,s){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),er.crossVectors(s,ai),er.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),er.crossVectors(s,ai)),er.normalize(),lu.crossVectors(ai,er),l[0]=er.x,l[4]=lu.x,l[8]=ai.x,l[1]=er.y,l[5]=lu.y,l[9]=ai.y,l[2]=er.z,l[6]=lu.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],v=s[1],p=s[5],y=s[9],S=s[13],b=s[2],R=s[6],M=s[10],x=s[14],N=s[3],w=s[7],A=s[11],P=s[15],F=l[0],B=l[4],Y=l[8],U=l[12],C=l[1],G=l[5],et=l[9],lt=l[13],ut=l[2],it=l[6],k=l[10],ft=l[14],W=l[3],vt=l[7],V=l[11],pt=l[15];return f[0]=d*F+h*C+g*ut+m*W,f[4]=d*B+h*G+g*it+m*vt,f[8]=d*Y+h*et+g*k+m*V,f[12]=d*U+h*lt+g*ft+m*pt,f[1]=v*F+p*C+y*ut+S*W,f[5]=v*B+p*G+y*it+S*vt,f[9]=v*Y+p*et+y*k+S*V,f[13]=v*U+p*lt+y*ft+S*pt,f[2]=b*F+R*C+M*ut+x*W,f[6]=b*B+R*G+M*it+x*vt,f[10]=b*Y+R*et+M*k+x*V,f[14]=b*U+R*lt+M*ft+x*pt,f[3]=N*F+w*C+A*ut+P*W,f[7]=N*B+w*G+A*it+P*vt,f[11]=N*Y+w*et+A*k+P*V,f[15]=N*U+w*lt+A*ft+P*pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],v=e[2],p=e[6],y=e[10],S=e[14],b=e[3],R=e[7],M=e[11],x=e[15];return b*(+f*g*p-l*m*p-f*h*y+s*m*y+l*h*S-s*g*S)+R*(+i*g*S-i*m*y+f*d*y-l*d*S+l*m*v-f*g*v)+M*(+i*m*p-i*h*S-f*d*p+s*d*S+f*h*v-s*m*v)+x*(-l*h*v-i*g*p+i*h*y+l*d*p-s*d*y+s*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=e[9],y=e[10],S=e[11],b=e[12],R=e[13],M=e[14],x=e[15],N=p*M*m-R*y*m+R*g*S-h*M*S-p*g*x+h*y*x,w=b*y*m-v*M*m-b*g*S+d*M*S+v*g*x-d*y*x,A=v*R*m-b*p*m+b*h*S-d*R*S-v*h*x+d*p*x,P=b*p*g-v*R*g-b*h*y+d*R*y+v*h*M-d*p*M,F=i*N+s*w+l*A+f*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return e[0]=N*B,e[1]=(R*y*f-p*M*f-R*l*S+s*M*S+p*l*x-s*y*x)*B,e[2]=(h*M*f-R*g*f+R*l*m-s*M*m-h*l*x+s*g*x)*B,e[3]=(p*g*f-h*y*f-p*l*m+s*y*m+h*l*S-s*g*S)*B,e[4]=w*B,e[5]=(v*M*f-b*y*f+b*l*S-i*M*S-v*l*x+i*y*x)*B,e[6]=(b*g*f-d*M*f-b*l*m+i*M*m+d*l*x-i*g*x)*B,e[7]=(d*y*f-v*g*f+v*l*m-i*y*m-d*l*S+i*g*S)*B,e[8]=A*B,e[9]=(b*p*f-v*R*f-b*s*S+i*R*S+v*s*x-i*p*x)*B,e[10]=(d*R*f-b*h*f+b*s*m-i*R*m-d*s*x+i*h*x)*B,e[11]=(v*h*f-d*p*f-v*s*m+i*p*m+d*s*S-i*h*S)*B,e[12]=P*B,e[13]=(v*R*l-b*p*l+b*s*y-i*R*y-v*s*M+i*p*M)*B,e[14]=(b*h*l-d*R*l-b*s*g+i*R*g+d*s*M-i*h*M)*B,e[15]=(d*p*l-v*h*l+v*s*g-i*p*g-d*s*y+i*h*y)*B,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-l*g,m*g+l*h,0,m*h+l*g,v*h+s,v*g-l*d,0,m*g-l*h,v*g+l*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,v=d+d,p=h+h,y=f*m,S=f*v,b=f*p,R=d*v,M=d*p,x=h*p,N=g*m,w=g*v,A=g*p,P=s.x,F=s.y,B=s.z;return l[0]=(1-(R+x))*P,l[1]=(S+A)*P,l[2]=(b-w)*P,l[3]=0,l[4]=(S-A)*F,l[5]=(1-(y+x))*F,l[6]=(M+N)*F,l[7]=0,l[8]=(b+w)*B,l[9]=(M-N)*B,l[10]=(1-(y+R))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=js.set(l[0],l[1],l[2]).length();const d=js.set(l[4],l[5],l[6]).length(),h=js.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ri.copy(this);const m=1/f,v=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=v,Ri.elements[5]*=v,Ri.elements[6]*=v,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,i.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2*f/(i-e),p=2*f/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let b,R;if(g)b=f/(d-f),R=d*f/(d-f);else if(h===Zi)b=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===zu)b=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2/(i-e),p=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let b,R;if(g)b=1/(d-f),R=d/(d-f);else if(h===Zi)b=-2/(d-f),R=-(d+f)/(d-f);else if(h===zu)b=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const js=new ct,Ri=new vn,eb=new ct(0,0,0),nb=new ct(1,1,1),er=new ct,lu=new ct,ai=new ct,Y_=new vn,W_=new wl;class Ea{constructor(e=0,i=0,s=0,l=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],m=l[5],v=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Y_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return W_.setFromEuler(this),this.setFromQuaternion(W_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class oy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ib=0;const Z_=new ct,qs=new wl,ga=new vn,cu=new ct,cl=new ct,ab=new ct,rb=new wl,K_=new ct(1,0,0),Q_=new ct(0,1,0),J_=new ct(0,0,1),$_={type:"added"},sb={type:"removed"},Ys={type:"childadded",child:null},Ph={type:"childremoved",child:null};class oi extends uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new ct,i=new Ea,s=new wl,l=new ct(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new ve}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(K_,e)}rotateY(e){return this.rotateOnAxis(Q_,e)}rotateZ(e){return this.rotateOnAxis(J_,e)}translateOnAxis(e,i){return Z_.copy(e).applyQuaternion(this.quaternion),this.position.add(Z_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(K_,e)}translateY(e){return this.translateOnAxis(Q_,e)}translateZ(e){return this.translateOnAxis(J_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cu.copy(e):cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(cl,cu,this.up):ga.lookAt(cu,cl,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),qs.setFromRotationMatrix(ga),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($_),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sb),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($_),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,ab),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),v=d(e.images),p=d(e.shapes),y=d(e.skeletons),S=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const g=[];for(const m in h){const v=h[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}oi.DEFAULT_UP=new ct(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new ct,va=new ct,Bh=new ct,_a=new ct,Ws=new ct,Zs=new ct,tx=new ct,Ih=new ct,Fh=new ct,Hh=new ct,Gh=new Ye,Vh=new Ye,kh=new Ye;class Ui{constructor(e=new ct,i=new ct,s=new ct){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ci.subVectors(e,i),l.cross(Ci);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ci.subVectors(l,i),va.subVectors(s,i),Bh.subVectors(e,i);const d=Ci.dot(Ci),h=Ci.dot(va),g=Ci.dot(Bh),m=va.dot(va),v=va.dot(Bh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,S=(m*g-h*v)*y,b=(d*v-h*g)*y;return f.set(1-S-b,b,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,i,s,l,f,d,h,g){return this.getBarycoord(e,i,s,l,_a)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,_a.x),g.addScaledVector(d,_a.y),g.addScaledVector(h,_a.z),g)}static getInterpolatedAttribute(e,i,s,l,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,s),kh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,s,l){return Ci.subVectors(s,i),va.subVectors(e,i),Ci.cross(va).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ci.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;Ws.subVectors(l,s),Zs.subVectors(f,s),Ih.subVectors(e,s);const g=Ws.dot(Ih),m=Zs.dot(Ih);if(g<=0&&m<=0)return i.copy(s);Fh.subVectors(e,l);const v=Ws.dot(Fh),p=Zs.dot(Fh);if(v>=0&&p<=v)return i.copy(l);const y=g*p-v*m;if(y<=0&&g>=0&&v<=0)return d=g/(g-v),i.copy(s).addScaledVector(Ws,d);Hh.subVectors(e,f);const S=Ws.dot(Hh),b=Zs.dot(Hh);if(b>=0&&S<=b)return i.copy(f);const R=S*m-g*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(Zs,h);const M=v*b-S*p;if(M<=0&&p-v>=0&&S-b>=0)return tx.subVectors(f,l),h=(p-v)/(p-v+(S-b)),i.copy(l).addScaledVector(tx,h);const x=1/(M+R+y);return d=R*x,h=y*x,i.copy(s).addScaledVector(Ws,d).addScaledVector(Zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},uu={h:0,s:0,l:0};function Xh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class We{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=XT(e,1),i=we(i,0,1),s=we(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Xh(d,f,e+1/3),this.g=Xh(d,f,e),this.b=Xh(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=ly[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Oe.workingToColorSpace(On.copy(this),e),Math.round(we(On.r*255,0,255))*65536+Math.round(we(On.g*255,0,255))*256+Math.round(we(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),i);const s=On.r,l=On.g,f=On.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let g,m;const v=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:g=(l-f)/p+(l<f?6:0);break;case l:g=(f-s)/p+2;break;case f:g=(s-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Oe.workingToColorSpace(On.copy(this),e);const i=On.r,s=On.g,l=On.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(uu);const s=Ah(nr.h,uu.h,i),l=Ah(nr.s,uu.s,i),f=Ah(nr.l,uu.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new We;We.NAMES=ly;let ob=0;class Gu extends uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=io,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=lp,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==op&&(s.blendSrc=this.blendSrc),this.blendDst!==lp&&(s.blendDst=this.blendDst),this.blendEquation!==qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==H_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cy extends Gu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=Zx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ct,fu=new He;let lb=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=G_,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=sl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==G_&&(e.usage=this.usage),e}}class uy extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class fy extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Kr extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let cb=0;const _i=new vn,jh=new oi,Ks=new ct,ri=new Dl,ul=new Dl,En=new ct;class $r extends uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ry(e)?fy:uy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ve().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,s){return _i.makeTranslation(e,i,s),this.applyMatrix4(_i),this}scale(e,i,s){return _i.makeScale(e,i,s),this.applyMatrix4(_i),this}lookAt(e){return jh.lookAt(e),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Kr(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ul.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,ul.min),ri.expandByPoint(En),En.addVectors(ri.max,ul.max),ri.expandByPoint(En)):(ri.expandByPoint(ul.min),ri.expandByPoint(ul.max))}ri.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)En.fromBufferAttribute(h,m),g&&(Ks.fromBufferAttribute(e,m),En.add(Ks)),l=Math.max(l,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let Y=0;Y<s.count;Y++)h[Y]=new ct,g[Y]=new ct;const m=new ct,v=new ct,p=new ct,y=new He,S=new He,b=new He,R=new ct,M=new ct;function x(Y,U,C){m.fromBufferAttribute(s,Y),v.fromBufferAttribute(s,U),p.fromBufferAttribute(s,C),y.fromBufferAttribute(f,Y),S.fromBufferAttribute(f,U),b.fromBufferAttribute(f,C),v.sub(m),p.sub(m),S.sub(y),b.sub(y);const G=1/(S.x*b.y-b.x*S.y);isFinite(G)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(p,-S.y).multiplyScalar(G),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-b.x).multiplyScalar(G),h[Y].add(R),h[U].add(R),h[C].add(R),g[Y].add(M),g[U].add(M),g[C].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let Y=0,U=N.length;Y<U;++Y){const C=N[Y],G=C.start,et=C.count;for(let lt=G,ut=G+et;lt<ut;lt+=3)x(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const w=new ct,A=new ct,P=new ct,F=new ct;function B(Y){P.fromBufferAttribute(l,Y),F.copy(P);const U=h[Y];w.copy(U),w.sub(P.multiplyScalar(P.dot(U))).normalize(),A.crossVectors(F,U);const G=A.dot(g[Y])<0?-1:1;d.setXYZW(Y,w.x,w.y,w.z,G)}for(let Y=0,U=N.length;Y<U;++Y){const C=N[Y],G=C.start,et=C.count;for(let lt=G,ut=G+et;lt<ut;lt+=3)B(e.getX(lt+0)),B(e.getX(lt+1)),B(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new ct,f=new ct,d=new ct,h=new ct,g=new ct,m=new ct,v=new ct,p=new ct;if(e)for(let y=0,S=e.count;y<S;y+=3){const b=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(v),g.add(v),m.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,v=h.itemSize,p=h.normalized,y=new m.constructor(g.length*v);let S=0,b=0;for(let R=0,M=g.length;R<M;R++){h.isInterleavedBufferAttribute?S=g[R]*h.data.stride+h.offset:S=g[R]*v;for(let x=0;x<v;x++)y[b++]=m[S++]}return new Ki(y,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $r,s=this.index.array,l=this.attributes;for(const h in l){const g=l[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const y=m[v],S=e(y,s);g.push(S)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];v.push(S.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let y=0,S=p.length;y<S;y++)v.push(p[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ex=new vn,Fr=new tb,du=new cm,nx=new ct,hu=new ct,pu=new ct,mu=new ct,qh=new ct,gu=new ct,ix=new ct,vu=new ct;class Oi extends oi{constructor(e=new $r,i=new cy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){gu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=h[g],p=f[g];v!==0&&(qh.fromBufferAttribute(p,e),d?gu.addScaledVector(qh,v):gu.addScaledVector(qh.sub(i),v))}i.add(gu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),du.copy(s.boundingSphere),du.applyMatrix4(f),Fr.copy(e.ray).recast(e.near),!(du.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(du,nx)===null||Fr.origin.distanceToSquared(nx)>(e.far-e.near)**2))&&(ex.copy(f).invert(),Fr.copy(e.ray).applyMatrix4(ex),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Fr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,y=f.groups,S=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const M=y[b],x=d[M.materialIndex],N=Math.max(M.start,S.start),w=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let A=N,P=w;A<P;A+=3){const F=h.getX(A),B=h.getX(A+1),Y=h.getX(A+2);l=_u(this,x,e,s,m,v,p,F,B,Y),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),R=Math.min(h.count,S.start+S.count);for(let M=b,x=R;M<x;M+=3){const N=h.getX(M),w=h.getX(M+1),A=h.getX(M+2);l=_u(this,d,e,s,m,v,p,N,w,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const M=y[b],x=d[M.materialIndex],N=Math.max(M.start,S.start),w=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let A=N,P=w;A<P;A+=3){const F=A,B=A+1,Y=A+2;l=_u(this,x,e,s,m,v,p,F,B,Y),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),R=Math.min(g.count,S.start+S.count);for(let M=b,x=R;M<x;M+=3){const N=M,w=M+1,A=M+2;l=_u(this,d,e,s,m,v,p,N,w,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ub(o,e,i,s,l,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,l,!0,h):g=s.intersectTriangle(l,f,d,e.side===ur,h),g===null)return null;vu.copy(h),vu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(vu);return m<i.near||m>i.far?null:{distance:m,point:vu.clone(),object:o}}function _u(o,e,i,s,l,f,d,h,g,m){o.getVertexPosition(h,hu),o.getVertexPosition(g,pu),o.getVertexPosition(m,mu);const v=ub(o,e,i,s,hu,pu,mu,ix);if(v){const p=new ct;Ui.getBarycoord(ix,hu,pu,mu,p),l&&(v.uv=Ui.getInterpolatedAttribute(l,h,g,m,p,new He)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(v.normal=Ui.getInterpolatedAttribute(d,h,g,m,p,new ct),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new ct,materialIndex:0};Ui.getNormal(hu,pu,mu,y.normal),v.face=y,v.barycoord=p}return v}class Ul extends $r{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],v=[],p=[];let y=0,S=0;b("z","y","x",-1,-1,s,i,e,d,f,0),b("z","y","x",1,-1,s,i,-e,d,f,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(g),this.setAttribute("position",new Kr(m,3)),this.setAttribute("normal",new Kr(v,3)),this.setAttribute("uv",new Kr(p,2));function b(R,M,x,N,w,A,P,F,B,Y,U){const C=A/B,G=P/Y,et=A/2,lt=P/2,ut=F/2,it=B+1,k=Y+1;let ft=0,W=0;const vt=new ct;for(let V=0;V<k;V++){const pt=V*G-lt;for(let Et=0;Et<it;Et++){const ce=Et*C-et;vt[R]=ce*N,vt[M]=pt*w,vt[x]=ut,m.push(vt.x,vt.y,vt.z),vt[R]=0,vt[M]=0,vt[x]=F>0?1:-1,v.push(vt.x,vt.y,vt.z),p.push(Et/B),p.push(1-V/Y),ft+=1}}for(let V=0;V<Y;V++)for(let pt=0;pt<B;pt++){const Et=y+pt+it*V,ce=y+pt+it*(V+1),z=y+(pt+1)+it*(V+1),at=y+(pt+1)+it*V;g.push(Et,ce,at),g.push(ce,z,at),W+=6}h.addGroup(S,W,U),S+=W,y+=ft}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function co(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=co(o[i]);for(const l in s)e[l]=s[l]}return e}function fb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function dy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const db={clone:co,merge:Gn};var hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Gu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hb,this.fragmentShader=pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=fb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Vu extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new ct,ax=new He,rx=new He;class Di extends Vu{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Yp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yp*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,ax,rx),i.subVectors(rx,ax)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(bh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*s/m,l*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qs=-90,Js=1;class mb extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Qs,Js,e,i);l.layers=this.layers,this.add(l);const f=new Di(Qs,Js,e,i);f.layers=this.layers,this.add(f);const d=new Di(Qs,Js,e,i);d.layers=this.layers,this.add(d);const h=new Di(Qs,Js,e,i);h.layers=this.layers,this.add(h);const g=new Di(Qs,Js,e,i);g.layers=this.layers,this.add(g);const m=new Di(Qs,Js,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===zu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,v]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,g),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,y,S),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class hy extends zn{constructor(e=[],i=so,s,l,f,d,h,g,m,v){super(e,i,s,l,f,d,h,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gb extends Jr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new hy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Ul(5,5,5),f=new Qi({name:"CubemapFromEquirect",uniforms:co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=i;const d=new Oi(l,f),h=i.minFilter;return i.minFilter===Zr&&(i.minFilter=Ni),new mb(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}class xu extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vb={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),x=this._getHandJoint(m,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=v.position.distanceTo(p.position),S=.02,b=.005;m.inputState.pinching&&y>S+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new xu;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class py extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _b extends zn{constructor(e=null,i=1,s=1,l,f,d,h,g,m=si,v=si,p,y){super(null,d,h,g,m,v,l,f,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new ct,xb=new ct,yb=new ve;class kr{constructor(e=new ct(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Wh.subVectors(s,i).cross(xb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Wh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||yb.getNormalMatrix(e),l=this.coplanarPoint(Wh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new cm,Sb=new He(.5,.5),yu=new ct;class my{constructor(e=new kr,i=new kr,s=new kr,l=new kr,f=new kr,d=new kr){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],v=f[4],p=f[5],y=f[6],S=f[7],b=f[8],R=f[9],M=f[10],x=f[11],N=f[12],w=f[13],A=f[14],P=f[15];if(l[0].setComponents(m-d,S-v,x-b,P-N).normalize(),l[1].setComponents(m+d,S+v,x+b,P+N).normalize(),l[2].setComponents(m+h,S+p,x+R,P+w).normalize(),l[3].setComponents(m-h,S-p,x-R,P-w).normalize(),s)l[4].setComponents(g,y,M,A).normalize(),l[5].setComponents(m-g,S-y,x-M,P-A).normalize();else if(l[4].setComponents(m-g,S-y,x-M,P-A).normalize(),i===Zi)l[5].setComponents(m+g,S+y,x+M,P+A).normalize();else if(i===zu)l[5].setComponents(g,y,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);const i=Sb.distanceTo(e.center);return Hr.radius=.7071067811865476+i,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yu.x=l.normal.x>0?e.max.x:e.min.x,yu.y=l.normal.y>0?e.max.y:e.min.y,yu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gy extends zn{constructor(e,i,s=Qr,l,f,d,h=si,g=si,m,v=Sl,p=1){if(v!==Sl&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,f,d,h,g,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class vy extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fo extends $r{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(l),m=h+1,v=g+1,p=e/h,y=i/g,S=[],b=[],R=[],M=[];for(let x=0;x<v;x++){const N=x*y-d;for(let w=0;w<m;w++){const A=w*p-f;b.push(A,-N,0),R.push(0,0,1),M.push(w/h),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let N=0;N<h;N++){const w=N+m*x,A=N+m*(x+1),P=N+1+m*(x+1),F=N+1+m*x;S.push(w,A,F),S.push(A,P,F)}this.setIndex(S),this.setAttribute("position",new Kr(b,3)),this.setAttribute("normal",new Kr(R,3)),this.setAttribute("uv",new Kr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mb extends Gu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eb extends Gu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Tb{constructor(e,i,s){const l=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(v){h++,f===!1&&l.onStart!==void 0&&l.onStart(v,d,h),f=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,p){return m.push(v,p),this},this.removeHandler=function(v){const p=m.indexOf(v);return p!==-1&&m.splice(p,2),this},this.getHandler=function(v){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],b=m[p+1];if(S.global&&(S.lastIndex=0),S.test(v))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const bb=new Tb;class um{constructor(e){this.manager=e!==void 0?e:bb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,f){s.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}um.DEFAULT_MATERIAL_NAME="__DEFAULT";const $s=new WeakMap;class Ab extends um{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Zh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let p=$s.get(d);p===void 0&&(p=[],$s.set(d,p)),p.push({onLoad:i,onError:l})}return d}const h=El("img");function g(){v(),i&&i(this);const p=$s.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}$s.delete(this),f.manager.itemEnd(e)}function m(p){v(),l&&l(p),Zh.remove(`image:${e}`);const y=$s.get(this)||[];for(let S=0;S<y.length;S++){const b=y[S];b.onError&&b.onError(p)}$s.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function v(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Zh.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class _y extends um{constructor(e){super(e)}load(e,i,s,l){const f=new zn,d=new Ab(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,l),f}}class Rb extends Vu{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Cb extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function sx(o,e,i,s){const l=wb(s);switch(i){case ey:return o*e;case am:return o*e/l.components*l.byteLength;case rm:return o*e/l.components*l.byteLength;case iy:return o*e*2/l.components*l.byteLength;case sm:return o*e*2/l.components*l.byteLength;case ny:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case om:return o*e*4/l.components*l.byteLength;case Tu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:case Mp:return Math.max(o,16)*Math.max(e,8)/4;case xp:case Sp:return Math.max(o,8)*Math.max(e,8)/2;case Ep:case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Cp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Bp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Fp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Hp:case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case kp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case jp:case qp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function wb(o){switch(o){case Ma:case Qx:return{byteLength:1,components:1};case xl:case Jx:case Rl:return{byteLength:2,components:1};case nm:case im:return{byteLength:2,components:4};case Qr:case em:case ya:return{byteLength:4,components:1};case $x:case ty:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);function xy(){let o=null,e=!1,i=null,s=null;function l(f,d){i(f,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Db(o){const e=new WeakMap;function i(h,g){const m=h.array,v=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,v),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((S,b)=>S.start-b.start);let y=0;for(let S=1;S<p.length;S++){const b=p[y],R=p[S];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++y,p[y]=R)}p.length=y+1;for(let S=0,b=p.length;S<b;S++){const R=p[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:l,remove:f,update:d}}var Ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$b=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,nA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,iA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oA="gl_FragColor = linearToOutputTexel( gl_FragColor );",lA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,uA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_A=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,EA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,TA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,DA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,UA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,HA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,YA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,KA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$A=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,p2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,m2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,g2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,B2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,I2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,F2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,j2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Z2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,eR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aR=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:Ub,alphahash_pars_fragment:Nb,alphamap_fragment:Lb,alphamap_pars_fragment:Ob,alphatest_fragment:zb,alphatest_pars_fragment:Pb,aomap_fragment:Bb,aomap_pars_fragment:Ib,batching_pars_vertex:Fb,batching_vertex:Hb,begin_vertex:Gb,beginnormal_vertex:Vb,bsdfs:kb,iridescence_fragment:Xb,bumpmap_pars_fragment:jb,clipping_planes_fragment:qb,clipping_planes_pars_fragment:Yb,clipping_planes_pars_vertex:Wb,clipping_planes_vertex:Zb,color_fragment:Kb,color_pars_fragment:Qb,color_pars_vertex:Jb,color_vertex:$b,common:tA,cube_uv_reflection_fragment:eA,defaultnormal_vertex:nA,displacementmap_pars_vertex:iA,displacementmap_vertex:aA,emissivemap_fragment:rA,emissivemap_pars_fragment:sA,colorspace_fragment:oA,colorspace_pars_fragment:lA,envmap_fragment:cA,envmap_common_pars_fragment:uA,envmap_pars_fragment:fA,envmap_pars_vertex:dA,envmap_physical_pars_fragment:EA,envmap_vertex:hA,fog_vertex:pA,fog_pars_vertex:mA,fog_fragment:gA,fog_pars_fragment:vA,gradientmap_pars_fragment:_A,lightmap_pars_fragment:xA,lights_lambert_fragment:yA,lights_lambert_pars_fragment:SA,lights_pars_begin:MA,lights_toon_fragment:TA,lights_toon_pars_fragment:bA,lights_phong_fragment:AA,lights_phong_pars_fragment:RA,lights_physical_fragment:CA,lights_physical_pars_fragment:wA,lights_fragment_begin:DA,lights_fragment_maps:UA,lights_fragment_end:NA,logdepthbuf_fragment:LA,logdepthbuf_pars_fragment:OA,logdepthbuf_pars_vertex:zA,logdepthbuf_vertex:PA,map_fragment:BA,map_pars_fragment:IA,map_particle_fragment:FA,map_particle_pars_fragment:HA,metalnessmap_fragment:GA,metalnessmap_pars_fragment:VA,morphinstance_vertex:kA,morphcolor_vertex:XA,morphnormal_vertex:jA,morphtarget_pars_vertex:qA,morphtarget_vertex:YA,normal_fragment_begin:WA,normal_fragment_maps:ZA,normal_pars_fragment:KA,normal_pars_vertex:QA,normal_vertex:JA,normalmap_pars_fragment:$A,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:n2,iridescence_pars_fragment:i2,opaque_fragment:a2,packing:r2,premultiplied_alpha_fragment:s2,project_vertex:o2,dithering_fragment:l2,dithering_pars_fragment:c2,roughnessmap_fragment:u2,roughnessmap_pars_fragment:f2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:h2,shadowmap_vertex:p2,shadowmask_pars_fragment:m2,skinbase_vertex:g2,skinning_pars_vertex:v2,skinning_vertex:_2,skinnormal_vertex:x2,specularmap_fragment:y2,specularmap_pars_fragment:S2,tonemapping_fragment:M2,tonemapping_pars_fragment:E2,transmission_fragment:T2,transmission_pars_fragment:b2,uv_pars_fragment:A2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:w2,background_vert:D2,background_frag:U2,backgroundCube_vert:N2,backgroundCube_frag:L2,cube_vert:O2,cube_frag:z2,depth_vert:P2,depth_frag:B2,distanceRGBA_vert:I2,distanceRGBA_frag:F2,equirect_vert:H2,equirect_frag:G2,linedashed_vert:V2,linedashed_frag:k2,meshbasic_vert:X2,meshbasic_frag:j2,meshlambert_vert:q2,meshlambert_frag:Y2,meshmatcap_vert:W2,meshmatcap_frag:Z2,meshnormal_vert:K2,meshnormal_frag:Q2,meshphong_vert:J2,meshphong_frag:$2,meshphysical_vert:tR,meshphysical_frag:eR,meshtoon_vert:nR,meshtoon_frag:iR,points_vert:aR,points_frag:rR,shadow_vert:sR,shadow_frag:oR,sprite_vert:lR,sprite_frag:cR},kt={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new We(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Gn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Gn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new We(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Gn([kt.points,kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Gn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Gn([kt.common,kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Gn([kt.sprite,kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Gn([kt.common,kt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Gn([kt.lights,kt.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Su={r:0,b:0,g:0},Gr=new Ea,uR=new vn;function fR(o,e,i,s,l,f,d){const h=new We(0);let g=f===!0?0:1,m,v,p=null,y=0,S=null;function b(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?i:e).get(A)),A}function R(w){let A=!1;const P=b(w);P===null?x(h,g):P&&P.isColor&&(x(P,1),A=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(w,A){const P=b(A);P&&(P.isCubeTexture||P.mapping===Hu)?(v===void 0&&(v=new Oi(new Ul(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:co(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,B,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gr.copy(A.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.material.uniforms.envMap.value=P,v.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(uR.makeRotationFromEuler(Gr)),v.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,(p!==P||y!==P.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=P,y=P.version,S=o.toneMapping),v.layers.enableAll(),w.unshift(v,v.geometry,v.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new Oi(new fo(2,2),new Qi({name:"BackgroundMaterial",uniforms:co(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(P.colorSpace)!==qe,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(p!==P||y!==P.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=P,y=P.version,S=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function x(w,A){w.getRGB(Su,dy(o)),s.buffers.color.setClear(Su.r,Su.g,Su.b,A,d)}function N(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(w,A=1){h.set(w),g=A,x(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(w){g=w,x(h,g)},render:R,addToRenderList:M,dispose:N}}function dR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let f=l,d=!1;function h(C,G,et,lt,ut){let it=!1;const k=p(lt,et,G);f!==k&&(f=k,m(f.object)),it=S(C,lt,et,ut),it&&b(C,lt,et,ut),ut!==null&&e.update(ut,o.ELEMENT_ARRAY_BUFFER),(it||d)&&(d=!1,A(C,G,et,lt),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,G,et){const lt=et.wireframe===!0;let ut=s[C.id];ut===void 0&&(ut={},s[C.id]=ut);let it=ut[G.id];it===void 0&&(it={},ut[G.id]=it);let k=it[lt];return k===void 0&&(k=y(g()),it[lt]=k),k}function y(C){const G=[],et=[],lt=[];for(let ut=0;ut<i;ut++)G[ut]=0,et[ut]=0,lt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:et,attributeDivisors:lt,object:C,attributes:{},index:null}}function S(C,G,et,lt){const ut=f.attributes,it=G.attributes;let k=0;const ft=et.getAttributes();for(const W in ft)if(ft[W].location>=0){const V=ut[W];let pt=it[W];if(pt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor)),V===void 0||V.attribute!==pt||pt&&V.data!==pt.data)return!0;k++}return f.attributesNum!==k||f.index!==lt}function b(C,G,et,lt){const ut={},it=G.attributes;let k=0;const ft=et.getAttributes();for(const W in ft)if(ft[W].location>=0){let V=it[W];V===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));const pt={};pt.attribute=V,V&&V.data&&(pt.data=V.data),ut[W]=pt,k++}f.attributes=ut,f.attributesNum=k,f.index=lt}function R(){const C=f.newAttributes;for(let G=0,et=C.length;G<et;G++)C[G]=0}function M(C){x(C,0)}function x(C,G){const et=f.newAttributes,lt=f.enabledAttributes,ut=f.attributeDivisors;et[C]=1,lt[C]===0&&(o.enableVertexAttribArray(C),lt[C]=1),ut[C]!==G&&(o.vertexAttribDivisor(C,G),ut[C]=G)}function N(){const C=f.newAttributes,G=f.enabledAttributes;for(let et=0,lt=G.length;et<lt;et++)G[et]!==C[et]&&(o.disableVertexAttribArray(et),G[et]=0)}function w(C,G,et,lt,ut,it,k){k===!0?o.vertexAttribIPointer(C,G,et,ut,it):o.vertexAttribPointer(C,G,et,lt,ut,it)}function A(C,G,et,lt){R();const ut=lt.attributes,it=et.getAttributes(),k=G.defaultAttributeValues;for(const ft in it){const W=it[ft];if(W.location>=0){let vt=ut[ft];if(vt===void 0&&(ft==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),ft==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const V=vt.normalized,pt=vt.itemSize,Et=e.get(vt);if(Et===void 0)continue;const ce=Et.buffer,z=Et.type,at=Et.bytesPerElement,j=z===o.INT||z===o.UNSIGNED_INT||vt.gpuType===em;if(vt.isInterleavedBufferAttribute){const rt=vt.data,Tt=rt.stride,Nt=vt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<W.locationSize;Ct++)x(W.location+Ct,rt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)M(W.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let Ct=0;Ct<W.locationSize;Ct++)w(W.location+Ct,pt/W.locationSize,z,V,Tt*at,(Nt+pt/W.locationSize*Ct)*at,j)}else{if(vt.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)x(W.location+rt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let rt=0;rt<W.locationSize;rt++)M(W.location+rt);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let rt=0;rt<W.locationSize;rt++)w(W.location+rt,pt/W.locationSize,z,V,pt*at,pt/W.locationSize*rt*at,j)}}else if(k!==void 0){const V=k[ft];if(V!==void 0)switch(V.length){case 2:o.vertexAttrib2fv(W.location,V);break;case 3:o.vertexAttrib3fv(W.location,V);break;case 4:o.vertexAttrib4fv(W.location,V);break;default:o.vertexAttrib1fv(W.location,V)}}}}N()}function P(){Y();for(const C in s){const G=s[C];for(const et in G){const lt=G[et];for(const ut in lt)v(lt[ut].object),delete lt[ut];delete G[et]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const et in G){const lt=G[et];for(const ut in lt)v(lt[ut].object),delete lt[ut];delete G[et]}delete s[C.id]}function B(C){for(const G in s){const et=s[G];if(et[C.id]===void 0)continue;const lt=et[C.id];for(const ut in lt)v(lt[ut].object),delete lt[ut];delete et[C.id]}}function Y(){U(),d=!0,f!==l&&(f=l,m(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:M,disableUnusedAttributes:N}}function hR(o,e,i){let s;function l(m){s=m}function f(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),i.update(v,s,p))}function h(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let S=0;for(let b=0;b<p;b++)S+=v[b];i.update(S,s,1)}function g(m,v,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<m.length;b++)d(m[b],v[b],y[b]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,p);let b=0;for(let R=0;R<p;R++)b+=v[R]*y[R];i.update(b,s,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function pR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(B){return!(B!==Li&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const Y=B===Rl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ma&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ya&&!Y)}function g(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:N,maxVaryings:w,maxFragmentUniforms:A,vertexTextures:P,maxSamples:F}}function mR(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new kr,h=new ve,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||l;return l=y,s=p.length,S},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=v(p,y,0)},this.setState=function(p,y,S){const b=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!l||b===null||b.length===0||f&&!M)f?v(null):m();else{const N=f?0:s,w=N*4;let A=x.clippingState||null;g.value=A,A=v(b,y,w,S);for(let P=0;P!==w;++P)A[P]=i[P];x.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,y,S,b){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=g.value,b!==!0||M===null){const x=S+R*4,N=y.matrixWorldInverse;h.getNormalMatrix(N),(M===null||M.length<x)&&(M=new Float32Array(x));for(let w=0,A=S;w!==R;++w,A+=4)d.copy(p[w]).applyMatrix4(N,h),d.normal.toArray(M,A),M[A+3]=d.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function gR(o){let e=new WeakMap;function i(d,h){return h===gp?d.mapping=so:h===vp&&(d.mapping=oo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===gp||h===vp)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new gb(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const no=4,ox=[.125,.215,.35,.446,.526,.582],Yr=20,Kh=new Rb,lx=new We;let Qh=null,Jh=0,$h=0,tp=!1;const Xr=(1+Math.sqrt(5))/2,to=1/Xr,cx=[new ct(-Xr,to,0),new ct(Xr,to,0),new ct(-to,0,Xr),new ct(to,0,Xr),new ct(0,Xr,-to),new ct(0,Xr,to),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],vR=new ct;class ux{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=vR}=f;Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qh,Jh,$h),this._renderer.xr.enabled=tp,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===so||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Rl,format:Li,colorSpace:lo,depthBuffer:!1},l=fx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fx(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_R(f)),this._blurMaterial=xR(f,e,i)}return l}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,Kh)}_sceneToCubeUV(e,i,s,l,f){const g=new Di(90,1,i,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(lx),p.toneMapping=cr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const R=new cy({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new Oi(new Ul,R);let x=!1;const N=e.background;N?N.isColor&&(R.color.copy(N),e.background=null,x=!0):(R.color.copy(lx),x=!0);for(let w=0;w<6;w++){const A=w%3;A===0?(g.up.set(0,m[w],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[w],f.y,f.z)):A===1?(g.up.set(0,0,m[w]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[w],f.z)):(g.up.set(0,m[w],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[w]));const P=this._cubeSize;Mu(l,A*P,w>2?P:0,P,P),p.setRenderTarget(l),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=N}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===so||e.mapping===oo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=hx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dx());const f=l?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;Mu(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(d,Kh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=cx[(l-f-1)%cx.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",f),this._halfBlur(d,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Oi(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*Yr-1),R=f/b,M=isFinite(f)?1+Math.floor(v*R):Yr;M>Yr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Yr}`);const x=[];let N=0;for(let B=0;B<Yr;++B){const Y=B/R,U=Math.exp(-Y*Y/2);x.push(U),B===0?N+=U:B<M&&(N+=2*U)}for(let B=0;B<x.length;B++)x[B]=x[B]/N;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:w}=this;y.dTheta.value=b,y.mipInt.value=w-s;const A=this._sizeLods[l],P=3*A*(l>w-no?l-w+no:0),F=4*(this._cubeSize-A);Mu(i,P,F,3*A,2*A),g.setRenderTarget(i),g.render(p,Kh)}}function _R(o){const e=[],i=[],s=[];let l=o;const f=o-no+1+ox.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);i.push(h);let g=1/h;d>o-no?g=ox[d-o+no-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),v=-m,p=1+m,y=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,b=6,R=3,M=2,x=1,N=new Float32Array(R*b*S),w=new Float32Array(M*b*S),A=new Float32Array(x*b*S);for(let F=0;F<S;F++){const B=F%3*2/3-1,Y=F>2?0:-1,U=[B,Y,0,B+2/3,Y,0,B+2/3,Y+1,0,B,Y,0,B+2/3,Y+1,0,B,Y+1,0];N.set(U,R*b*F),w.set(y,M*b*F);const C=[F,F,F,F,F,F];A.set(C,x*b*F)}const P=new $r;P.setAttribute("position",new Ki(N,R)),P.setAttribute("uv",new Ki(w,M)),P.setAttribute("faceIndex",new Ki(A,x)),e.push(P),l>no&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function fx(o,e,i){const s=new Jr(o,e,i);return s.texture.mapping=Hu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function xR(o,e,i){const s=new Float32Array(Yr),l=new ct(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function dx(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function hx(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function fm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yR(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===gp||g===vp,v=g===so||g===oo;if(m||v){let p=e.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new ux(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new ux(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function l(h){let g=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function SR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Tl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function MR(o,e,i,s){const l={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",d),delete l[y.id];const S=f.get(y);S&&(e.remove(S),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(p,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,b=p.attributes.position;let R=0;if(S!==null){const N=S.array;R=S.version;for(let w=0,A=N.length;w<A;w+=3){const P=N[w+0],F=N[w+1],B=N[w+2];y.push(P,F,F,B,B,P)}}else if(b!==void 0){const N=b.array;R=b.version;for(let w=0,A=N.length/3-1;w<A;w+=3){const P=w+0,F=w+1,B=w+2;y.push(P,F,F,B,B,P)}}else return;const M=new(ry(y)?fy:uy)(y,1);M.version=R;const x=f.get(p);x&&e.remove(x),f.set(p,M)}function v(p){const y=f.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:v}}function ER(o,e,i){let s;function l(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,S){o.drawElements(s,S,f,y*d),i.update(S,s,1)}function m(y,S,b){b!==0&&(o.drawElementsInstanced(s,S,f,y*d,b),i.update(S,s,b))}function v(y,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,y,0,b);let M=0;for(let x=0;x<b;x++)M+=S[x];i.update(M,s,1)}function p(y,S,b,R){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/d,S[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,f,y,0,R,0,b);let x=0;for(let N=0;N<b;N++)x+=S[N]*R[N];i.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function TR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function bR(o,e,i){const s=new WeakMap,l=new Ye;function f(d,h,g){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let U=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let w=0;S===!0&&(w=1),b===!0&&(w=2),R===!0&&(w=3);let A=h.attributes.position.count*w,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const F=new Float32Array(A*P*4*p),B=new sy(F,A,P,p);B.type=ya,B.needsUpdate=!0;const Y=w*4;for(let C=0;C<p;C++){const G=M[C],et=x[C],lt=N[C],ut=A*P*4*C;for(let it=0;it<G.count;it++){const k=it*Y;S===!0&&(l.fromBufferAttribute(G,it),F[ut+k+0]=l.x,F[ut+k+1]=l.y,F[ut+k+2]=l.z,F[ut+k+3]=0),b===!0&&(l.fromBufferAttribute(et,it),F[ut+k+4]=l.x,F[ut+k+5]=l.y,F[ut+k+6]=l.z,F[ut+k+7]=0),R===!0&&(l.fromBufferAttribute(lt,it),F[ut+k+8]=l.x,F[ut+k+9]=l.y,F[ut+k+10]=l.z,F[ut+k+11]=lt.itemSize===4?l.w:1)}}y={count:p,texture:B,size:new He(A,P)},s.set(h,y),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];const b=h.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",b),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function AR(o,e,i,s){let l=new WeakMap;function f(g){const m=s.render.frame,v=g.geometry,p=e.get(g,v);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function d(){l=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const yy=new zn,px=new gy(1,1),Sy=new sy,My=new JT,Ey=new hy,mx=[],gx=[],vx=new Float32Array(16),_x=new Float32Array(9),xx=new Float32Array(4);function ho(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=mx[l];if(f===void 0&&(f=new Float32Array(l),mx[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ku(o,e){let i=gx[e];i===void 0&&(i=new Int32Array(e),gx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function RR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function UR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;xx.set(s),o.uniformMatrix2fv(this.addr,!1,xx),xn(i,s)}}function NR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix3fv(this.addr,!1,_x),xn(i,s)}}function LR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;vx.set(s),o.uniformMatrix4fv(this.addr,!1,vx),xn(i,s)}}function OR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function zR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function PR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function BR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function IR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function FR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function VR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(px.compareFunction=ay,f=px):f=yy,i.setTexture2D(e||f,l)}function kR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||My,l)}function XR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Ey,l)}function jR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Sy,l)}function qR(o){switch(o){case 5126:return RR;case 35664:return CR;case 35665:return wR;case 35666:return DR;case 35674:return UR;case 35675:return NR;case 35676:return LR;case 5124:case 35670:return OR;case 35667:case 35671:return zR;case 35668:case 35672:return PR;case 35669:case 35673:return BR;case 5125:return IR;case 36294:return FR;case 36295:return HR;case 36296:return GR;case 35678:case 36198:case 36298:case 36306:case 35682:return VR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return XR;case 36289:case 36303:case 36311:case 36292:return jR}}function YR(o,e){o.uniform1fv(this.addr,e)}function WR(o,e){const i=ho(e,this.size,2);o.uniform2fv(this.addr,i)}function ZR(o,e){const i=ho(e,this.size,3);o.uniform3fv(this.addr,i)}function KR(o,e){const i=ho(e,this.size,4);o.uniform4fv(this.addr,i)}function QR(o,e){const i=ho(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function JR(o,e){const i=ho(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function $R(o,e){const i=ho(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function tC(o,e){o.uniform1iv(this.addr,e)}function eC(o,e){o.uniform2iv(this.addr,e)}function nC(o,e){o.uniform3iv(this.addr,e)}function iC(o,e){o.uniform4iv(this.addr,e)}function aC(o,e){o.uniform1uiv(this.addr,e)}function rC(o,e){o.uniform2uiv(this.addr,e)}function sC(o,e){o.uniform3uiv(this.addr,e)}function oC(o,e){o.uniform4uiv(this.addr,e)}function lC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||yy,f[d])}function cC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||My,f[d])}function uC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Ey,f[d])}function fC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Sy,f[d])}function dC(o){switch(o){case 5126:return YR;case 35664:return WR;case 35665:return ZR;case 35666:return KR;case 35674:return QR;case 35675:return JR;case 35676:return $R;case 5124:case 35670:return tC;case 35667:case 35671:return eC;case 35668:case 35672:return nC;case 35669:case 35673:return iC;case 5125:return aC;case 36294:return rC;case 36295:return sC;case 36296:return oC;case 35678:case 36198:case 36298:case 36306:case 35682:return lC;case 35679:case 36299:case 36307:return cC;case 35680:case 36300:case 36308:case 36293:return uC;case 36289:case 36303:case 36311:case 36292:return fC}}class hC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=qR(i.type)}}class pC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=dC(i.type)}}class mC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const ep=/(\w+)(\])?(\[|\.)?/g;function yx(o,e){o.seq.push(e),o.map[e.id]=e}function gC(o,e,i){const s=o.name,l=s.length;for(ep.lastIndex=0;;){const f=ep.exec(s),d=ep.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===l){yx(i,m===void 0?new hC(h,o,e):new pC(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new mC(h),yx(i,p)),i=p}}}class Cu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);gC(f,d,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Sx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const vC=37297;let _C=0;function xC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Mx=new ve;function yC(o){Oe._getMatrix(Mx,Oe.workingColorSpace,o);const e=`mat3( ${Mx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Ou:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ex(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+xC(o.getShaderSource(e),h)}else return f}function SC(o,e){const i=yC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function MC(o,e){let i;switch(e){case bT:i="Linear";break;case AT:i="Reinhard";break;case RT:i="Cineon";break;case CT:i="ACESFilmic";break;case DT:i="AgX";break;case UT:i="Neutral";break;case wT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Eu=new ct;function EC(){Oe.getLuminanceCoefficients(Eu);const o=Eu.x.toFixed(4),e=Eu.y.toFixed(4),i=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function bC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function AC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function dl(o){return o!==""}function Tx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(RC,wC)}const CC=new Map;function wC(o,e){let i=xe[e];if(i===void 0){const s=CC.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Wp(i)}const DC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ax(o){return o.replace(DC,UC)}function UC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Rx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function NC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Wx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===aT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function LC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case so:case oo:e="ENVMAP_TYPE_CUBE";break;case Hu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===oo&&(e="ENVMAP_MODE_REFRACTION"),e}function zC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Zx:e="ENVMAP_BLENDING_MULTIPLY";break;case ET:e="ENVMAP_BLENDING_MIX";break;case TT:e="ENVMAP_BLENDING_ADD";break}return e}function PC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function BC(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=NC(i),m=LC(i),v=OC(i),p=zC(i),y=PC(i),S=TC(i),b=bC(f),R=l.createProgram();let M,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(dl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(dl).join(`
`),x.length>0&&(x+=`
`)):(M=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),x=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?xe.tonemapping_pars_fragment:"",i.toneMapping!==cr?MC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,SC("linearToOutputTexel",i.outputColorSpace),EC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(dl).join(`
`)),d=Wp(d),d=Tx(d,i),d=bx(d,i),h=Wp(h),h=Tx(h,i),h=bx(h,i),d=Ax(d),h=Ax(h),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===V_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===V_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=N+M+d,A=N+x+h,P=Sx(l,l.VERTEX_SHADER,w),F=Sx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,P),l.attachShader(R,F),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function B(G){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(R)||"",lt=l.getShaderInfoLog(P)||"",ut=l.getShaderInfoLog(F)||"",it=et.trim(),k=lt.trim(),ft=ut.trim();let W=!0,vt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,P,F);else{const V=Ex(l,P,"vertex"),pt=Ex(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+it+`
`+V+`
`+pt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(k===""||ft==="")&&(vt=!1);vt&&(G.diagnostics={runnable:W,programLog:it,vertexShader:{log:k,prefix:M},fragmentShader:{log:ft,prefix:x}})}l.deleteShader(P),l.deleteShader(F),Y=new Cu(l,R),U=AC(l,R)}let Y;this.getUniforms=function(){return Y===void 0&&B(this),Y};let U;this.getAttributes=function(){return U===void 0&&B(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,vC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=_C++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=P,this.fragmentShader=F,this}let IC=0;class FC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new HC(e),i.set(e,s)),s}}class HC{constructor(e){this.id=IC++,this.code=e,this.usedTimes=0}}function GC(o,e,i,s,l,f,d){const h=new oy,g=new FC,m=new Set,v=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,C,G,et,lt){const ut=et.fog,it=lt.geometry,k=U.isMeshStandardMaterial?et.environment:null,ft=(U.isMeshStandardMaterial?i:e).get(U.envMap||k),W=ft&&ft.mapping===Hu?ft.image.height:null,vt=b[U.type];U.precision!==null&&(S=l.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const V=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,pt=V!==void 0?V.length:0;let Et=0;it.morphAttributes.position!==void 0&&(Et=1),it.morphAttributes.normal!==void 0&&(Et=2),it.morphAttributes.color!==void 0&&(Et=3);let ce,z,at,j;if(vt){const Ae=Yi[vt];ce=Ae.vertexShader,z=Ae.fragmentShader}else ce=U.vertexShader,z=U.fragmentShader,g.update(U),at=g.getVertexShaderID(U),j=g.getFragmentShaderID(U);const rt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Nt=lt.isInstancedMesh===!0,Ct=lt.isBatchedMesh===!0,yt=!!U.map,It=!!U.matcap,H=!!ft,Ee=!!U.aoMap,qt=!!U.lightMap,Zt=!!U.bumpMap,Ut=!!U.normalMap,ie=!!U.displacementMap,Ft=!!U.emissiveMap,Lt=!!U.metalnessMap,oe=!!U.roughnessMap,fe=U.anisotropy>0,L=U.clearcoat>0,E=U.dispersion>0,$=U.iridescence>0,gt=U.sheen>0,Mt=U.transmission>0,mt=fe&&!!U.anisotropyMap,Ht=L&&!!U.clearcoatMap,Dt=L&&!!U.clearcoatNormalMap,Kt=L&&!!U.clearcoatRoughnessMap,ee=$&&!!U.iridescenceMap,At=$&&!!U.iridescenceThicknessMap,Ot=gt&&!!U.sheenColorMap,ne=gt&&!!U.sheenRoughnessMap,jt=!!U.specularMap,Gt=!!U.specularColorMap,pe=!!U.specularIntensityMap,q=Mt&&!!U.transmissionMap,wt=Mt&&!!U.thicknessMap,Pt=!!U.gradientMap,Wt=!!U.alphaMap,bt=U.alphaTest>0,St=!!U.alphaHash,$t=!!U.extensions;let he=cr;U.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(he=o.toneMapping);const Xe={shaderID:vt,shaderType:U.type,shaderName:U.name,vertexShader:ce,fragmentShader:z,defines:U.defines,customVertexShaderID:at,customFragmentShaderID:j,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&lt._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&lt.instanceColor!==null,instancingMorph:Nt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:lo,alphaToCoverage:!!U.alphaToCoverage,map:yt,matcap:It,envMap:H,envMapMode:H&&ft.mapping,envMapCubeUVHeight:W,aoMap:Ee,lightMap:qt,bumpMap:Zt,normalMap:Ut,displacementMap:y&&ie,emissiveMap:Ft,normalMapObjectSpace:Ut&&U.normalMapType===PT,normalMapTangentSpace:Ut&&U.normalMapType===zT,metalnessMap:Lt,roughnessMap:oe,anisotropy:fe,anisotropyMap:mt,clearcoat:L,clearcoatMap:Ht,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Kt,dispersion:E,iridescence:$,iridescenceMap:ee,iridescenceThicknessMap:At,sheen:gt,sheenColorMap:Ot,sheenRoughnessMap:ne,specularMap:jt,specularColorMap:Gt,specularIntensityMap:pe,transmission:Mt,transmissionMap:q,thicknessMap:wt,gradientMap:Pt,opaque:U.transparent===!1&&U.blending===io&&U.alphaToCoverage===!1,alphaMap:Wt,alphaTest:bt,alphaHash:St,combine:U.combine,mapUv:yt&&R(U.map.channel),aoMapUv:Ee&&R(U.aoMap.channel),lightMapUv:qt&&R(U.lightMap.channel),bumpMapUv:Zt&&R(U.bumpMap.channel),normalMapUv:Ut&&R(U.normalMap.channel),displacementMapUv:ie&&R(U.displacementMap.channel),emissiveMapUv:Ft&&R(U.emissiveMap.channel),metalnessMapUv:Lt&&R(U.metalnessMap.channel),roughnessMapUv:oe&&R(U.roughnessMap.channel),anisotropyMapUv:mt&&R(U.anisotropyMap.channel),clearcoatMapUv:Ht&&R(U.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&R(U.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&R(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&R(U.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&R(U.sheenColorMap.channel),sheenRoughnessMapUv:ne&&R(U.sheenRoughnessMap.channel),specularMapUv:jt&&R(U.specularMap.channel),specularColorMapUv:Gt&&R(U.specularColorMap.channel),specularIntensityMapUv:pe&&R(U.specularIntensityMap.channel),transmissionMapUv:q&&R(U.transmissionMap.channel),thicknessMapUv:wt&&R(U.thicknessMap.channel),alphaMapUv:Wt&&R(U.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Ut||fe),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!it.attributes.uv&&(yt||Wt),fog:!!ut,useFog:U.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:lt.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Et,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:yt&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===qe,decodeVideoTextureEmissive:Ft&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===qe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function x(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)C.push(G),C.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(N(C,U),w(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function N(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function w(U,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),U.push(h.mask)}function A(U){const C=b[U.type];let G;if(C){const et=Yi[C];G=db.clone(et.uniforms)}else G=U.uniforms;return G}function P(U,C){let G;for(let et=0,lt=v.length;et<lt;et++){const ut=v[et];if(ut.cacheKey===C){G=ut,++G.usedTimes;break}}return G===void 0&&(G=new BC(o,C,U,f),v.push(G)),G}function F(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function B(U){g.remove(U)}function Y(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:A,acquireProgram:P,releaseProgram:F,releaseShaderCache:B,programs:v,dispose:Y}}function VC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function kC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Cx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function wx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(p,y,S,b,R,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:b,renderOrder:p.renderOrder,z:R,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=R,x.group=M),e++,x}function h(p,y,S,b,R,M){const x=d(p,y,S,b,R,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(p,y,S,b,R,M){const x=d(p,y,S,b,R,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||kC),s.length>1&&s.sort(y||Cx),l.length>1&&l.sort(y||Cx)}function v(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:g,finish:v,sort:m}}function XC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new wx,o.set(s,[d])):l>=f.length?(d=new wx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function jC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ct,color:new We};break;case"SpotLight":i={position:new ct,direction:new ct,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ct,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ct,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[e.id]=i,i}}}function qC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let YC=0;function WC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function ZC(o){const e=new jC,i=qC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ct);const l=new ct,f=new vn,d=new vn;function h(m){let v=0,p=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,b=0,R=0,M=0,x=0,N=0,w=0,A=0,P=0,F=0,B=0;m.sort(WC);for(let U=0,C=m.length;U<C;U++){const G=m[U],et=G.color,lt=G.intensity,ut=G.distance,it=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=et.r*lt,p+=et.g*lt,y+=et.b*lt;else if(G.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(G.sh.coefficients[k],lt);B++}else if(G.isDirectionalLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ft=G.shadow,W=i.get(G);W.shadowIntensity=ft.intensity,W.shadowBias=ft.bias,W.shadowNormalBias=ft.normalBias,W.shadowRadius=ft.radius,W.shadowMapSize=ft.mapSize,s.directionalShadow[S]=W,s.directionalShadowMap[S]=it,s.directionalShadowMatrix[S]=G.shadow.matrix,N++}s.directional[S]=k,S++}else if(G.isSpotLight){const k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(et).multiplyScalar(lt),k.distance=ut,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,s.spot[R]=k;const ft=G.shadow;if(G.map&&(s.spotLightMap[P]=G.map,P++,ft.updateMatrices(G),G.castShadow&&F++),s.spotLightMatrix[R]=ft.matrix,G.castShadow){const W=i.get(G);W.shadowIntensity=ft.intensity,W.shadowBias=ft.bias,W.shadowNormalBias=ft.normalBias,W.shadowRadius=ft.radius,W.shadowMapSize=ft.mapSize,s.spotShadow[R]=W,s.spotShadowMap[R]=it,A++}R++}else if(G.isRectAreaLight){const k=e.get(G);k.color.copy(et).multiplyScalar(lt),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=k,M++}else if(G.isPointLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){const ft=G.shadow,W=i.get(G);W.shadowIntensity=ft.intensity,W.shadowBias=ft.bias,W.shadowNormalBias=ft.normalBias,W.shadowRadius=ft.radius,W.shadowMapSize=ft.mapSize,W.shadowCameraNear=ft.camera.near,W.shadowCameraFar=ft.camera.far,s.pointShadow[b]=W,s.pointShadowMap[b]=it,s.pointShadowMatrix[b]=G.shadow.matrix,w++}s.point[b]=k,b++}else if(G.isHemisphereLight){const k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(lt),k.groundColor.copy(G.groundColor).multiplyScalar(lt),s.hemi[x]=k,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=y;const Y=s.hash;(Y.directionalLength!==S||Y.pointLength!==b||Y.spotLength!==R||Y.rectAreaLength!==M||Y.hemiLength!==x||Y.numDirectionalShadows!==N||Y.numPointShadows!==w||Y.numSpotShadows!==A||Y.numSpotMaps!==P||Y.numLightProbes!==B)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=A+P-F,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=B,Y.directionalLength=S,Y.pointLength=b,Y.spotLength=R,Y.rectAreaLength=M,Y.hemiLength=x,Y.numDirectionalShadows=N,Y.numPointShadows=w,Y.numSpotShadows=A,Y.numSpotMaps=P,Y.numLightProbes=B,s.version=YC++)}function g(m,v){let p=0,y=0,S=0,b=0,R=0;const M=v.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const w=m[x];if(w.isDirectionalLight){const A=s.directional[p];A.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),p++}else if(w.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),S++}else if(w.isRectAreaLight){const A=s.rectArea[b];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),d.identity(),f.copy(w.matrixWorld),f.premultiply(M),d.extractRotation(f),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),b++}else if(w.isPointLight){const A=s.point[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),y++}else if(w.isHemisphereLight){const A=s.hemi[R];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:h,setupView:g,state:s}}function Dx(o){const e=new ZC(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function KC(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new Dx(o),e.set(l,[h])):f>=d.length?(h=new Dx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const QC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $C(o,e,i){let s=new my;const l=new He,f=new He,d=new Ye,h=new Mb({depthPacking:OT}),g=new Eb,m={},v=i.maxTextureSize,p={[ur]:Wn,[Wn]:ur,[Wi]:Wi},y=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:QC,fragmentShader:JC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const b=new $r;b.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Oi(b,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wx;let x=this.type;this.render=function(F,B,Y){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),et=o.state;et.setBlending(lr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const lt=x!==xa&&this.type===xa,ut=x===xa&&this.type!==xa;for(let it=0,k=F.length;it<k;it++){const ft=F[it],W=ft.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const vt=W.getFrameExtents();if(l.multiply(vt),f.copy(W.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/vt.x),l.x=f.x*vt.x,W.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/vt.y),l.y=f.y*vt.y,W.mapSize.y=f.y)),W.map===null||lt===!0||ut===!0){const pt=this.type!==xa?{minFilter:si,magFilter:si}:{};W.map!==null&&W.map.dispose(),W.map=new Jr(l.x,l.y,pt),W.map.texture.name=ft.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const V=W.getViewportCount();for(let pt=0;pt<V;pt++){const Et=W.getViewport(pt);d.set(f.x*Et.x,f.y*Et.y,f.x*Et.z,f.y*Et.w),et.viewport(d),W.updateMatrices(ft,pt),s=W.getFrustum(),A(B,Y,W.camera,ft,this.type)}W.isPointLightShadow!==!0&&this.type===xa&&N(W,Y),W.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(U,C,G)};function N(F,B){const Y=e.update(R);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Jr(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(B,null,Y,y,R,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(B,null,Y,S,R,null)}function w(F,B,Y,U){let C=null;const G=Y.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)C=G;else if(C=Y.isPointLight===!0?g:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const et=C.uuid,lt=B.uuid;let ut=m[et];ut===void 0&&(ut={},m[et]=ut);let it=ut[lt];it===void 0&&(it=C.clone(),ut[lt]=it,B.addEventListener("dispose",P)),C=it}if(C.visible=B.visible,C.wireframe=B.wireframe,U===xa?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:p[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,Y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const et=o.properties.get(C);et.light=Y}return C}function A(F,B,Y,U,C){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===xa)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,F.matrixWorld);const lt=e.update(F),ut=F.material;if(Array.isArray(ut)){const it=lt.groups;for(let k=0,ft=it.length;k<ft;k++){const W=it[k],vt=ut[W.materialIndex];if(vt&&vt.visible){const V=w(F,vt,U,C);F.onBeforeShadow(o,F,B,Y,lt,V,W),o.renderBufferDirect(Y,null,lt,V,F,W),F.onAfterShadow(o,F,B,Y,lt,V,W)}}}else if(ut.visible){const it=w(F,ut,U,C);F.onBeforeShadow(o,F,B,Y,lt,it,null),o.renderBufferDirect(Y,null,lt,it,F,null),F.onAfterShadow(o,F,B,Y,lt,it,null)}}const et=F.children;for(let lt=0,ut=et.length;lt<ut;lt++)A(et[lt],B,Y,U,C)}function P(F){F.target.removeEventListener("dispose",P);for(const Y in m){const U=m[Y],C=F.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const t3={[cp]:up,[fp]:pp,[dp]:mp,[ro]:hp,[up]:cp,[pp]:fp,[mp]:dp,[hp]:ro};function e3(o,e){function i(){let q=!1;const wt=new Ye;let Pt=null;const Wt=new Ye(0,0,0,0);return{setMask:function(bt){Pt!==bt&&!q&&(o.colorMask(bt,bt,bt,bt),Pt=bt)},setLocked:function(bt){q=bt},setClear:function(bt,St,$t,he,Xe){Xe===!0&&(bt*=he,St*=he,$t*=he),wt.set(bt,St,$t,he),Wt.equals(wt)===!1&&(o.clearColor(bt,St,$t,he),Wt.copy(wt))},reset:function(){q=!1,Pt=null,Wt.set(-1,0,0,0)}}}function s(){let q=!1,wt=!1,Pt=null,Wt=null,bt=null;return{setReversed:function(St){if(wt!==St){const $t=e.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),wt=St;const he=bt;bt=null,this.setClear(he)}},getReversed:function(){return wt},setTest:function(St){St?rt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(St){Pt!==St&&!q&&(o.depthMask(St),Pt=St)},setFunc:function(St){if(wt&&(St=t3[St]),Wt!==St){switch(St){case cp:o.depthFunc(o.NEVER);break;case up:o.depthFunc(o.ALWAYS);break;case fp:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case dp:o.depthFunc(o.EQUAL);break;case hp:o.depthFunc(o.GEQUAL);break;case pp:o.depthFunc(o.GREATER);break;case mp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Wt=St}},setLocked:function(St){q=St},setClear:function(St){bt!==St&&(wt&&(St=1-St),o.clearDepth(St),bt=St)},reset:function(){q=!1,Pt=null,Wt=null,bt=null,wt=!1}}}function l(){let q=!1,wt=null,Pt=null,Wt=null,bt=null,St=null,$t=null,he=null,Xe=null;return{setTest:function(Ae){q||(Ae?rt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){wt!==Ae&&!q&&(o.stencilMask(Ae),wt=Ae)},setFunc:function(Ae,en,pn){(Pt!==Ae||Wt!==en||bt!==pn)&&(o.stencilFunc(Ae,en,pn),Pt=Ae,Wt=en,bt=pn)},setOp:function(Ae,en,pn){(St!==Ae||$t!==en||he!==pn)&&(o.stencilOp(Ae,en,pn),St=Ae,$t=en,he=pn)},setLocked:function(Ae){q=Ae},setClear:function(Ae){Xe!==Ae&&(o.clearStencil(Ae),Xe=Ae)},reset:function(){q=!1,wt=null,Pt=null,Wt=null,bt=null,St=null,$t=null,he=null,Xe=null}}}const f=new i,d=new s,h=new l,g=new WeakMap,m=new WeakMap;let v={},p={},y=new WeakMap,S=[],b=null,R=!1,M=null,x=null,N=null,w=null,A=null,P=null,F=null,B=new We(0,0,0),Y=0,U=!1,C=null,G=null,et=null,lt=null,ut=null;const it=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ft=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=ft>=1):W.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=ft>=2);let vt=null,V={};const pt=o.getParameter(o.SCISSOR_BOX),Et=o.getParameter(o.VIEWPORT),ce=new Ye().fromArray(pt),z=new Ye().fromArray(Et);function at(q,wt,Pt,Wt){const bt=new Uint8Array(4),St=o.createTexture();o.bindTexture(q,St),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<Pt;$t++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Wt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(wt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return St}const j={};j[o.TEXTURE_2D]=at(o.TEXTURE_2D,o.TEXTURE_2D,1),j[o.TEXTURE_CUBE_MAP]=at(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[o.TEXTURE_2D_ARRAY]=at(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),j[o.TEXTURE_3D]=at(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),rt(o.DEPTH_TEST),d.setFunc(ro),Zt(!1),Ut(P_),rt(o.CULL_FACE),Ee(lr);function rt(q){v[q]!==!0&&(o.enable(q),v[q]=!0)}function Tt(q){v[q]!==!1&&(o.disable(q),v[q]=!1)}function Nt(q,wt){return p[q]!==wt?(o.bindFramebuffer(q,wt),p[q]=wt,q===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),q===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(q,wt){let Pt=S,Wt=!1;if(q){Pt=y.get(wt),Pt===void 0&&(Pt=[],y.set(wt,Pt));const bt=q.textures;if(Pt.length!==bt.length||Pt[0]!==o.COLOR_ATTACHMENT0){for(let St=0,$t=bt.length;St<$t;St++)Pt[St]=o.COLOR_ATTACHMENT0+St;Pt.length=bt.length,Wt=!0}}else Pt[0]!==o.BACK&&(Pt[0]=o.BACK,Wt=!0);Wt&&o.drawBuffers(Pt)}function yt(q){return b!==q?(o.useProgram(q),b=q,!0):!1}const It={[qr]:o.FUNC_ADD,[sT]:o.FUNC_SUBTRACT,[oT]:o.FUNC_REVERSE_SUBTRACT};It[lT]=o.MIN,It[cT]=o.MAX;const H={[uT]:o.ZERO,[fT]:o.ONE,[dT]:o.SRC_COLOR,[op]:o.SRC_ALPHA,[_T]:o.SRC_ALPHA_SATURATE,[gT]:o.DST_COLOR,[pT]:o.DST_ALPHA,[hT]:o.ONE_MINUS_SRC_COLOR,[lp]:o.ONE_MINUS_SRC_ALPHA,[vT]:o.ONE_MINUS_DST_COLOR,[mT]:o.ONE_MINUS_DST_ALPHA,[xT]:o.CONSTANT_COLOR,[yT]:o.ONE_MINUS_CONSTANT_COLOR,[ST]:o.CONSTANT_ALPHA,[MT]:o.ONE_MINUS_CONSTANT_ALPHA};function Ee(q,wt,Pt,Wt,bt,St,$t,he,Xe,Ae){if(q===lr){R===!0&&(Tt(o.BLEND),R=!1);return}if(R===!1&&(rt(o.BLEND),R=!0),q!==rT){if(q!==M||Ae!==U){if((x!==qr||A!==qr)&&(o.blendEquation(o.FUNC_ADD),x=qr,A=qr),Ae)switch(q){case io:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case B_:o.blendFunc(o.ONE,o.ONE);break;case I_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case F_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case io:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case B_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case I_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}N=null,w=null,P=null,F=null,B.set(0,0,0),Y=0,M=q,U=Ae}return}bt=bt||wt,St=St||Pt,$t=$t||Wt,(wt!==x||bt!==A)&&(o.blendEquationSeparate(It[wt],It[bt]),x=wt,A=bt),(Pt!==N||Wt!==w||St!==P||$t!==F)&&(o.blendFuncSeparate(H[Pt],H[Wt],H[St],H[$t]),N=Pt,w=Wt,P=St,F=$t),(he.equals(B)===!1||Xe!==Y)&&(o.blendColor(he.r,he.g,he.b,Xe),B.copy(he),Y=Xe),M=q,U=!1}function qt(q,wt){q.side===Wi?Tt(o.CULL_FACE):rt(o.CULL_FACE);let Pt=q.side===Wn;wt&&(Pt=!Pt),Zt(Pt),q.blending===io&&q.transparent===!1?Ee(lr):Ee(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),f.setMask(q.colorWrite);const Wt=q.stencilWrite;h.setTest(Wt),Wt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ft(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(q){C!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),C=q)}function Ut(q){q!==nT?(rt(o.CULL_FACE),q!==G&&(q===P_?o.cullFace(o.BACK):q===iT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),G=q}function ie(q){q!==et&&(k&&o.lineWidth(q),et=q)}function Ft(q,wt,Pt){q?(rt(o.POLYGON_OFFSET_FILL),(lt!==wt||ut!==Pt)&&(o.polygonOffset(wt,Pt),lt=wt,ut=Pt)):Tt(o.POLYGON_OFFSET_FILL)}function Lt(q){q?rt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function oe(q){q===void 0&&(q=o.TEXTURE0+it-1),vt!==q&&(o.activeTexture(q),vt=q)}function fe(q,wt,Pt){Pt===void 0&&(vt===null?Pt=o.TEXTURE0+it-1:Pt=vt);let Wt=V[Pt];Wt===void 0&&(Wt={type:void 0,texture:void 0},V[Pt]=Wt),(Wt.type!==q||Wt.texture!==wt)&&(vt!==Pt&&(o.activeTexture(Pt),vt=Pt),o.bindTexture(q,wt||j[q]),Wt.type=q,Wt.texture=wt)}function L(){const q=V[vt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(q){ce.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),ce.copy(q))}function ne(q){z.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),z.copy(q))}function jt(q,wt){let Pt=m.get(wt);Pt===void 0&&(Pt=new WeakMap,m.set(wt,Pt));let Wt=Pt.get(q);Wt===void 0&&(Wt=o.getUniformBlockIndex(wt,q.name),Pt.set(q,Wt))}function Gt(q,wt){const Wt=m.get(wt).get(q);g.get(wt)!==Wt&&(o.uniformBlockBinding(wt,Wt,q.__bindingPointIndex),g.set(wt,Wt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},vt=null,V={},p={},y=new WeakMap,S=[],b=null,R=!1,M=null,x=null,N=null,w=null,A=null,P=null,F=null,B=new We(0,0,0),Y=0,U=!1,C=null,G=null,et=null,lt=null,ut=null,ce.set(0,0,o.canvas.width,o.canvas.height),z.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:rt,disable:Tt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:yt,setBlending:Ee,setMaterial:qt,setFlipSided:Zt,setCullFace:Ut,setLineWidth:ie,setPolygonOffset:Ft,setScissorTest:Lt,activeTexture:oe,bindTexture:fe,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:ee,texImage3D:At,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:Dt,texStorage3D:Kt,texSubImage2D:gt,texSubImage3D:Mt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ht,scissor:Ot,viewport:ne,reset:pe}}function n3(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,v=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,E){return S?new OffscreenCanvas(L,E):El("canvas")}function R(L,E,$){let gt=1;const Mt=fe(L);if((Mt.width>$||Mt.height>$)&&(gt=$/Math.max(Mt.width,Mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const mt=Math.floor(gt*Mt.width),Ht=Math.floor(gt*Mt.height);p===void 0&&(p=b(mt,Ht));const Dt=E?b(mt,Ht):p;return Dt.width=mt,Dt.height=Ht,Dt.getContext("2d").drawImage(L,0,0,mt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+mt+"x"+Ht+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){o.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(L,E,$,gt,Mt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=E;if(E===o.RED&&($===o.FLOAT&&(mt=o.R32F),$===o.HALF_FLOAT&&(mt=o.R16F),$===o.UNSIGNED_BYTE&&(mt=o.R8)),E===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.R8UI),$===o.UNSIGNED_SHORT&&(mt=o.R16UI),$===o.UNSIGNED_INT&&(mt=o.R32UI),$===o.BYTE&&(mt=o.R8I),$===o.SHORT&&(mt=o.R16I),$===o.INT&&(mt=o.R32I)),E===o.RG&&($===o.FLOAT&&(mt=o.RG32F),$===o.HALF_FLOAT&&(mt=o.RG16F),$===o.UNSIGNED_BYTE&&(mt=o.RG8)),E===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RG8UI),$===o.UNSIGNED_SHORT&&(mt=o.RG16UI),$===o.UNSIGNED_INT&&(mt=o.RG32UI),$===o.BYTE&&(mt=o.RG8I),$===o.SHORT&&(mt=o.RG16I),$===o.INT&&(mt=o.RG32I)),E===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),$===o.UNSIGNED_INT&&(mt=o.RGB32UI),$===o.BYTE&&(mt=o.RGB8I),$===o.SHORT&&(mt=o.RGB16I),$===o.INT&&(mt=o.RGB32I)),E===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),$===o.UNSIGNED_INT&&(mt=o.RGBA32UI),$===o.BYTE&&(mt=o.RGBA8I),$===o.SHORT&&(mt=o.RGBA16I),$===o.INT&&(mt=o.RGBA32I)),E===o.RGB&&($===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(mt=o.R11F_G11F_B10F)),E===o.RGBA){const Ht=Mt?Ou:Oe.getTransfer(gt);$===o.FLOAT&&(mt=o.RGBA32F),$===o.HALF_FLOAT&&(mt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(mt=Ht===qe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function A(L,E){let $;return L?E===null||E===Qr||E===yl?$=o.DEPTH24_STENCIL8:E===ya?$=o.DEPTH32F_STENCIL8:E===xl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qr||E===yl?$=o.DEPTH_COMPONENT24:E===ya?$=o.DEPTH_COMPONENT32F:E===xl&&($=o.DEPTH_COMPONENT16),$}function P(L,E){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==si&&L.minFilter!==Ni?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function F(L){const E=L.target;E.removeEventListener("dispose",F),Y(E),E.isVideoTexture&&v.delete(E)}function B(L){const E=L.target;E.removeEventListener("dispose",B),C(E)}function Y(L){const E=s.get(L);if(E.__webglInit===void 0)return;const $=L.source,gt=y.get($);if(gt){const Mt=gt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(L),Object.keys(gt).length===0&&y.delete($)}s.remove(L)}function U(L){const E=s.get(L);o.deleteTexture(E.__webglTexture);const $=L.source,gt=y.get($);delete gt[E.__cacheKey],d.memory.textures--}function C(L){const E=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(E.__webglFramebuffer[gt]))for(let Mt=0;Mt<E.__webglFramebuffer[gt].length;Mt++)o.deleteFramebuffer(E.__webglFramebuffer[gt][Mt]);else o.deleteFramebuffer(E.__webglFramebuffer[gt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[gt])}else{if(Array.isArray(E.__webglFramebuffer))for(let gt=0;gt<E.__webglFramebuffer.length;gt++)o.deleteFramebuffer(E.__webglFramebuffer[gt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let gt=0;gt<E.__webglColorRenderbuffer.length;gt++)E.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[gt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=L.textures;for(let gt=0,Mt=$.length;gt<Mt;gt++){const mt=s.get($[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove($[gt])}s.remove(L)}let G=0;function et(){G=0}function lt(){const L=G;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),G+=1,L}function ut(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function it(L,E){const $=s.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const gt=L.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j($,L,E);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+E)}function k(L,E){const $=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){j($,L,E);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+E)}function ft(L,E){const $=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){j($,L,E);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+E)}function W(L,E){const $=s.get(L);if(L.version>0&&$.__version!==L.version){rt($,L,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+E)}const vt={[_l]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[_p]:o.MIRRORED_REPEAT},V={[si]:o.NEAREST,[NT]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[Th]:o.LINEAR_MIPMAP_NEAREST,[Zr]:o.LINEAR_MIPMAP_LINEAR},pt={[BT]:o.NEVER,[kT]:o.ALWAYS,[IT]:o.LESS,[ay]:o.LEQUAL,[FT]:o.EQUAL,[VT]:o.GEQUAL,[HT]:o.GREATER,[GT]:o.NOTEQUAL};function Et(L,E){if(E.type===ya&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ni||E.magFilter===Th||E.magFilter===nu||E.magFilter===Zr||E.minFilter===Ni||E.minFilter===Th||E.minFilter===nu||E.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,vt[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,vt[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,vt[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,V[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==nu&&E.minFilter!==Zr||E.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function ce(L,E){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",F));const gt=E.source;let Mt=y.get(gt);Mt===void 0&&(Mt={},y.set(gt,Mt));const mt=ut(E);if(mt!==L.__cacheKey){Mt[mt]===void 0&&(Mt[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Mt[mt].usedTimes++;const Ht=Mt[L.__cacheKey];Ht!==void 0&&(Mt[L.__cacheKey].usedTimes--,Ht.usedTimes===0&&U(E)),L.__cacheKey=mt,L.__webglTexture=Mt[mt].texture}return $}function z(L,E,$){return Math.floor(Math.floor(L/$)/E)}function at(L,E,$,gt){const mt=L.updateRanges;if(mt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,$,gt,E.data);else{mt.sort((At,Ot)=>At.start-Ot.start);let Ht=0;for(let At=1;At<mt.length;At++){const Ot=mt[Ht],ne=mt[At],jt=Ot.start+Ot.count,Gt=z(ne.start,E.width,4),pe=z(Ot.start,E.width,4);ne.start<=jt+1&&Gt===pe&&z(ne.start+ne.count-1,E.width,4)===Gt?Ot.count=Math.max(Ot.count,ne.start+ne.count-Ot.start):(++Ht,mt[Ht]=ne)}mt.length=Ht+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),ee=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let At=0,Ot=mt.length;At<Ot;At++){const ne=mt[At],jt=Math.floor(ne.start/4),Gt=Math.ceil(ne.count/4),pe=jt%E.width,q=Math.floor(jt/E.width),wt=Gt,Pt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,q),i.texSubImage2D(o.TEXTURE_2D,0,pe,q,wt,Pt,$,gt,E.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ee)}}function j(L,E,$){let gt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(gt=o.TEXTURE_3D);const Mt=ce(L,E),mt=E.source;i.bindTexture(gt,L.__webglTexture,o.TEXTURE0+$);const Ht=s.get(mt);if(mt.version!==Ht.__version||Mt===!0){i.activeTexture(o.TEXTURE0+$);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Kt=E.colorSpace===rr?null:Oe.getPrimaries(E.colorSpace),ee=E.colorSpace===rr||Dt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let At=R(E.image,!1,l.maxTextureSize);At=oe(E,At);const Ot=f.convert(E.format,E.colorSpace),ne=f.convert(E.type);let jt=w(E.internalFormat,Ot,ne,E.colorSpace,E.isVideoTexture);Et(gt,E);let Gt;const pe=E.mipmaps,q=E.isVideoTexture!==!0,wt=Ht.__version===void 0||Mt===!0,Pt=mt.dataReady,Wt=P(E,At);if(E.isDepthTexture)jt=A(E.format===Ml,E.type),wt&&(q?i.texStorage2D(o.TEXTURE_2D,1,jt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Ot,ne,null));else if(E.isDataTexture)if(pe.length>0){q&&wt&&i.texStorage2D(o.TEXTURE_2D,Wt,jt,pe[0].width,pe[0].height);for(let bt=0,St=pe.length;bt<St;bt++)Gt=pe[bt],q?Pt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Gt.width,Gt.height,Ot,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,bt,jt,Gt.width,Gt.height,0,Ot,ne,Gt.data);E.generateMipmaps=!1}else q?(wt&&i.texStorage2D(o.TEXTURE_2D,Wt,jt,At.width,At.height),Pt&&at(E,At,Ot,ne)):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Ot,ne,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){q&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,jt,pe[0].width,pe[0].height,At.depth);for(let bt=0,St=pe.length;bt<St;bt++)if(Gt=pe[bt],E.format!==Li)if(Ot!==null)if(q){if(Pt)if(E.layerUpdates.size>0){const $t=sx(Gt.width,Gt.height,E.format,E.type);for(const he of E.layerUpdates){const Xe=Gt.data.subarray(he*$t/Gt.data.BYTES_PER_ELEMENT,(he+1)*$t/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,he,Gt.width,Gt.height,1,Ot,Xe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Gt.width,Gt.height,At.depth,Ot,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,jt,Gt.width,Gt.height,At.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Pt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Gt.width,Gt.height,At.depth,Ot,ne,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,jt,Gt.width,Gt.height,At.depth,0,Ot,ne,Gt.data)}else{q&&wt&&i.texStorage2D(o.TEXTURE_2D,Wt,jt,pe[0].width,pe[0].height);for(let bt=0,St=pe.length;bt<St;bt++)Gt=pe[bt],E.format!==Li?Ot!==null?q?Pt&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Gt.width,Gt.height,Ot,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,jt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Pt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Gt.width,Gt.height,Ot,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,bt,jt,Gt.width,Gt.height,0,Ot,ne,Gt.data)}else if(E.isDataArrayTexture)if(q){if(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,jt,At.width,At.height,At.depth),Pt)if(E.layerUpdates.size>0){const bt=sx(At.width,At.height,E.format,E.type);for(const St of E.layerUpdates){const $t=At.data.subarray(St*bt/At.data.BYTES_PER_ELEMENT,(St+1)*bt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,At.width,At.height,1,Ot,ne,$t)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ot,ne,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,At.width,At.height,At.depth,0,Ot,ne,At.data);else if(E.isData3DTexture)q?(wt&&i.texStorage3D(o.TEXTURE_3D,Wt,jt,At.width,At.height,At.depth),Pt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ot,ne,At.data)):i.texImage3D(o.TEXTURE_3D,0,jt,At.width,At.height,At.depth,0,Ot,ne,At.data);else if(E.isFramebufferTexture){if(wt)if(q)i.texStorage2D(o.TEXTURE_2D,Wt,jt,At.width,At.height);else{let bt=At.width,St=At.height;for(let $t=0;$t<Wt;$t++)i.texImage2D(o.TEXTURE_2D,$t,jt,bt,St,0,Ot,ne,null),bt>>=1,St>>=1}}else if(pe.length>0){if(q&&wt){const bt=fe(pe[0]);i.texStorage2D(o.TEXTURE_2D,Wt,jt,bt.width,bt.height)}for(let bt=0,St=pe.length;bt<St;bt++)Gt=pe[bt],q?Pt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ot,ne,Gt):i.texImage2D(o.TEXTURE_2D,bt,jt,Ot,ne,Gt);E.generateMipmaps=!1}else if(q){if(wt){const bt=fe(At);i.texStorage2D(o.TEXTURE_2D,Wt,jt,bt.width,bt.height)}Pt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,ne,At)}else i.texImage2D(o.TEXTURE_2D,0,jt,Ot,ne,At);M(E)&&x(gt),Ht.__version=mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function rt(L,E,$){if(E.image.length!==6)return;const gt=ce(L,E),Mt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+$);const mt=s.get(Mt);if(Mt.version!==mt.__version||gt===!0){i.activeTexture(o.TEXTURE0+$);const Ht=Oe.getPrimaries(Oe.workingColorSpace),Dt=E.colorSpace===rr?null:Oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===rr||Ht===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const ee=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,Ot=[];for(let St=0;St<6;St++)!ee&&!At?Ot[St]=R(E.image[St],!0,l.maxCubemapSize):Ot[St]=At?E.image[St].image:E.image[St],Ot[St]=oe(E,Ot[St]);const ne=Ot[0],jt=f.convert(E.format,E.colorSpace),Gt=f.convert(E.type),pe=w(E.internalFormat,jt,Gt,E.colorSpace),q=E.isVideoTexture!==!0,wt=mt.__version===void 0||gt===!0,Pt=Mt.dataReady;let Wt=P(E,ne);Et(o.TEXTURE_CUBE_MAP,E);let bt;if(ee){q&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,pe,ne.width,ne.height);for(let St=0;St<6;St++){bt=Ot[St].mipmaps;for(let $t=0;$t<bt.length;$t++){const he=bt[$t];E.format!==Li?jt!==null?q?Pt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,0,0,he.width,he.height,jt,he.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,0,0,he.width,he.height,jt,Gt,he.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,pe,he.width,he.height,0,jt,Gt,he.data)}}}else{if(bt=E.mipmaps,q&&wt){bt.length>0&&Wt++;const St=fe(Ot[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,pe,St.width,St.height)}for(let St=0;St<6;St++)if(At){q?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ot[St].width,Ot[St].height,jt,Gt,Ot[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pe,Ot[St].width,Ot[St].height,0,jt,Gt,Ot[St].data);for(let $t=0;$t<bt.length;$t++){const Xe=bt[$t].image[St].image;q?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,0,0,Xe.width,Xe.height,jt,Gt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,pe,Xe.width,Xe.height,0,jt,Gt,Xe.data)}}else{q?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,jt,Gt,Ot[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pe,jt,Gt,Ot[St]);for(let $t=0;$t<bt.length;$t++){const he=bt[$t];q?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,0,0,jt,Gt,he.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,pe,jt,Gt,he.image[St])}}}M(E)&&x(o.TEXTURE_CUBE_MAP),mt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Tt(L,E,$,gt,Mt,mt){const Ht=f.convert($.format,$.colorSpace),Dt=f.convert($.type),Kt=w($.internalFormat,Ht,Dt,$.colorSpace),ee=s.get(E),At=s.get($);if(At.__renderTarget=E,!ee.__hasExternalTextures){const Ot=Math.max(1,E.width>>mt),ne=Math.max(1,E.height>>mt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,mt,Kt,Ot,ne,E.depth,0,Ht,Dt,null):i.texImage2D(Mt,mt,Kt,Ot,ne,0,Ht,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Ft(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Mt,At.__webglTexture,0,ie(E)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Mt,At.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(L,E,$){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const gt=E.depthTexture,Mt=gt&&gt.isDepthTexture?gt.type:null,mt=A(E.stencilBuffer,Mt),Ht=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=ie(E);Ft(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,mt,E.width,E.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,mt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,mt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ht,o.RENDERBUFFER,L)}else{const gt=E.textures;for(let Mt=0;Mt<gt.length;Mt++){const mt=gt[Mt],Ht=f.convert(mt.format,mt.colorSpace),Dt=f.convert(mt.type),Kt=w(mt.internalFormat,Ht,Dt,mt.colorSpace),ee=ie(E);$&&Ft(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Kt,E.width,E.height):Ft(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(E.depthTexture);gt.__renderTarget=E,(!gt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),it(E.depthTexture,0);const Mt=gt.__webglTexture,mt=ie(E);if(E.depthTexture.format===Sl)Ft(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(E.depthTexture.format===Ml)Ft(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function yt(L){const E=s.get(L),$=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const gt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),gt){const Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,gt.removeEventListener("dispose",Mt)};gt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=gt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const gt=L.texture.mipmaps;gt&&gt.length>0?Ct(E.__webglFramebuffer[0],L):Ct(E.__webglFramebuffer,L)}else if($){E.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[gt]),E.__webglDepthbuffer[gt]===void 0)E.__webglDepthbuffer[gt]=o.createRenderbuffer(),Nt(E.__webglDepthbuffer[gt],L,!1);else{const Mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}else{const gt=L.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Nt(E.__webglDepthbuffer,L,!1);else{const Mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function It(L,E,$){const gt=s.get(L);E!==void 0&&Tt(gt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&yt(L)}function H(L){const E=L.texture,$=s.get(L),gt=s.get(E);L.addEventListener("dispose",B);const Mt=L.textures,mt=L.isWebGLCubeRenderTarget===!0,Ht=Mt.length>1;if(Ht||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=E.version,d.memory.textures++),mt){$.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[Dt]=[];for(let Kt=0;Kt<E.mipmaps.length;Kt++)$.__webglFramebuffer[Dt][Kt]=o.createFramebuffer()}else $.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)$.__webglFramebuffer[Dt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Ht)for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const ee=s.get(Mt[Dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Ft(L)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Kt=Mt[Dt];$.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt]);const ee=f.convert(Kt.format,Kt.colorSpace),At=f.convert(Kt.type),Ot=w(Kt.internalFormat,ee,At,Kt.colorSpace,L.isXRRenderTarget===!0),ne=ie(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Ot,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt($.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Et(o.TEXTURE_CUBE_MAP,E);for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Tt($.__webglFramebuffer[Dt][Kt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Kt);else Tt($.__webglFramebuffer[Dt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(E)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ht){for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const ee=Mt[Dt],At=s.get(ee);let Ot=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ot=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,At.__webglTexture),Et(Ot,ee),Tt($.__webglFramebuffer,L,ee,o.COLOR_ATTACHMENT0+Dt,Ot,0),M(ee)&&x(Ot)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,gt.__webglTexture),Et(Dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)Tt($.__webglFramebuffer[Kt],L,E,o.COLOR_ATTACHMENT0,Dt,Kt);else Tt($.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,Dt,0);M(E)&&x(Dt),i.unbindTexture()}L.depthBuffer&&yt(L)}function Ee(L){const E=L.textures;for(let $=0,gt=E.length;$<gt;$++){const Mt=E[$];if(M(Mt)){const mt=N(L),Ht=s.get(Mt).__webglTexture;i.bindTexture(mt,Ht),x(mt),i.unbindTexture()}}}const qt=[],Zt=[];function Ut(L){if(L.samples>0){if(Ft(L)===!1){const E=L.textures,$=L.width,gt=L.height;let Mt=o.COLOR_BUFFER_BIT;const mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=s.get(L),Dt=E.length>1;if(Dt)for(let ee=0;ee<E.length;ee++)i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Kt=L.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let ee=0;ee<E.length;ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[ee]);const At=s.get(E[ee]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,$,gt,0,0,$,gt,Mt,o.NEAREST),g===!0&&(qt.length=0,Zt.length=0,qt.push(o.COLOR_ATTACHMENT0+ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(qt.push(mt),Zt.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Zt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,qt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let ee=0;ee<E.length;ee++){i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[ee]);const At=s.get(E[ee]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&g){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ie(L){return Math.min(l.maxSamples,L.samples)}function Ft(L){const E=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(L){const E=d.render.frame;v.get(L)!==E&&(v.set(L,E),L.update())}function oe(L,E){const $=L.colorSpace,gt=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==lo&&$!==rr&&(Oe.getTransfer($)===qe?(gt!==Li||Mt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=et,this.setTexture2D=it,this.setTexture2DArray=k,this.setTexture3D=ft,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ft}function i3(o,e){function i(s,l=rr){let f;const d=Oe.getTransfer(l);if(s===Ma)return o.UNSIGNED_BYTE;if(s===nm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===im)return o.UNSIGNED_SHORT_5_5_5_1;if(s===$x)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ty)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Qx)return o.BYTE;if(s===Jx)return o.SHORT;if(s===xl)return o.UNSIGNED_SHORT;if(s===em)return o.INT;if(s===Qr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Rl)return o.HALF_FLOAT;if(s===ey)return o.ALPHA;if(s===ny)return o.RGB;if(s===Li)return o.RGBA;if(s===Sl)return o.DEPTH_COMPONENT;if(s===Ml)return o.DEPTH_STENCIL;if(s===am)return o.RED;if(s===rm)return o.RED_INTEGER;if(s===iy)return o.RG;if(s===sm)return o.RG_INTEGER;if(s===om)return o.RGBA_INTEGER;if(s===Tu||s===bu||s===Au||s===Ru)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Tu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Tu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Au)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ru)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===xp||s===yp||s===Sp||s===Mp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===xp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ep||s===Tp||s===bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Ep||s===Tp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp||s===Pp||s===Bp||s===Ip||s===Fp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===zp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Pp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ip)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Fp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hp||s===Gp||s===Vp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Hp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Gp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Vp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===kp||s===Xp||s===jp||s===qp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===kp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Xp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===jp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===qp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===yl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class s3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new vy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Qi({vertexShader:a3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new fo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o3 extends uo{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",g=1,m=null,v=null,p=null,y=null,S=null,b=null;const R=typeof XRWebGLBinding<"u",M=new s3,x={},N=i.getContextAttributes();let w=null,A=null;const P=[],F=[],B=new He;let Y=null;const U=new Di;U.viewport=new Ye;const C=new Di;C.viewport=new Ye;const G=[U,C],et=new Cb;let lt=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=P[j];return rt===void 0&&(rt=new Yh,P[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=P[j];return rt===void 0&&(rt=new Yh,P[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=P[j];return rt===void 0&&(rt=new Yh,P[j]=rt),rt.getHandSpace()};function it(j){const rt=F.indexOf(j.inputSource);if(rt===-1)return;const Tt=P[rt];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,m||d),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ft);for(let j=0;j<P.length;j++){const rt=F[j];rt!==null&&(F[j]=null,P[j].disconnect(rt))}lt=null,ut=null,M.reset();for(const j in x)delete x[j];e.setRenderTarget(w),S=null,y=null,p=null,l=null,A=null,at.stop(),s.isPresenting=!1,e.setPixelRatio(Y),e.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){f=j,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){h=j,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(j){m=j},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(j){if(l=j,l!==null){if(w=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ft),N.xrCompatible!==!0&&await i.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(B),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,Ct=null;N.depth&&(Ct=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=N.stencil?Ml:Sl,Nt=N.stencil?yl:Qr);const yt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(yt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new Jr(y.textureWidth,y.textureHeight,{format:Li,type:Ma,depthTexture:new gy(y.textureWidth,y.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Tt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new Jr(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await l.requestReferenceSpace(h),at.setContext(l),at.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(j){for(let rt=0;rt<j.removed.length;rt++){const Tt=j.removed[rt],Nt=F.indexOf(Tt);Nt>=0&&(F[Nt]=null,P[Nt].disconnect(Tt))}for(let rt=0;rt<j.added.length;rt++){const Tt=j.added[rt];let Nt=F.indexOf(Tt);if(Nt===-1){for(let yt=0;yt<P.length;yt++)if(yt>=F.length){F.push(Tt),Nt=yt;break}else if(F[yt]===null){F[yt]=Tt,Nt=yt;break}if(Nt===-1)break}const Ct=P[Nt];Ct&&Ct.connect(Tt)}}const W=new ct,vt=new ct;function V(j,rt,Tt){W.setFromMatrixPosition(rt.matrixWorld),vt.setFromMatrixPosition(Tt.matrixWorld);const Nt=W.distanceTo(vt),Ct=rt.projectionMatrix.elements,yt=Tt.projectionMatrix.elements,It=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),Ee=(Ct[9]+1)/Ct[5],qt=(Ct[9]-1)/Ct[5],Zt=(Ct[8]-1)/Ct[0],Ut=(yt[8]+1)/yt[0],ie=It*Zt,Ft=It*Ut,Lt=Nt/(-Zt+Ut),oe=Lt*-Zt;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(oe),j.translateZ(Lt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ct[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const fe=It+Lt,L=H+Lt,E=ie-oe,$=Ft+(Nt-oe),gt=Ee*H/L*fe,Mt=qt*H/L*fe;j.projectionMatrix.makePerspective(E,$,gt,Mt,fe,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(l===null)return;let rt=j.near,Tt=j.far;M.texture!==null&&(M.depthNear>0&&(rt=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),et.near=C.near=U.near=rt,et.far=C.far=U.far=Tt,(lt!==et.near||ut!==et.far)&&(l.updateRenderState({depthNear:et.near,depthFar:et.far}),lt=et.near,ut=et.far),et.layers.mask=j.layers.mask|6,U.layers.mask=et.layers.mask&3,C.layers.mask=et.layers.mask&5;const Nt=j.parent,Ct=et.cameras;pt(et,Nt);for(let yt=0;yt<Ct.length;yt++)pt(Ct[yt],Nt);Ct.length===2?V(et,U,C):et.projectionMatrix.copy(U.projectionMatrix),Et(j,et,Nt)};function Et(j,rt,Tt){Tt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Yp*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(j){g=j,y!==null&&(y.fixedFoveation=j),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=j)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(et)},this.getCameraTexture=function(j){return x[j]};let ce=null;function z(j,rt){if(v=rt.getViewerPose(m||d),b=rt,v!==null){const Tt=v.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Nt=!1;Tt.length!==et.cameras.length&&(et.cameras.length=0,Nt=!0);for(let H=0;H<Tt.length;H++){const Ee=Tt[H];let qt=null;if(S!==null)qt=S.getViewport(Ee);else{const Ut=p.getViewSubImage(y,Ee);qt=Ut.viewport,H===0&&(e.setRenderTargetTextures(A,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(A))}let Zt=G[H];Zt===void 0&&(Zt=new Di,Zt.layers.enable(H),Zt.viewport=new Ye,G[H]=Zt),Zt.matrix.fromArray(Ee.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Ee.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(qt.x,qt.y,qt.width,qt.height),H===0&&(et.matrix.copy(Zt.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),Nt===!0&&et.cameras.push(Zt)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const H=p.getDepthInformation(Tt[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Ct&&Ct.includes("camera-access")&&R){e.state.unbindTexture(),p=s.getBinding();for(let H=0;H<Tt.length;H++){const Ee=Tt[H].camera;if(Ee){let qt=x[Ee];qt||(qt=new vy,x[Ee]=qt);const Zt=p.getCameraImage(Ee);qt.sourceTexture=Zt}}}}for(let Tt=0;Tt<P.length;Tt++){const Nt=F[Tt],Ct=P[Tt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,rt,m||d)}ce&&ce(j,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),b=null}const at=new xy;at.setAnimationLoop(z),this.setAnimationLoop=function(j){ce=j},this.dispose=function(){}}}const Vr=new Ea,l3=new vn;function c3(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,dy(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,N,w,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(M,x):x.isMeshToonMaterial?(f(M,x),p(M,x)):x.isMeshPhongMaterial?(f(M,x),v(M,x)):x.isMeshStandardMaterial?(f(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,A)):x.isMeshMatcapMaterial?(f(M,x),b(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),R(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?g(M,x,N,w):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Wn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Wn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const N=e.get(x),w=N.envMap,A=N.envMapRotation;w&&(M.envMap.value=w,Vr.copy(A),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),M.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(Vr)),M.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,N,w){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*N,M.scale.value=w*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,N){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const N=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function u3(o,e,i,s){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(N,w){const A=w.program;s.uniformBlockBinding(N,A)}function m(N,w){let A=l[N.id];A===void 0&&(b(N),A=v(N),l[N.id]=A,N.addEventListener("dispose",M));const P=w.program;s.updateUBOMapping(N,P);const F=e.render.frame;f[N.id]!==F&&(y(N),f[N.id]=F)}function v(N){const w=p();N.__bindingPointIndex=w;const A=o.createBuffer(),P=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,P,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,A),A}function p(){for(let N=0;N<h;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const w=l[N.id],A=N.uniforms,P=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let F=0,B=A.length;F<B;F++){const Y=Array.isArray(A[F])?A[F]:[A[F]];for(let U=0,C=Y.length;U<C;U++){const G=Y[U];if(S(G,F,U,P)===!0){const et=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value];let ut=0;for(let it=0;it<lt.length;it++){const k=lt[it],ft=R(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,et+ut,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,ut),ut+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(N,w,A,P){const F=N.value,B=w+"_"+A;if(P[B]===void 0)return typeof F=="number"||typeof F=="boolean"?P[B]=F:P[B]=F.clone(),!0;{const Y=P[B];if(typeof F=="number"||typeof F=="boolean"){if(Y!==F)return P[B]=F,!0}else if(Y.equals(F)===!1)return Y.copy(F),!0}return!1}function b(N){const w=N.uniforms;let A=0;const P=16;for(let B=0,Y=w.length;B<Y;B++){const U=Array.isArray(w[B])?w[B]:[w[B]];for(let C=0,G=U.length;C<G;C++){const et=U[C],lt=Array.isArray(et.value)?et.value:[et.value];for(let ut=0,it=lt.length;ut<it;ut++){const k=lt[ut],ft=R(k),W=A%P,vt=W%ft.boundary,V=W+vt;A+=vt,V!==0&&P-V<ft.storage&&(A+=P-V),et.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=A,A+=ft.storage}}}const F=A%P;return F>0&&(A+=P-F),N.__size=A,N.__cache={},this}function R(N){const w={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(w.boundary=4,w.storage=4):N.isVector2?(w.boundary=8,w.storage=8):N.isVector3||N.isColor?(w.boundary=16,w.storage=12):N.isVector4?(w.boundary=16,w.storage=16):N.isMatrix3?(w.boundary=48,w.storage=48):N.isMatrix4?(w.boundary=64,w.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),w}function M(N){const w=N.target;w.removeEventListener("dispose",M);const A=d.indexOf(w.__bindingPointIndex);d.splice(A,1),o.deleteBuffer(l[w.id]),delete l[w.id],delete f[w.id]}function x(){for(const N in l)o.deleteBuffer(l[N]);d=[],l={},f={}}return{bind:g,update:m,dispose:x}}class f3{constructor(e={}){const{canvas:i=jT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const b=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const N=[],w=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1;this._outputColorSpace=xi;let F=0,B=0,Y=null,U=-1,C=null;const G=new Ye,et=new Ye;let lt=null;const ut=new We(0);let it=0,k=i.width,ft=i.height,W=1,vt=null,V=null;const pt=new Ye(0,0,k,ft),Et=new Ye(0,0,k,ft);let ce=!1;const z=new my;let at=!1,j=!1;const rt=new vn,Tt=new ct,Nt=new Ye,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function It(){return Y===null?W:1}let H=s;function Ee(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${tm}`),i.addEventListener("webglcontextlost",Pt,!1),i.addEventListener("webglcontextrestored",Wt,!1),i.addEventListener("webglcontextcreationerror",bt,!1),H===null){const J="webgl2";if(H=Ee(J,D),H===null)throw Ee(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let qt,Zt,Ut,ie,Ft,Lt,oe,fe,L,E,$,gt,Mt,mt,Ht,Dt,Kt,ee,At,Ot,ne,jt,Gt,pe;function q(){qt=new SR(H),qt.init(),jt=new i3(H,qt),Zt=new pR(H,qt,e,jt),Ut=new e3(H,qt),Zt.reversedDepthBuffer&&y&&Ut.buffers.depth.setReversed(!0),ie=new TR(H),Ft=new VC,Lt=new n3(H,qt,Ut,Ft,Zt,jt,ie),oe=new gR(A),fe=new yR(A),L=new Db(H),Gt=new dR(H,L),E=new MR(H,L,ie,Gt),$=new AR(H,E,L,ie),At=new bR(H,Zt,Lt),Dt=new mR(Ft),gt=new GC(A,oe,fe,qt,Zt,Gt,Dt),Mt=new c3(A,Ft),mt=new XC,Ht=new KC(qt),ee=new fR(A,oe,fe,Ut,$,S,g),Kt=new $C(A,$,Zt),pe=new u3(H,ie,Zt,Ut),Ot=new hR(H,qt,ie),ne=new ER(H,qt,ie),ie.programs=gt.programs,A.capabilities=Zt,A.extensions=qt,A.properties=Ft,A.renderLists=mt,A.shadowMap=Kt,A.state=Ut,A.info=ie}q();const wt=new o3(A,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=qt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=qt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(D){D!==void 0&&(W=D,this.setSize(k,ft,!1))},this.getSize=function(D){return D.set(k,ft)},this.setSize=function(D,J,dt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,ft=J,i.width=Math.floor(D*W),i.height=Math.floor(J*W),dt===!0&&(i.style.width=D+"px",i.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(k*W,ft*W).floor()},this.setDrawingBufferSize=function(D,J,dt){k=D,ft=J,W=dt,i.width=Math.floor(D*dt),i.height=Math.floor(J*dt),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(pt)},this.setViewport=function(D,J,dt,ht){D.isVector4?pt.set(D.x,D.y,D.z,D.w):pt.set(D,J,dt,ht),Ut.viewport(G.copy(pt).multiplyScalar(W).round())},this.getScissor=function(D){return D.copy(Et)},this.setScissor=function(D,J,dt,ht){D.isVector4?Et.set(D.x,D.y,D.z,D.w):Et.set(D,J,dt,ht),Ut.scissor(et.copy(Et).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(D){Ut.setScissorTest(ce=D)},this.setOpaqueSort=function(D){vt=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,dt=!0){let ht=0;if(D){let tt=!1;if(Y!==null){const Rt=Y.texture.format;tt=Rt===om||Rt===sm||Rt===rm}if(tt){const Rt=Y.texture.type,Vt=Rt===Ma||Rt===Qr||Rt===xl||Rt===yl||Rt===nm||Rt===im,Xt=ee.getClearColor(),zt=ee.getClearAlpha(),Qt=Xt.r,le=Xt.g,re=Xt.b;Vt?(b[0]=Qt,b[1]=le,b[2]=re,b[3]=zt,H.clearBufferuiv(H.COLOR,0,b)):(R[0]=Qt,R[1]=le,R[2]=re,R[3]=zt,H.clearBufferiv(H.COLOR,0,R))}else ht|=H.COLOR_BUFFER_BIT}J&&(ht|=H.DEPTH_BUFFER_BIT),dt&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Pt,!1),i.removeEventListener("webglcontextrestored",Wt,!1),i.removeEventListener("webglcontextcreationerror",bt,!1),ee.dispose(),mt.dispose(),Ht.dispose(),Ft.dispose(),oe.dispose(),fe.dispose(),$.dispose(),Gt.dispose(),pe.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pn),wt.removeEventListener("sessionend",Dn),Ji.stop()};function Pt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const D=ie.autoReset,J=Kt.enabled,dt=Kt.autoUpdate,ht=Kt.needsUpdate,tt=Kt.type;q(),ie.autoReset=D,Kt.enabled=J,Kt.autoUpdate=dt,Kt.needsUpdate=ht,Kt.type=tt}function bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function St(D){const J=D.target;J.removeEventListener("dispose",St),$t(J)}function $t(D){he(D),Ft.remove(D)}function he(D){const J=Ft.get(D).programs;J!==void 0&&(J.forEach(function(dt){gt.releaseProgram(dt)}),D.isShaderMaterial&&gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,dt,ht,tt,Rt){J===null&&(J=Ct);const Vt=tt.isMesh&&tt.matrixWorld.determinant()<0,Xt=Ll(D,J,dt,ht,tt);Ut.setMaterial(ht,Vt);let zt=dt.index,Qt=1;if(ht.wireframe===!0){if(zt=E.getWireframeAttribute(dt),zt===void 0)return;Qt=2}const le=dt.drawRange,re=dt.attributes.position;let Me=le.start*Qt,Ie=(le.start+le.count)*Qt;Rt!==null&&(Me=Math.max(Me,Rt.start*Qt),Ie=Math.min(Ie,(Rt.start+Rt.count)*Qt)),zt!==null?(Me=Math.max(Me,0),Ie=Math.min(Ie,zt.count)):re!=null&&(Me=Math.max(Me,0),Ie=Math.min(Ie,re.count));const $e=Ie-Me;if($e<0||$e===1/0)return;Gt.setup(tt,ht,Xt,dt,zt);let ze,Ue=Ot;if(zt!==null&&(ze=L.get(zt),Ue=ne,Ue.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(Ut.setLineWidth(ht.wireframeLinewidth*It()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(tt.isLine){let se=ht.linewidth;se===void 0&&(se=1),Ut.setLineWidth(se*It()),tt.isLineSegments?Ue.setMode(H.LINES):tt.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else tt.isPoints?Ue.setMode(H.POINTS):tt.isSprite&&Ue.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Tl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const se=tt._multiDrawStarts,Pe=tt._multiDrawCounts,ye=tt._multiDrawCount,mn=zt?L.get(zt).bytesPerElement:1,Zn=Ft.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<ye;Ne++)Zn.setValue(H,"_gl_DrawID",Ne),Ue.render(se[Ne]/mn,Pe[Ne])}else if(tt.isInstancedMesh)Ue.renderInstances(Me,$e,tt.count);else if(dt.isInstancedBufferGeometry){const se=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Pe=Math.min(dt.instanceCount,se);Ue.renderInstances(Me,$e,Pe)}else Ue.render(Me,$e)};function Xe(D,J,dt){D.transparent===!0&&D.side===Wi&&D.forceSinglePass===!1?(D.side=Wn,D.needsUpdate=!0,li(D,J,dt),D.side=ur,D.needsUpdate=!0,li(D,J,dt),D.side=Wi):li(D,J,dt)}this.compile=function(D,J,dt=null){dt===null&&(dt=D),x=Ht.get(dt),x.init(J),w.push(x),dt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),D!==dt&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ht=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Vt=0;Vt<Rt.length;Vt++){const Xt=Rt[Vt];Xe(Xt,dt,tt),ht.add(Xt)}else Xe(Rt,dt,tt),ht.add(Rt)}),x=w.pop(),ht},this.compileAsync=function(D,J,dt=null){const ht=this.compile(D,J,dt);return new Promise(tt=>{function Rt(){if(ht.forEach(function(Vt){Ft.get(Vt).currentProgram.isReady()&&ht.delete(Vt)}),ht.size===0){tt(D);return}setTimeout(Rt,10)}qt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ae=null;function en(D){Ae&&Ae(D)}function pn(){Ji.stop()}function Dn(){Ji.start()}const Ji=new xy;Ji.setAnimationLoop(en),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(D){Ae=D,wt.setAnimationLoop(D),D===null?Ji.stop():Ji.start()},wt.addEventListener("sessionstart",pn),wt.addEventListener("sessionend",Dn),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(J),J=wt.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,J,Y),x=Ht.get(D,w.length),x.init(J),w.push(x),rt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z.setFromProjectionMatrix(rt,Zi,J.reversedDepth),j=this.localClippingEnabled,at=Dt.init(this.clippingPlanes,j),M=mt.get(D,N.length),M.init(),N.push(M),wt.enabled===!0&&wt.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&po(Rt,J,-1/0,A.sortObjects)}po(D,J,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(vt,V),yt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,yt&&ee.addToRenderList(M,D),this.info.render.frame++,at===!0&&Dt.beginShadows();const dt=x.state.shadowsArray;Kt.render(dt,D,J),at===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(x.setupLights(),J.isArrayCamera){const Rt=J.cameras;if(tt.length>0)for(let Vt=0,Xt=Rt.length;Vt<Xt;Vt++){const zt=Rt[Vt];hr(ht,tt,D,zt)}yt&&ee.render(D);for(let Vt=0,Xt=Rt.length;Vt<Xt;Vt++){const zt=Rt[Vt];Nl(M,D,zt,zt.viewport)}}else tt.length>0&&hr(ht,tt,D,J),yt&&ee.render(D),Nl(M,D,J);Y!==null&&B===0&&(Lt.updateMultisampleRenderTarget(Y),Lt.updateRenderTargetMipmap(Y)),D.isScene===!0&&D.onAfterRender(A,D,J),Gt.resetDefaultState(),U=-1,C=null,w.pop(),w.length>0?(x=w[w.length-1],at===!0&&Dt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function po(D,J,dt,ht){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)dt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||z.intersectsSprite(D)){ht&&Nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);const Vt=$.update(D),Xt=D.material;Xt.visible&&M.push(D,Vt,Xt,dt,Nt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||z.intersectsObject(D))){const Vt=$.update(D),Xt=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Nt.copy(D.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Nt.copy(Vt.boundingSphere.center)),Nt.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(Xt)){const zt=Vt.groups;for(let Qt=0,le=zt.length;Qt<le;Qt++){const re=zt[Qt],Me=Xt[re.materialIndex];Me&&Me.visible&&M.push(D,Vt,Me,dt,Nt.z,re)}}else Xt.visible&&M.push(D,Vt,Xt,dt,Nt.z,null)}}const Rt=D.children;for(let Vt=0,Xt=Rt.length;Vt<Xt;Vt++)po(Rt[Vt],J,dt,ht)}function Nl(D,J,dt,ht){const tt=D.opaque,Rt=D.transmissive,Vt=D.transparent;x.setupLightsView(dt),at===!0&&Dt.setGlobalState(A.clippingPlanes,dt),ht&&Ut.viewport(G.copy(ht)),tt.length>0&&$i(tt,J,dt),Rt.length>0&&$i(Rt,J,dt),Vt.length>0&&$i(Vt,J,dt),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function hr(D,J,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ht.id]===void 0&&(x.state.transmissionRenderTarget[ht.id]=new Jr(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Rl:Ma,minFilter:Zr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Rt=x.state.transmissionRenderTarget[ht.id],Vt=ht.viewport||G;Rt.setSize(Vt.z*A.transmissionResolutionScale,Vt.w*A.transmissionResolutionScale);const Xt=A.getRenderTarget(),zt=A.getActiveCubeFace(),Qt=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(ut),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),yt&&ee.render(dt);const le=A.toneMapping;A.toneMapping=cr;const re=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),x.setupLightsView(ht),at===!0&&Dt.setGlobalState(A.clippingPlanes,ht),$i(D,dt,ht),Lt.updateMultisampleRenderTarget(Rt),Lt.updateRenderTargetMipmap(Rt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ie=0,$e=J.length;Ie<$e;Ie++){const ze=J[Ie],Ue=ze.object,se=ze.geometry,Pe=ze.material,ye=ze.group;if(Pe.side===Wi&&Ue.layers.test(ht.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,pr(Ue,dt,ht,se,Pe,ye),Pe.side=mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(Lt.updateMultisampleRenderTarget(Rt),Lt.updateRenderTargetMipmap(Rt))}A.setRenderTarget(Xt,zt,Qt),A.setClearColor(ut,it),re!==void 0&&(ht.viewport=re),A.toneMapping=le}function $i(D,J,dt){const ht=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,Rt=D.length;tt<Rt;tt++){const Vt=D[tt],Xt=Vt.object,zt=Vt.geometry,Qt=Vt.group;let le=Vt.material;le.allowOverride===!0&&ht!==null&&(le=ht),Xt.layers.test(dt.layers)&&pr(Xt,J,dt,zt,le,Qt)}}function pr(D,J,dt,ht,tt,Rt){D.onBeforeRender(A,J,dt,ht,tt,Rt),D.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(A,J,dt,ht,D,Rt),tt.transparent===!0&&tt.side===Wi&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,D,Rt),tt.side=ur,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,D,Rt),tt.side=Wi):A.renderBufferDirect(dt,J,ht,tt,D,Rt),D.onAfterRender(A,J,dt,ht,tt,Rt)}function li(D,J,dt){J.isScene!==!0&&(J=Ct);const ht=Ft.get(D),tt=x.state.lights,Rt=x.state.shadowsArray,Vt=tt.state.version,Xt=gt.getParameters(D,tt.state,Rt,J,dt),zt=gt.getProgramCacheKey(Xt);let Qt=ht.programs;ht.environment=D.isMeshStandardMaterial?J.environment:null,ht.fog=J.fog,ht.envMap=(D.isMeshStandardMaterial?fe:oe).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,Qt===void 0&&(D.addEventListener("dispose",St),Qt=new Map,ht.programs=Qt);let le=Qt.get(zt);if(le!==void 0){if(ht.currentProgram===le&&ht.lightsStateVersion===Vt)return Ta(D,Xt),le}else Xt.uniforms=gt.getUniforms(D),D.onBeforeCompile(Xt,A),le=gt.acquireProgram(Xt,zt),Qt.set(zt,le),ht.uniforms=Xt.uniforms;const re=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=Dt.uniform),Ta(D,Xt),ht.needsLights=Ol(D),ht.lightsStateVersion=Vt,ht.needsLights&&(re.ambientLightColor.value=tt.state.ambient,re.lightProbe.value=tt.state.probe,re.directionalLights.value=tt.state.directional,re.directionalLightShadows.value=tt.state.directionalShadow,re.spotLights.value=tt.state.spot,re.spotLightShadows.value=tt.state.spotShadow,re.rectAreaLights.value=tt.state.rectArea,re.ltc_1.value=tt.state.rectAreaLTC1,re.ltc_2.value=tt.state.rectAreaLTC2,re.pointLights.value=tt.state.point,re.pointLightShadows.value=tt.state.pointShadow,re.hemisphereLights.value=tt.state.hemi,re.directionalShadowMap.value=tt.state.directionalShadowMap,re.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,re.spotShadowMap.value=tt.state.spotShadowMap,re.spotLightMatrix.value=tt.state.spotLightMatrix,re.spotLightMap.value=tt.state.spotLightMap,re.pointShadowMap.value=tt.state.pointShadowMap,re.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=le,ht.uniformsList=null,le}function mr(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=Cu.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ta(D,J){const dt=Ft.get(D);dt.outputColorSpace=J.outputColorSpace,dt.batching=J.batching,dt.batchingColor=J.batchingColor,dt.instancing=J.instancing,dt.instancingColor=J.instancingColor,dt.instancingMorph=J.instancingMorph,dt.skinning=J.skinning,dt.morphTargets=J.morphTargets,dt.morphNormals=J.morphNormals,dt.morphColors=J.morphColors,dt.morphTargetsCount=J.morphTargetsCount,dt.numClippingPlanes=J.numClippingPlanes,dt.numIntersection=J.numClipIntersection,dt.vertexAlphas=J.vertexAlphas,dt.vertexTangents=J.vertexTangents,dt.toneMapping=J.toneMapping}function Ll(D,J,dt,ht,tt){J.isScene!==!0&&(J=Ct),Lt.resetTextureUnits();const Rt=J.fog,Vt=ht.isMeshStandardMaterial?J.environment:null,Xt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:lo,zt=(ht.isMeshStandardMaterial?fe:oe).get(ht.envMap||Vt),Qt=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,le=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),re=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Ie=!!dt.morphAttributes.color;let $e=cr;ht.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&($e=A.toneMapping);const ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,se=Ft.get(ht),Pe=x.state.lights;if(at===!0&&(j===!0||D!==C)){const an=D===C&&ht.id===U;Dt.setState(ht,D,an)}let ye=!1;ht.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Pe.state.version||se.outputColorSpace!==Xt||tt.isBatchedMesh&&se.batching===!1||!tt.isBatchedMesh&&se.batching===!0||tt.isBatchedMesh&&se.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&se.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&se.instancing===!1||!tt.isInstancedMesh&&se.instancing===!0||tt.isSkinnedMesh&&se.skinning===!1||!tt.isSkinnedMesh&&se.skinning===!0||tt.isInstancedMesh&&se.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&se.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&se.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&se.instancingMorph===!1&&tt.morphTexture!==null||se.envMap!==zt||ht.fog===!0&&se.fog!==Rt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Dt.numPlanes||se.numIntersection!==Dt.numIntersection)||se.vertexAlphas!==Qt||se.vertexTangents!==le||se.morphTargets!==re||se.morphNormals!==Me||se.morphColors!==Ie||se.toneMapping!==$e||se.morphTargetsCount!==Ue)&&(ye=!0):(ye=!0,se.__version=ht.version);let mn=se.currentProgram;ye===!0&&(mn=li(ht,J,tt));let Zn=!1,Ne=!1,ba=!1;const Ke=mn.getUniforms(),Pn=se.uniforms;if(Ut.useProgram(mn.program)&&(Zn=!0,Ne=!0,ba=!0),ht.id!==U&&(U=ht.id,Ne=!0),Zn||C!==D){Ut.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ke.setValue(H,"projectionMatrix",D.projectionMatrix),Ke.setValue(H,"viewMatrix",D.matrixWorldInverse);const Un=Ke.map.cameraPosition;Un!==void 0&&Un.setValue(H,Tt.setFromMatrixPosition(D.matrixWorld)),Zt.logarithmicDepthBuffer&&Ke.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ke.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,Ne=!0,ba=!0)}if(tt.isSkinnedMesh){Ke.setOptional(H,tt,"bindMatrix"),Ke.setOptional(H,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ke.setValue(H,"boneTexture",an.boneTexture,Lt))}tt.isBatchedMesh&&(Ke.setOptional(H,tt,"batchingTexture"),Ke.setValue(H,"batchingTexture",tt._matricesTexture,Lt),Ke.setOptional(H,tt,"batchingIdTexture"),Ke.setValue(H,"batchingIdTexture",tt._indirectTexture,Lt),Ke.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ke.setValue(H,"batchingColorTexture",tt._colorsTexture,Lt));const ln=dt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&At.update(tt,dt,mn),(Ne||se.receiveShadow!==tt.receiveShadow)&&(se.receiveShadow=tt.receiveShadow,Ke.setValue(H,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Pn.envMap.value=zt,Pn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&J.environment!==null&&(Pn.envMapIntensity.value=J.environmentIntensity),Ne&&(Ke.setValue(H,"toneMappingExposure",A.toneMappingExposure),se.needsLights&&Xu(Pn,ba),Rt&&ht.fog===!0&&Mt.refreshFogUniforms(Pn,Rt),Mt.refreshMaterialUniforms(Pn,ht,W,ft,x.state.transmissionRenderTarget[D.id]),Cu.upload(H,mr(se),Pn,Lt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Cu.upload(H,mr(se),Pn,Lt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ke.setValue(H,"center",tt.center),Ke.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Ke.setValue(H,"normalMatrix",tt.normalMatrix),Ke.setValue(H,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const an=ht.uniformsGroups;for(let Un=0,ts=an.length;Un<ts;Un++){const zi=an[Un];pe.update(zi,mn),pe.bind(zi,mn)}}return mn}function Xu(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ol(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(D,J,dt){const ht=Ft.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Ft.get(D.texture).__webglTexture=J,Ft.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){const dt=Ft.get(D);dt.__webglFramebuffer=J,dt.__useDefaultFramebuffer=J===void 0};const mo=H.createFramebuffer();this.setRenderTarget=function(D,J=0,dt=0){Y=D,F=J,B=dt;let ht=!0,tt=null,Rt=!1,Vt=!1;if(D){const zt=Ft.get(D);if(zt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(zt.__webglFramebuffer===void 0)Lt.setupRenderTarget(D);else if(zt.__hasExternalTextures)Lt.rebindTextures(D,Ft.get(D.texture).__webglTexture,Ft.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const re=D.depthTexture;if(zt.__boundDepthTexture!==re){if(re!==null&&Ft.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(D)}}const Qt=D.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Vt=!0);const le=Ft.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(le[J])?tt=le[J][dt]:tt=le[J],Rt=!0):D.samples>0&&Lt.useMultisampledRTT(D)===!1?tt=Ft.get(D).__webglMultisampledFramebuffer:Array.isArray(le)?tt=le[dt]:tt=le,G.copy(D.viewport),et.copy(D.scissor),lt=D.scissorTest}else G.copy(pt).multiplyScalar(W).floor(),et.copy(Et).multiplyScalar(W).floor(),lt=ce;if(dt!==0&&(tt=mo),Ut.bindFramebuffer(H.FRAMEBUFFER,tt)&&ht&&Ut.drawBuffers(D,tt),Ut.viewport(G),Ut.scissor(et),Ut.setScissorTest(lt),Rt){const zt=Ft.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,zt.__webglTexture,dt)}else if(Vt){const zt=J;for(let Qt=0;Qt<D.textures.length;Qt++){const le=Ft.get(D.textures[Qt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Qt,le.__webglTexture,dt,zt)}}else if(D!==null&&dt!==0){const zt=Ft.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,zt.__webglTexture,dt)}U=-1},this.readRenderTargetPixels=function(D,J,dt,ht,tt,Rt,Vt,Xt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),zt){Ut.bindFramebuffer(H.FRAMEBUFFER,zt);try{const Qt=D.textures[Xt],le=Qt.format,re=Qt.type;if(!Zt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ht&&dt>=0&&dt<=D.height-tt&&(D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Xt),H.readPixels(J,dt,ht,tt,jt.convert(le),jt.convert(re),Rt))}finally{const Qt=Y!==null?Ft.get(Y).__webglFramebuffer:null;Ut.bindFramebuffer(H.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(D,J,dt,ht,tt,Rt,Vt,Xt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ft.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),zt)if(J>=0&&J<=D.width-ht&&dt>=0&&dt<=D.height-tt){Ut.bindFramebuffer(H.FRAMEBUFFER,zt);const Qt=D.textures[Xt],le=Qt.format,re=Qt.type;if(!Zt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Xt),H.readPixels(J,dt,ht,tt,jt.convert(le),jt.convert(re),0);const Ie=Y!==null?Ft.get(Y).__webglFramebuffer:null;Ut.bindFramebuffer(H.FRAMEBUFFER,Ie);const $e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await qT(H,$e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer(Me),H.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,dt=0){const ht=Math.pow(2,-dt),tt=Math.floor(D.image.width*ht),Rt=Math.floor(D.image.height*ht),Vt=J!==null?J.x:0,Xt=J!==null?J.y:0;Lt.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,dt,0,0,Vt,Xt,tt,Rt),Ut.unbindTexture()};const gr=H.createFramebuffer(),ju=H.createFramebuffer();this.copyTextureToTexture=function(D,J,dt=null,ht=null,tt=0,Rt=null){Rt===null&&(tt!==0?(Tl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=tt,tt=0):Rt=0);let Vt,Xt,zt,Qt,le,re,Me,Ie,$e;const ze=D.isCompressedTexture?D.mipmaps[Rt]:D.image;if(dt!==null)Vt=dt.max.x-dt.min.x,Xt=dt.max.y-dt.min.y,zt=dt.isBox3?dt.max.z-dt.min.z:1,Qt=dt.min.x,le=dt.min.y,re=dt.isBox3?dt.min.z:0;else{const ln=Math.pow(2,-tt);Vt=Math.floor(ze.width*ln),Xt=Math.floor(ze.height*ln),D.isDataArrayTexture?zt=ze.depth:D.isData3DTexture?zt=Math.floor(ze.depth*ln):zt=1,Qt=0,le=0,re=0}ht!==null?(Me=ht.x,Ie=ht.y,$e=ht.z):(Me=0,Ie=0,$e=0);const Ue=jt.convert(J.format),se=jt.convert(J.type);let Pe;J.isData3DTexture?(Lt.setTexture3D(J,0),Pe=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Lt.setTexture2DArray(J,0),Pe=H.TEXTURE_2D_ARRAY):(Lt.setTexture2D(J,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),ba=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),H.pixelStorei(H.UNPACK_SKIP_ROWS,le),H.pixelStorei(H.UNPACK_SKIP_IMAGES,re);const Ke=D.isDataArrayTexture||D.isData3DTexture,Pn=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){const ln=Ft.get(D),an=Ft.get(J),Un=Ft.get(ln.__renderTarget),ts=Ft.get(an.__renderTarget);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let zi=0;zi<zt;zi++)Ke&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(D).__webglTexture,tt,re+zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(J).__webglTexture,Rt,$e+zi)),H.blitFramebuffer(Qt,le,Vt,Xt,Me,Ie,Vt,Xt,H.DEPTH_BUFFER_BIT,H.NEAREST);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Ft.has(D)){const ln=Ft.get(D),an=Ft.get(J);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,gr),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,ju);for(let Un=0;Un<zt;Un++)Ke?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,tt,re+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,tt),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Rt,$e+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Rt),tt!==0?H.blitFramebuffer(Qt,le,Vt,Xt,Me,Ie,Vt,Xt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(Pe,Rt,Me,Ie,$e+Un,Qt,le,Vt,Xt):H.copyTexSubImage2D(Pe,Rt,Me,Ie,Qt,le,Vt,Xt);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Pe,Rt,Me,Ie,$e,Vt,Xt,zt,Ue,se,ze.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,Rt,Me,Ie,$e,Vt,Xt,zt,Ue,ze.data):H.texSubImage3D(Pe,Rt,Me,Ie,$e,Vt,Xt,zt,Ue,se,ze):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Ie,Vt,Xt,Ue,se,ze.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,Me,Ie,ze.width,ze.height,Ue,ze.data):H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Ie,Vt,Xt,Ue,se,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ba),Rt===0&&J.generateMipmaps&&H.generateMipmap(Pe),Ut.unbindTexture()},this.initRenderTarget=function(D){Ft.get(D).__webglFramebuffer===void 0&&Lt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Lt.setTextureCube(D,0):D.isData3DTexture?Lt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Lt.setTexture2DArray(D,0):Lt.setTexture2D(D,0),Ut.unbindTexture()},this.resetState=function(){F=0,B=0,Y=null,Ut.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Zp=6371.0088;function fr(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function d3(o,e=1){const i=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(i)+(Math.log(s)-Math.log(i))*fr((2400-o)/1750))}const wi=120,h3=3.55;function Ux(o,e){const i=Math.ceil(wi*e),s=Array.from({length:2*i+1},(d,h)=>(1-((h-i)/i)**2)**3),l=s.reduce((d,h)=>d+h),f=o.length-1;return o.map((d,h)=>{let g=0;for(let m=0;m<s.length;m++)g+=s[m]*o[Math.max(0,Math.min(f,h+m-i))];return g/l})}const Ty=o=>Math.min(1,o*.22);function p3(o,e,i,s,l){if(!o.length)return()=>e;const f=Math.ceil(l*wi),d=Math.log(e),h=new Float64Array(f+1),g=new Float64Array(f+1).fill(1/0),m=s/o.reduce((x,N)=>x+N.weight,0);let v=0;for(const x of o){const N=v;v+=x.weight*m;const w=Math.log(d3(x.length,i));for(let A=Math.round(N*wi);A<Math.round(v*wi);A++){h[A]=w;const P=(A/wi-N)/(v-N);g[A]=w+.45+1.1*(2*P-1)**2}}h.fill(h[Math.round(s*wi)-1],Math.round(s*wi));const p=Ux(h,.49),y=Ty(s);for(let x=0;x<=f;x++){const N=x/wi,w=fr(N/y),A=fr((l-N)/(l-s));p[x]=Math.min(p[x],g[x]),p[x]=d+(p[x]-d)*w*A}const S=.34,b=Math.ceil(S*wi);p.fill(d,0,b+1),p.fill(d,f-b);const R=h3/wi;for(let x=b;x<=f-b;x++){const N=R*Math.min(x-b,f-b-x);p[x]=Math.max(p[x],d-N)}for(let x=1;x<=f;x++)p[x]=Math.min(p[x],p[x-1]+R);for(let x=f-1;x>=0;x--)p[x]=Math.min(p[x],p[x+1]+R);const M=Ux(p,S);return x=>{if(x<=0||x>=l)return e;const N=x*wi,w=Math.floor(N);return Math.exp(M[w]+(N-w)*(M[w+1]-M[w]))}}function Nx(o,e){const i=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+i)}const eo={left:-123.48,top:39.16,width:2.32,height:2.56},fl={left:-122.5,top:37.84,width:.16,height:.16},dm=[{key:"bay",outer:eo,photo:"bay.webp",left:-122.86,top:38.12,width:.84,height:.84},{key:"kii",photo:"kii.jpg",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",photo:"alishan.jpg",left:120.11,top:23.99,width:.94,height:1.35}];function bl(o,e,i,s=0){return i>=o.left-s&&i<=o.left+o.width+s&&e<=o.top+s&&e>=o.top-o.height-s}function Lx(o,e,i=.6){return dm.find(s=>bl(s.outer??s,o,e,i))}const hm=2450,by=[{file:"great-lakes.webp",left:-90,top:52,width:19,height:27},{file:"east-asia.webp",left:111,top:42,width:34,height:28}],Ay=[{file:"erie.webp",left:-83,top:43,width:4,height:3},{file:"taiwan.webp",left:119,top:26,width:4,height:4},{file:"kansai.webp",left:133,top:36,width:4,height:3}];function m3(o){const e=(i,s)=>fr(Math.log(i/o)/Math.log(i/s));return{overview:e(hm,820),area:e(1750,290),detail:e(270,42)}}function g3(o,e){const i=(s,l,f)=>e.some((d,h)=>d<=l&&(bl(s,o[h][0],o[h][1],f)||bl(s,o[h+1][0],o[h+1][1],f)));return[...by.filter(s=>i(s,900,1)),...Ay.filter(s=>i(s,520,.6))]}function v3(o,e,i,s){for(const l of o){const f=Math.abs((i-l.left-l.width/2+540)%360-180)-l.width/2,d=Math.abs(e-l.top+l.height/2)-l.height/2,h=Math.max(0,f,d);if(h<s)return{layer:l,opacity:fr(1-h/s)}}}const _3="© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium",np=180/Math.PI,Ry="./terrain/";async function Pu(o){const e=await new _y().loadAsync(Ry+o);return e.flipY=!1,e.anisotropy=2,e}async function x3(o){const e=dm.find(S=>S.key===o),i=new Image;i.src=Ry+o+".png",await i.decode();const s=i.naturalWidth,l=i.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=l;const d=f.getContext("2d");d.drawImage(i,0,0);const h=d.getImageData(0,0,s,l).data,g=new Uint8Array(s*l);for(let S=0;S<g.length;S++)g[S]=h[4*S];f.width=f.height=1;const m=new _b(g,s,l,am);m.magFilter=m.minFilter=Ni,o==="world"&&(m.wrapS=_l),m.needsUpdate=!0;const v=new Ye(-180,90,360,180);!e&&o!=="world"&&v.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;e&&(v.set(e.left,e.top,e.width,e.height),p=await Pu(e.photo).catch(()=>{}));const y=o==="bay"?await Pu("bay-wide.webp").catch(()=>{}):void 0;return{samples:g,width:s,height:l,map:m,bounds:v,photo:p,wide:y}}function ip(o,e,i,s=0){const{width:l,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-i)/d.w,v=d.z===360?1:fr(Math.min(g,1-g,m,1-m)*12);if(!v)return s;const p=g*l-.5,y=Math.max(0,Math.min(f-1,m*f-.5)),S=Math.floor(p),b=Math.floor(y),R=(S+l)%l,M=(S+1)%l,x=b*l,N=Math.min(b+1,f-1)*l,w=p-S,A=y-b,P=(h[x+R]*(1-w)+h[x+M]*w)*(1-A)+(h[N+R]*(1-w)+h[N+M]*w)*A;return s+(P*P/7290-s)*v}const Cy=`
uniform sampler2D worldDEM, tileDEM, regionDEM;
uniform vec4 tileBox,regionBox;
uniform vec3 east,north,front;
uniform vec2 extent;
uniform float tilt,strength,datum,depthScale,perspective,detailWeight;
varying vec3 ground, terrainNormal;
varying vec2 ll;
const float deg=57.295779513;
vec2 coords(vec2 loc,vec4 bounds){
  // Preserve sub-street precision near the center of a close-up.
  float x=loc.x-bounds.x;
  if(x<0.) x+=360.;
  if(x>=360.) x-=360.;
  return vec2(x,bounds.y-loc.y)/bounds.zw;
}
float fade(vec2 uv){
  return smoothstep(0.,1./12.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
}
float meters(sampler2D dem,vec2 uv){
  float value=texture2D(dem,uv).r*(255./2.7);
  return value*value*.001;
}
`,y3=Cy+`
float heightKm(vec2 coord){
  vec2 t=coords(coord,tileBox),r=coords(coord,regionBox);
  float alt=meters(worldDEM,vec2(coord.x/360.+.5,.5-coord.y/180.));
  if(tileBox.z<360.) alt=mix(alt,meters(tileDEM,t),fade(t));
  if(regionBox.z<360.) alt=mix(alt,meters(regionDEM,r),fade(r)*detailWeight);
  return alt;
}
void main(){
  // Build a tangent grid around the camera, reproject each vertex to the globe,
  // then displace it before pitching the view. The extra border covers the far edge.
  float ct=cos(tilt),st=sin(tilt);
  vec2 xy=position.xy*extent*vec2(1.32,1.58/ct);
  vec3 n=east*xy.x+north*xy.y+front*sqrt(max(0.,1.-dot(xy,xy)));
  ll=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)))*deg;
  float z=(heightKm(ll)-datum)*strength;
  // Interpolate central-difference normals. Sampling at the mesh footprint
  // prevents tiny ridges from shimmering when the camera is moving.
  float stepSize=max(0.000009,min(extent.x,extent.y)*.012);
  vec2 dx=vec2(stepSize*deg/max(.01,cos(ll.y/deg)),0.);
  vec2 dy=vec2(0.,stepSize*deg);
  terrainNormal=normalize(vec3((heightKm(ll-dx)-heightKm(ll+dx))*strength,
      (heightKm(ll-dy)-heightKm(ll+dy))*strength,2.*stepSize));
  ground=vec3(xy,z);
  float depth=-xy.y*st+z*ct;
  gl_Position=vec4(xy.x/extent.x,(xy.y*ct+z*st)/extent.y,-depth/depthScale,1.-perspective*depth);
  // Interpolate a continuous longitude even when crossing the date line.
  float center=atan(front.x,front.z)*deg;
  if(ll.x-center>180.) ll.x-=360.;
  if(ll.x-center< -180.) ll.x+=360.;
}`,S3=Cy+`
uniform sampler2D earth,detail,aerial,wide,overviewMap,areaMap;
uniform vec4 overviewBox,areaBox;
uniform float overviewWeight,areaWeight;
uniform vec4 wideBox;
uniform bool hasWide,hasDetail;
uniform vec4 aerialBox;
uniform float aerialMix;
uniform float blend;
float feather(vec2 uv,float border){
  vec2 d=min(uv,1.-uv);
  return smoothstep(0.,border,d.x)*smoothstep(0.,border,d.y);
}
vec3 blueMarble(vec3 tex){
  float water=smoothstep(.015,.13,tex.b-tex.r);
  vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
  return mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
}
void main(){
  vec2 uv=vec2(ll.x/360.+.5,ll.y/180.+.5);
  vec3 tex=texture2D(earth,uv).rgb;
  vec3 col=blueMarble(tex);
  // Use the same color transform on global and regional Blue Marble data.
  // As the camera approaches, match the water to the coastal mosaics.
  if(overviewWeight>0.){
    vec2 p=coords(ll,overviewBox);
    vec3 raw=texture2D(overviewMap,clamp(p,0.,1.)).rgb;
    vec3 coarse=blueMarble(raw);
    float water=max(smoothstep(.05,.19,raw.b-raw.r),
      (1.-smoothstep(.028,.085,raw.g))*smoothstep(.002,.025,raw.b-raw.r));
    coarse=mix(coarse,vec3(.155,.30,.40),water*areaWeight);
    col=mix(col,coarse,feather(p,.16)*overviewWeight);
  }
  if(areaWeight>0.){
    vec2 p=coords(ll,areaBox);
    vec3 area=texture2D(areaMap,clamp(p,0.,1.)).rgb;
    vec3 color=pow(area,vec3(.83))*vec3(1.12,1.14,1.06);
    // Bring in fine features before shifting the overall color. A filtered
    // mip level separates local contrast from regional color differences.
    vec3 avg=texture2D(areaMap,clamp(p,0.,1.),2.5).rgb;
    float weight=feather(p,.24)*areaWeight;
    col=mix(col,color,weight)+(area-avg)*weight*(1.-weight)*1.65;
  }
  // The oblique portrait view reaches well beyond the central DEM.
  // A lighter outer mosaic covers the far shore without stretching the city.
  if(hasWide){
    vec2 outerUV=coords(ll,wideBox);
    vec3 outerTex=texture2D(wide,clamp(outerUV,0.,1.)).rgb;
    float edge=min(min(outerUV.x,outerUV.y),min(1.-outerUV.x,1.-outerUV.y));
    col=mix(col,pow(outerTex,vec3(.87))*vec3(1.04,1.08,1.12),smoothstep(0.,.026,edge)*blend);
  }
  vec2 r=coords(ll,regionBox);
  float regional=hasDetail?feather(r,hasWide?.083:.19):0.;
  vec3 closer=texture2D(detail,clamp(r,0.,1.)).rgb;
  vec3 regionalColor=hasWide?pow(closer,vec3(.87))*vec3(1.04,1.08,1.12):pow(closer,vec3(.83))*vec3(1.12,1.14,1.06);
  col=mix(col,regionalColor,regional*(hasWide?blend:detailWeight));
  // Fade across both the edge of the aerial footprint and zoom levels.
  if(aerialMix>0.){
    vec2 a=coords(ll,aerialBox);
    vec3 ortho=texture2D(aerial,clamp(a,0.,1.)).rgb;
    vec3 graded=pow(ortho,vec3(.98))*vec3(1.04,1.06,1.10);
    // Prefer the seamless satellite mosaic over flight strips on open water.
    float land=smoothstep(0.,.013,texture2D(regionDEM,r).r);
    col=mix(col,graded,fade(a)*aerialMix*land);
  }
  vec3 normal=normalize(terrainNormal);
  float slope=dot(normal,normalize(vec3(-.65,.56,.69)));
  float illum=clamp(.48+.94*slope,.38,1.43);
  vec3 lit=col*illum+vec3(.018,.043,.08)*(1.-max(slope,0.));
  lit=mix(lit,vec3(.52,.69,.85),smoothstep(-.4,1.6,ground.y/extent.y)*.22);
  gl_FragColor=vec4(mix(col,lit,blend),1.);
}`;function M3(o,e){const i=new Map,s=new Map;let l=new Set;const f=new Map,d=new py,h=new Vu,g=new fo(2,2,320,320),m={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},overviewMap:{value:o},areaMap:{value:o},overviewBox:{value:new Ye},areaBox:{value:new Ye},overviewWeight:{value:0},areaWeight:{value:0},detailWeight:{value:0},detail:{value:o},aerial:{value:o},wide:{value:o},hasWide:{value:!1},hasDetail:{value:!1},wideBox:{value:new Ye(eo.left,eo.top,eo.width,eo.height)},aerialBox:{value:new Ye(fl.left,fl.top,fl.width,fl.height)},aerialMix:{value:0},tileBox:{value:new Ye},regionBox:{value:new Ye},east:{value:new ct},north:{value:new ct},front:{value:new ct},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},v=new Qi({uniforms:m,vertexShader:y3,fragmentShader:S3,side:Wi}),p=new Oi(g,v);p.frustumCulled=!1,d.add(p);let y=!1;function S(N){N.map.dispose(),N.photo?.dispose(),N.aerial?.dispose(),N.wide?.dispose()}function b(N){if(!i.has(N)){if(!f.has(N)){const w=x3(N).then(A=>{if(y){S(A);return}if(e.initTexture(A.map),A.photo&&e.initTexture(A.photo),A.wide&&e.initTexture(A.wide),i.set(N,A),i.size>9+dm.length){const P=[...i.keys()].find(F=>/^\d+$/.test(F));S(i.get(P)),i.delete(P)}}).catch(()=>{console.warn("Terrain layer unavailable",N)}).finally(()=>f.delete(N));f.set(N,w)}return f.get(N)}}function R(N){if(!(!l.has(N)||s.has(N)))return f.has(N)||f.set(N,Pu(N).then(w=>{y||!l.has(N)?w.dispose():(e.initTexture(w),s.set(N,w))}).catch(()=>console.warn("Regional imagery unavailable",N)).finally(()=>f.delete(N))),f.get(N)}async function M(N,w){const A=new Set,P=new Set;let F=!1;for(let C=0;C<w.length;C++)if(!(w[C]>900))for(const{place:[,,G,et]}of N.slice(C,C+2)){const lt=Lx(G,et);lt&&(lt.key!=="bay"||w[C]<240&&bl(eo,G,et))&&P.add(lt.key),w[C]<24&&bl(fl,G,et,.05)&&(F=!0),A.size<8&&A.add(Nx(G,et))}const B=g3(N.map(({place:C})=>[C[2],C[3]]),w);l=new Set(B.map(C=>C.file));for(const[C,G]of s)l.has(C)||(G.dispose(),s.delete(C));if(!A.size)return;const Y=[...["world",...P,...A].map(C=>()=>b(C)),...B.map(({file:C})=>()=>R(C))];for(let C=0;C<Y.length;C+=2)await Promise.all(Y.slice(C,C+2).map(G=>G()));const U=i.get("bay");U&&F&&!U.aerial&&(f.has("sf")||f.set("sf",Pu("sf.webp").then(C=>{if(y)return C.dispose();e.initTexture(C),U.aerial=C}).catch(()=>console.warn("Aerial imagery unavailable")).finally(()=>f.delete("sf"))),await f.get("sf"))}function x(N,w,A,P,F,B,Y){const U=i.get("world"),C=Math.min(P.x,P.y),G=Math.max(P.x,P.y),et=C*2*Zp;if(!U||et>=hm)return null;const lt=i.get(Nx(F,B))||U,ut=Lx(F,B,Math.max(.6,G*np*2.7)),it=i.get(ut?.key||"")||U,k=m3(et),ft=it.wide?1:k.detail,W=(yt,It)=>{let H=ip(U,yt,It);return lt!==U&&(H=ip(lt,yt,It,H)),it!==U&&ft>0&&(H+=(ip(it,yt,It,H)-H)*ft),H},vt=fr(Math.log(1650/et)/Math.log(1650/145)),V=Y?vt*.74:0,pt=Y?vt*Math.min(7,1.26+et*.027)/Zp:0,Et=et/1300,ce=(2*W(B,F)+W(B+Et,F)+W(B-Et,F)+W(B,F+Et)+W(B,F-Et))/6,z=Y?vt/(G*5.5):0,at=m;at.east.value.copy(w),at.north.value.copy(A),at.front.value.copy(N),at.extent.value.copy(P),at.worldDEM.value=U.map,at.tileDEM.value=lt.map,at.regionDEM.value=it.map,at.tileBox.value.copy(lt.bounds),at.regionBox.value.copy(it.bounds);function j(yt,It,H,Ee){const qt=v3(yt,F,B,It),Zt=qt&&s.get(qt.layer.file);if(Ee.value=Zt||o,!qt||!Zt)return 0;const{left:Ut,top:ie,width:Ft,height:Lt}=qt.layer;return H.set(Ut,ie,Ft,Lt),qt.opacity}at.overviewWeight.value=j(by,14,at.overviewBox.value,at.overviewMap)*k.overview,at.areaWeight.value=j(Ay,4.5,at.areaBox.value,at.areaMap)*k.area,at.detailWeight.value=ft,at.detail.value=it.photo||o,at.hasWide.value=!!it.wide,at.hasDetail.value=!!it.photo,at.wide.value=it.wide||o,at.aerial.value=it.aerial||o,at.aerialMix.value=it.aerial?fr((32-et)/19):0,at.strength.value=pt,at.tilt.value=V,at.datum.value=ce,at.perspective.value=z,at.depthScale.value=5*G,at.blend.value=vt,e.render(d,h);const rt=Math.cos(V),Tt=Math.sin(V),Nt=yt=>W(Math.atan2(yt.x,yt.z)*np,Math.asin(Math.max(-1,Math.min(1,yt.y/yt.length())))*np);return{height:Nt,project:(yt,It,H,Ee)=>{const qt=yt.length(),Ut=((Ee??Nt(yt))-ce)*pt+Math.max(0,qt-1)*vt,ie=1/Math.max(.35,1-(-H*Tt+Ut*rt)*z);return{x:It*ie,y:(H*rt+Ut*Tt)*ie}}}}return{prepare:M,render:x,dispose(){y=!0,s.forEach(N=>N.dispose()),s.clear(),i.forEach(S),i.clear(),g.dispose(),v.dispose()}}}const wy={ratio:"9:16",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},E3=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,jr={lon:0,lat:0,zoom:1},sr=Math.PI/180,dr=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function Kp(o){return o=dr(o),o*o*(3-2*o)}function Al(o,e){const i=Math.cos(o*sr);return new ct(i*Math.sin(e*sr),Math.sin(o*sr),i*Math.cos(e*sr))}const T3=o=>Al(o[2],o[3]);function or(o,e,i){const s=new ct().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new ct(1,0,0):new ct(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*dr(i))}function b3(o,e){const i=Xx(o,e),s=o.map(m=>T3(m.place));let l=s.reduce((m,v)=>m.add(v),new ct).normalize();l.length()<.5&&(l=s[0]||Al(24,-22)),s.length>1&&l.dot(s[0])<.18&&(l=or(s[0],s[1],.5));const f=Math.max(0,...s.map(m=>l.angleTo(m))),d=s.length>1&&f<.22&&f>0,h=d?Math.min(1450,.51/f):1;if(s.length>1&&!d){const m=or(s[0],s[1],.5),v=or(l,m,.51),p=Al(Math.asin(dr(v.y,-1,1))/sr*.61,Math.atan2(v.x,v.z)/sr);p.dot(s[0])>.2&&p.dot(s[1])>.2&&(l=p)}return{legs:o.slice(1).map((m,v)=>{const p=s[v],y=s[v+1],S=Fu(o[v].place,m.place),b=m.mode==="Flight"?Math.min(.2,S/36e3):0,R=x=>or(p,y,x).multiplyScalar(1+b*Math.sin(Math.PI*x)),M=Array.from({length:97},(x,N)=>R(N/96));return{a:p,b:y,length:S,path:R,samples:M,dest:m,weight:i.frames[v]}}),points:s,center:l,overviewZoom:h,stops:o,total:kx(o),timing:i}}function Qp(o,e,i){let s=dr(e,0,i)*30+1e-8,l=0;for(;l<o.legs.length-1&&s>=o.legs[l].weight;)s-=o.legs[l++].weight;const f=o.legs[l],d=f?dr(s/f.weight):0;return{index:l,leg:f,t:Kp(d)*.7+d*.3}}function A3(o,e,i,s){const{center:l,legs:f,overviewZoom:d}=o,h=p3(f,d,e,i,s),g=Ty(i);return m=>{if(!f.length||m<=0||m>=s)return{aim:l,zoom:d};const v=h(m),p=new ct;for(let w=-8;w<=8;w++){const A=dr(m+w*.034,0,i),{leg:P,t:F}=Qp(o,A,i),B=(1-(w/9)**2)**3;p.addScaledVector(or(P.a,P.b,F),B)}p.normalize();const{leg:y,t:S}=Qp(o,m,i),b=or(y.a,y.b,S),R=b.angleTo(p)*v/.52,M=or(b,p,R<1e-6?1:Math.tanh(R)/R),N=(1-Kp(m/g)*Kp((s-m)/(s-i)))*Math.min(1,d/v);return{aim:or(M,l,N),zoom:v}}}const R3={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 v;
    uniform sampler2D earth,cloud;
    uniform vec3 east,north,front;
    uniform vec2 extent;
    void main(){
      vec2 p=v*extent;
      float r=length(p);
      vec3 light=normalize(vec3(-.46,.68,.88));
      float sun=clamp(dot(normalize(vec3(p,.01)),light)+.5,.0,1.);
      float d=max(0.,r-1.);
      vec3 sky=vec3(.018,.033,.074)+vec3(.012,.035,.091)*exp(-1.8*d);
      sky+=(.4+sun*.6)*(vec3(.028,.16,.34)*exp(-11.*d)+vec3(.09,.40,.78)*exp(-74.*d)+vec3(.38,.7,.98)*exp(-290.*d));
      if(r>1.0){gl_FragColor=vec4(sky,1.);return;}
      vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
      vec3 w=normalize(east*n.x+north*n.y+front*n.z);
      vec2 uv=vec2(.5+atan(w.x,w.z)/6.2831853,.5+asin(clamp(w.y,-1.,1.))/3.14159265);
      // The longitude jumps by 1 at the date line. Wrap derivatives too.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
      vec3 tex=textureGrad(earth,uv,dx,dy).rgb;
      float water=smoothstep(.015,.13,tex.b-tex.r);
      vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
      col=mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
      // Fade atmospheric lighting to the terrain shader's starting color
      // before handing the view from the sphere to the displaced mesh.
      vec3 ground=col;
      float clouds=textureGrad(cloud,uv,dx,dy).r;
      col=mix(col,vec3(.94,.98,1.),clouds*.48);
      float diffuse=smoothstep(-.47,.95,dot(n,light));
      col*=.29+.8*diffuse;
      col+=vec3(.018,.056,.13)*(1.-diffuse);
      float rim=pow(1.-n.z,2.9);
      col+=vec3(.095,.42,.82)*rim*(.48+.68*sun)+vec3(.64,.83,1.)*pow(1.-n.z,15.);
      float span=min(extent.x,extent.y)*12742.;
      gl_FragColor=vec4(mix(ground,col,smoothstep(${hm.toFixed(1)},4650.,span)),1.);
    }`};function C3(o,e,i,s,l){o.save(),o.translate(e,i),o.rotate(s),o.scale(l/60,l/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ar(o,e,i,s,l,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+l+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=l*.36,o.shadowOffsetY=l*.08,o.fillText(e,i,s,f),o.restore()}function w3(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const D3=w3();async function U3(){const o=new f3({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=S=>new _y().loadAsync("./"+S),[i,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);i.wrapS=s.wrapS=_l,i.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const l=M3(i,o),f={earth:{value:i},cloud:{value:s},east:{value:new ct},north:{value:new ct},front:{value:new ct},extent:{value:new He}},d=new py,h=new Vu,g=new fo(2,2),m=new Qi({...R3,uniforms:f}),v=new Oi(g,m);v.frustumCulled=!1,d.add(v);let p;function y(S,b,R,M,x=!1,N=jr){const w=S.getContext("2d",{alpha:!1}),A=S.width,P=S.height,F=A/2,B=P/2,{stops:Y,legs:U,points:C}=b,{end:G,duration:et}=b.timing,lt=Qp(b,M,et),{index:ut,leg:it}=lt,k=x?.46:lt.t;(!p||p.route!==b||p.detail!==R.detail||p.end!==G)&&(p={route:b,detail:R.detail,end:G,sample:A3(b,R.detail,et,G)});const{aim:ft,zoom:W}=p.sample(x?0:M),vt=Math.atan2(ft.x,ft.z)/sr+N.lon,V=dr(Math.asin(dr(ft.y,-1,1))/sr+N.lat,-89.98,89.98),pt=f.front.value.copy(Al(V,vt)),Et=f.east.value.copy(Al(0,vt+90)),ce=f.north.value.crossVectors(pt,Et).normalize(),at=x&&R.ratio==="16:9"?Math.min(A*.89,P*.835):Math.min(A,P),j=at/600,rt=at*(A<P?.434:.459)*W*N.zoom;if(f.extent.value.set(F/rt,B/rt),(o.domElement.width!==A||o.domElement.height!==P)&&o.setSize(A,P,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");S.dataset.zoom=String(W);const Tt=l.render(pt,Et,ce,f.extent.value,V,vt,R.terrain);Tt||o.render(d,h);const Nt=(Lt,oe)=>{const fe=Lt.dot(Et),L=Lt.dot(ce),E=Lt.dot(pt);if(Tt&&E>0&&Math.abs(fe)<4*f.extent.value.x&&Math.abs(L)<4*f.extent.value.y){const $=Tt.project(Lt,fe,L,oe);return{x:F+rt*$.x,y:B-rt*$.y,z:E}}return{x:F+rt*fe,y:B-rt*L,z:E}};if(w.drawImage(o.domElement,0,0,A,P),w.save(),W<3)for(const[Lt,oe,fe,L]of D3){const E=Lt*A,$=oe*P;if((E-F)**2+($-B)**2<rt*rt*1.01)continue;w.fillStyle=L>.6?"#d4ecff":"#a0c9ff",w.globalAlpha=.16+L*.62;const gt=j*(.35+fe*1.2);w.fillRect(E,$,gt,gt)}w.restore();const Ct=M>=G&&R.summary&&!x,yt=x||M>=et,It=R.color,H=Tt?C.map(Tt.height):[],Ee=(Lt,oe,fe)=>Nt(Lt,Tt&&U[oe].dest.mode==="Flight"?H[oe]*(1-fe)+H[oe+1]*fe:void 0),qt=it?Ee(it.path(k),ut,k):null;w.lineJoin="round",w.lineCap="round";for(let Lt=0;Lt<U.length;Lt++){const oe=U[Lt];if(!yt&&Lt>ut)break;w.save(),w.globalAlpha=yt||Lt===ut?1:.74,w.beginPath();let fe=!1;const L=!yt&&Lt===ut?Math.floor(k*96):96;if(W>10&&Math.min(pt.angleTo(oe.a),pt.angleTo(oe.b))>oe.length/Zp+5*Math.max(f.extent.value.x,f.extent.value.y)){w.restore();continue}for(let E=0;E<=L;E++){const $=Ee(oe.samples[E],Lt,E/96);if($.z<0){fe=!1;continue}fe?w.lineTo($.x,$.y):w.moveTo($.x,$.y),fe=!0}L<96&&qt&&fe&&qt.z>0&&w.lineTo(qt.x,qt.y),oe.dest.mode==="Hike"&&w.setLineDash([3*j,5*j]),w.strokeStyle="rgba(6,10,25,.6)",w.lineWidth=4.8*j,w.stroke(),w.strokeStyle=It,w.shadowColor=It,w.shadowBlur=6*j,w.lineWidth=3.1*j,w.stroke(),w.restore()}const Zt=C.map(Lt=>Nt(Lt)),Ut=[],ie=new Set,Ft=Array.from(C.keys()).reverse();yt||Ft.sort((Lt,oe)=>Math.abs(Lt-ut-1)-Math.abs(oe-ut-1));for(const Lt of Ft){const{x:oe,y:fe,z:L}=Zt[Lt];if(L<0||!yt&&Lt>ut+1||oe<0||fe<0||oe>A||fe>P||(w.save(),w.shadowBlur=6*j,w.shadowColor="#04112c",w.beginPath(),w.arc(oe,fe,6*j,0,Math.PI*2),w.fillStyle=It,w.fill(),w.lineWidth=2.6*j,w.strokeStyle="#fff",w.stroke(),w.restore(),!R.labels||Ct||!yt&&Lt<ut||Ut.length>=10))continue;const E=Eh(Y[Lt].place),$=Y[Lt].place,gt=[E,$[2],$[3]].join("|");if(ie.has(gt))continue;const Mt=(A<P?23:18)*j;w.font="700 "+Mt+"px Inter, sans-serif";const mt=Math.min(w.measureText(E).width/2,A*.18)+9*j,Ht=Mt*.87,Dt=oe<F?-1:1,Kt=[[Dt*(mt+7*j),0],[0,-Ht-12*j],[0,Ht+12*j],[-Dt*(mt+7*j),0]];for(const[ee,At]of Kt){const Ot=oe+ee,ne=fe+At;if(!(Ot<mt+j*5||Ot>A-mt-j*5||ne<Ht||ne>P-Ht)&&!Ut.some(jt=>Math.abs(Ot-jt.x)<mt+jt.dx&&Math.abs(ne-jt.y)<Ht+jt.dy)&&!Zt.some(jt=>jt.z>=0&&Math.abs(Ot-jt.x)<mt+4*j&&Math.abs(ne-jt.y)<Ht)){ie.add(gt),Ut.push({x:Ot,y:ne,dx:mt,dy:Ht}),w.save(),w.fillStyle="rgba(6,16,35,.84)",w.beginPath(),w.roundRect(Ot-mt,ne-Ht,2*mt,2*Ht,8*j),w.fill(),w.restore(),ar(w,E,Ot,ne,Mt,2*mt-14*j);break}}}if(qt&&it&&qt.z>0&&(!yt||x)){const Lt=Ee(it.path(Math.min(1,k+.005)),ut,Math.min(1,k+.005)),oe=Ee(it.path(Math.max(0,k-.005)),ut,Math.max(0,k-.005)),fe=Math.atan2(Lt.y-oe.y,Lt.x-oe.x);it.dest.mode==="Flight"?C3(w,qt.x,qt.y,fe,j*53):ar(w,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[it.dest.mode],qt.x,qt.y,j*40,j*60)}if(it&&!x&&R.caption&&!yt){const Lt=w.createLinearGradient(0,0,0,P);Lt.addColorStop(0,"#0108197d"),Lt.addColorStop(.19,"#01081900"),Lt.addColorStop(.7,"#01081900"),Lt.addColorStop(1,"#010819a6"),w.fillStyle=Lt,w.fillRect(0,0,A,P);const oe=Vx(it.dest.date,!0);oe&&ar(w,oe.toUpperCase(),F,P*.072,j*16,A*.8),ar(w,Eh(Y[ut].place)+"  →  "+Eh(it.dest.place),F,P*.86,j*26,A*.9),ar(w,it.dest.mode+"   ·   "+ap(it.length*k)+" km",F,P*.916,j*17,A*.86)}Ct&&(w.fillStyle="rgba(4,12,29,.50)",w.fillRect(0,0,A,P),ar(w,R.title||"My journey",F,B-45*j,j*47,A*.86),ar(w,ap(b.total)+" km",F,B+17*j,j*31,A*.85),ar(w,Y.length+" stops    ·    "+U.length+" legs",F,B+62*j,j*20,A*.8))}return{draw:y,prepare(S){return l.prepare(S.stops,S.legs.map(b=>b.length))},dispose(){l.dispose(),g.dispose(),m.dispose(),i.dispose(),s.dispose(),o.dispose()}}}function N3({stops:o,config:e,setConfig:i,onReady:s,blocked:l}){const f=te.useRef(null),d=te.useRef(null),[h,g]=te.useState(),[m,v]=te.useState(""),[[p,y],S]=te.useState([0,0]),[b,R]=te.useState(!1),[M,x]=te.useState(!1),[N,w]=te.useState(0),[A,P]=te.useState(!0),[F,B]=te.useState(jr),[Y,U]=te.useState(""),[C,G]=te.useState(),et=te.useRef(null),lt=te.useMemo(()=>b3(o,{seconds:e.seconds,summary:e.summary}),[o,e.seconds,e.summary]),ut=E3(e),{seconds:it}=e,k=!!h&&o.length>=2&&!l&&C===lt;te.useEffect(()=>{if(!h)return;let V=!0;return h.prepare(lt).then(()=>{V&&G(lt)}),()=>{V=!1}},[h,lt]),te.useEffect(()=>{let V=!0,pt;return U3().then(Et=>{V?(g(Et),s(Et),pt=Et):Et.dispose()}).catch(()=>v("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{V=!1,pt?.dispose()}},[]),te.useEffect(()=>{const V=d.current,pt=new ResizeObserver(()=>{const{width:Et,height:ce}=V.getBoundingClientRect(),z=Et<620?96:126,at=Math.min(Et-16,(ce-z)*ut),j=Math.max(80,Math.round(at));S(A&&ut>1?[Math.round(Et),Math.round(ce)]:[j,Math.round(j/ut)])});return pt.observe(V),()=>pt.disconnect()},[ut,A]),te.useEffect(()=>{x(!1),P(!0),B(jr),w(0)},[lt,it]),te.useEffect(()=>{l&&(x(!1),U(""))},[l]),te.useEffect(()=>{if(!h||!f.current||!p||l)return;const V=f.current,pt=Math.min(2,devicePixelRatio,1920/p,1920/y),Et=Math.round(p*pt),ce=Math.round(y*pt);(V.width!==Et||V.height!==ce)&&(V.width=Et,V.height=ce);try{h.draw(V,lt,e,N,A,F)}catch(z){v(z.message)}},[h,lt,p,y,e,N,A,F,l,C]),te.useEffect(()=>{if(!M)return;let V=0;const pt=performance.now()-N*1e3,Et=ce=>{const z=Math.min(it,(ce-pt)/1e3);w(z),z>=it?x(!1):V=requestAnimationFrame(Et)};return V=requestAnimationFrame(Et),()=>cancelAnimationFrame(V)},[M,it]);function ft(){k&&(M||(N>=it&&w(0),P(!1),B(jr)),x(!M))}te.useEffect(()=>{function V(Et){Et.key==="Escape"&&(Y?U(""):R(!1)),Et.code==="Space"&&Et.target===document.body&&k&&!document.querySelector("dialog[open]")&&(Et.preventDefault(),ft())}const pt=Et=>{Et.target.closest(".tools")||U("")};return document.addEventListener("keydown",V),document.addEventListener("pointerdown",pt),()=>{document.removeEventListener("keydown",V),document.removeEventListener("pointerdown",pt)}});function W(V){U(Y===V?"":V)}function vt(V){i({...e,...V}),U("")}return O.jsxs("section",{ref:d,className:"stage "+(ut<1?"vertical ":"")+(b?"expanded":""),"aria-label":"Video preview",children:[O.jsxs("div",{className:"tools",children:[O.jsxs("div",{className:"pop",children:[O.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":Y==="ratio",onClick:()=>W("ratio"),children:[ut===1?O.jsx(kE,{}):ut>1?O.jsx(wE,{}):O.jsx(UE,{}),e.ratio,O.jsx(wu,{})]}),Y==="ratio"&&O.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((V,pt)=>O.jsxs("button",{onClick:()=>vt({ratio:V}),children:[["Landscape","Portrait","Square"][pt]," ",V," ",e.ratio===V&&O.jsx(pl,{})]},V))})]}),O.jsxs("div",{className:"pop",children:[O.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":Y==="duration",onClick:()=>W("duration"),children:[O.jsx($1,{}),it===60?"1 min":it+"s",O.jsx(wu,{})]}),Y==="duration"&&O.jsx("div",{className:"dropdown durations",children:ZE.map(V=>O.jsxs("button",{"aria-label":V+" seconds","aria-pressed":it===V,onClick:()=>vt({seconds:V}),children:[V===60?"1 min":V+"s"," ",it===V&&O.jsx(pl,{})]},V))})]}),O.jsxs("div",{className:"pop last",children:[O.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":Y==="style",onClick:()=>W("style"),children:[O.jsx(FE,{}),O.jsx("span",{children:"Customize"})]}),Y==="style"&&O.jsxs("div",{className:"dropdown right settings",children:[O.jsx("b",{children:"Route color"}),O.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((V,pt)=>O.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][pt],onClick:()=>i({...e,color:V}),style:{background:V},children:V===e.color&&O.jsx(pl,{})},V))}),O.jsxs("label",{children:["Local zoom",O.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:V=>i({...e,detail:Number(V.target.value)}),children:[O.jsx("option",{value:"0.65",children:"Wide"}),O.jsx("option",{value:"1",children:"Close"}),O.jsx("option",{value:"1.35",children:"Extra close"})]})]}),O.jsxs("label",{children:["3D terrain",O.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>i({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((V,pt)=>O.jsxs("label",{children:[["Place labels","Travel details","End card"][pt],O.jsx("input",{type:"checkbox",checked:e[V],onChange:()=>i({...e,[V]:!e[V]})})]},V)),e.summary&&O.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:V=>i({...e,title:V.target.value})}),O.jsx("button",{className:"done",onClick:()=>U(""),children:"Done"})]})]})]}),O.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:ut<1?"portrait":A&&ut>1?"poster":"",style:{width:p,height:y},onPointerDown:V=>{!k&&o.length>0||(x(!1),et.current=[V.clientX,V.clientY],V.currentTarget.setPointerCapture(V.pointerId))},onLostPointerCapture:()=>et.current=null,onPointerMove:V=>{if(!et.current)return;const[pt,Et]=et.current;et.current=[V.clientX,V.clientY];const ce=140/Math.min(p,y)/Number(V.currentTarget.dataset.zoom||1);B(z=>({...z,lon:z.lon-(V.clientX-pt)*ce,lat:Math.min(145,Math.max(-145,z.lat+(V.clientY-Et)*ce))}))}}),h&&C!==lt&&!l&&O.jsxs("div",{className:"terrain-status",children:[O.jsx(U_,{className:"spin"}),"Loading terrain"]}),(!h||m)&&O.jsx("div",{className:"loading",children:m||O.jsxs(O.Fragment,{children:[O.jsx(U_,{className:"spin"}),"Loading globe"]})}),(F!==jr||!A&&!M)&&O.jsxs("button",{className:"glass reset",onClick:()=>{B(jr),P(!0),x(!1),w(0)},children:[O.jsx(Hx,{}),"Reset view"]}),O.jsxs("div",{className:"player",children:[O.jsx("button",{className:"play",onClick:ft,"aria-label":M?"Pause":"Play",disabled:!k,children:M?O.jsx(ME,{fill:"currentColor"}):O.jsx(AE,{fill:"currentColor"})}),O.jsxs("div",{className:"timer",children:[L_(N)," ",O.jsx("span",{children:"/"})," ",O.jsx("span",{children:L_(it)})]}),O.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:it,step:1/30,value:N,disabled:!k,style:{background:"linear-gradient(90deg,white "+N/it*100+"%,#ffffff40 0)"},onChange:V=>{x(!1),B(jr),P(!1),w(+V.target.value)}}),O.jsx("button",{className:"icon","aria-label":b?"Exit full screen":"Full screen",onClick:()=>R(!b),children:b?O.jsx(yE,{}):O.jsx(_E,{})})]})]})}const Ox=[TE,jE,k1,lE,BE,F1,B1],Dy="wayfare.editor.1";function L3(){try{const o=JSON.parse(localStorage.getItem(Dy)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=vl)return o}catch{}return{stops:Iu,config:wy}}const zx=L3();function Uy({p:o}){const[e,i]=te.useState(!1);return o[1]&&!e?O.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>i(!0)}):O.jsx(Du,{className:"pin"})}function hl({title:o,children:e,close:i}){const s=te.useRef(null);return te.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),O.jsx("dialog",{ref:s,onCancel:l=>{l.preventDefault(),i()},onClick:l=>{l.target===s.current&&i()},"aria-label":o,children:O.jsxs("div",{className:"modal",children:[O.jsxs("div",{className:"between",children:[O.jsx("h2",{children:o}),O.jsx("button",{className:"icon","aria-label":"Close",onClick:i,children:O.jsx(Gx,{})})]}),e]})})}function O3({stop:o,choose:e,ready:i}){const[s,l]=te.useState(""),[f,d]=te.useState(o?.date||""),[h,g]=te.useState(0),[m,v]=te.useState(!!o&&ml(o.place)),[p,y]=te.useState(o?Lu(o.place):""),[S,b]=te.useState(o?gl(o.place):""),[R,M]=te.useState(""),x=te.useRef(""),N=s?Yx(s):[...o?[o.place]:[],...Iu.map(A=>A.place).filter(A=>A[0]!==o?.place[0])],w=A=>e({place:A,date:f,mode:o?.mode||"Flight",speed:o?.speed??1});return O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"choice picker-choice",children:[O.jsxs("button",{className:m?"":"on","aria-pressed":!m,onClick:()=>v(!1),children:[O.jsx(N_,{}),"Search"]}),O.jsxs("button",{className:m?"on":"","aria-pressed":m,onClick:()=>{if(!m&&s.trim()&&s!==x.current){x.current=s;const A=N[0];if(A&&ml(A))y(Lu(A)),b(gl(A));else{const[P,F]=s.split("@");y(P.trim()),b(F?.trim()||"")}M("")}v(!0)},children:[O.jsx(Du,{}),"GPS coordinates"]})]}),m?O.jsxs("form",{className:"gps",onChange:()=>M(""),onSubmit:A=>{A.preventDefault();try{w(rp(p,S))}catch(P){M(P.message)}},children:[O.jsxs("label",{children:["Place name (optional)",O.jsx("input",{"data-focus":!0,autoFocus:!0,autoComplete:"off",value:p,onChange:A=>y(A.target.value),placeholder:"16th St. Mission, US"})]}),O.jsxs("label",{children:["Latitude, longitude",O.jsx("input",{required:!0,autoComplete:"off",value:S,onChange:A=>b(A.target.value),placeholder:"37.765062, -122.419694","aria-describedby":"gps-help"})]}),O.jsx("small",{id:"gps-help",children:"Paste decimal coordinates from a map. Use a minus sign for south or west."}),R&&O.jsx("p",{className:"error",role:"alert",children:R}),O.jsxs("label",{className:"datefield",children:["Arrival date (optional)",O.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),O.jsxs("button",{className:"primary wide",type:"submit",children:[O.jsx(Du,{}),o?"Save changes":"Add GPS stop"]})]}):O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"search",children:[O.jsx(N_,{}),O.jsx("input",{"data-focus":!0,placeholder:"City, airport code or landmark",autoComplete:"off",value:s,"aria-label":"Search places",onChange:A=>{l(A.target.value),g(0)},onKeyDown:A=>{if(A.key==="Enter"&&N[h]&&w(N[h]),A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();const P=Math.max(0,Math.min(N.length-1,h+(A.key==="ArrowDown"?1:-1)));g(P),document.getElementById("hit"+P)?.scrollIntoView({block:"nearest"})}}})]}),O.jsxs("label",{className:"datefield",children:["Arrival date (optional)",O.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),O.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),O.jsxs("div",{className:"results",children:[N.map((A,P)=>O.jsxs("button",{id:"hit"+P,className:h===P?"picked":"",onClick:()=>w(A),children:[O.jsx(Uy,{p:A},A[1]),O.jsxs("div",{children:[O.jsxs("strong",{children:[A[0]," ",A[5]&&" · "+A[5]]}),O.jsx("span",{children:ml(A)?gl(A):(A[6]?A[6]+", ":A[4]?A[4]+", ":"")+$p(A[1])})]}),O.jsx(Fx,{})]},P+A[0])),!N.length&&O.jsx("p",{children:i==="loading"?"Loading cities…":i==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Choose GPS coordinates above to place this stop."})]}),O.jsxs("p",{className:"hint",children:["You can also paste a name and coordinates here, like ",O.jsx("b",{children:"Mt Fuji @ 35.36, 138.73"}),"."]})]})]})}function z3({renderer:o,stops:e,config:i,close:s}){const[l,f]=te.useState(1080),[d,h]=te.useState(-1),[g,m]=te.useState(""),[v,p]=te.useState(),y=te.useRef(null),S=te.useRef("");te.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(S.current)},[]);async function b(){m(""),h(0);const x=new AbortController;y.current=x;try{await document.fonts.ready;const{renderMovie:N}=await m1(async()=>{const{renderMovie:P}=await import("./export-BGhEpTFT.js");return{renderMovie:P}},[],import.meta.url),{blob:w,type:A}=await N(o,e,i,l,x.signal,h);if(x.signal.aborted)return;S.current=URL.createObjectURL(w),p({url:S.current,type:A,size:w.size})}catch(N){x.signal.aborted||(m(N.message||"Export failed. Try 720p."),h(-1))}}const R=i.ratio==="16:9",M=l===1080?1920:1280;return O.jsxs(hl,{title:v?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[O.jsxs("p",{children:[R?M:l," × ",i.ratio==="9:16"?M:l,"  ·  ",i.seconds," ","seconds  ·  30 fps"]}),v?O.jsxs(O.Fragment,{children:[O.jsx("video",{controls:!0,playsInline:!0,src:v.url}),O.jsxs("a",{className:"primary wide",download:"wayfare-"+l+"p."+v.type,href:v.url,children:[O.jsx(Ix,{})," Download ",v.type.toUpperCase()," · ",(v.size/1e6).toFixed(1)," MB"]})]}):d<0?O.jsxs(O.Fragment,{children:[O.jsx("div",{className:"choice",children:[1080,720].map(x=>O.jsxs("button",{onClick:()=>f(x),className:l===x?"on":"",children:[x,"p ",x===1080?"Full HD":"HD"]},x))}),O.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&O.jsx("p",{className:"error",role:"alert",children:g}),O.jsxs("button",{className:"primary wide",onClick:b,children:["Create video ",O.jsx(Bx,{})]})]}):O.jsxs(O.Fragment,{children:[O.jsx("progress",{value:d,max:"1"}),O.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),O.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function P3(){const[o,e]=te.useState(zx.stops),[i,s]=te.useState({...wy,...zx.config}),l=te.useMemo(()=>Xx(o,i),[o,i.seconds,i.summary]),[f,d]=te.useState(),[h,g]=te.useState("loading"),[m,v]=te.useState(""),[p,y]=te.useState(""),[S,b]=te.useState(0),[R,M]=te.useState(!1),[x,N]=te.useState(""),[w,A]=te.useState(""),[P,F]=te.useState(""),B=te.useRef(-1),Y=te.useRef(null),[U,C]=te.useState(!0);te.useEffect(()=>{$E().then(()=>g("ok")).catch(()=>g("failed"))},[]),te.useEffect(()=>{try{localStorage.setItem(Dy,JSON.stringify({stops:o,config:i}))}catch{C(!1)}},[o,i]),te.useEffect(()=>{function V(Et){Et.target.closest("[data-popup]")||y("")}const pt=Et=>{Et.key==="Escape"&&y("")};return document.addEventListener("pointerdown",V),document.addEventListener("keydown",pt),()=>{document.removeEventListener("pointerdown",V),document.removeEventListener("keydown",pt)}},[]);function G(V=""){y(""),F(""),v(V)}function et(V){y(p===V?"":V)}function lt(V){e(V),y(""),M(!1),A(""),N(""),G()}function ut(V){b(V),G("search")}function it(V,pt){const Et=o.slice();Et[V]=pt,e(Et),y("")}function k(V,pt){if(V<0||pt<0||pt>=o.length||V===pt)return;const Et=[...o];Et.splice(pt,0,...Et.splice(V,1)),e(Et),y("")}async function ft(V){try{await navigator.clipboard.writeText(V),F("Copied"),setTimeout(()=>F(""),2200)}catch{document.querySelector("dialog textarea")?.select(),F("Selected — use Copy")}}const W=O.jsxs("button",{className:"ai",onClick:()=>G("ai"),children:[O.jsx("span",{className:"magic",children:O.jsx(GE,{})}),O.jsxs("span",{children:[O.jsx("strong",{children:"Get AI prompt"}),O.jsx("small",{children:"Turn travel notes into an itinerary"})]}),O.jsx(Y1,{})]}),vt=()=>G();return O.jsxs(O.Fragment,{children:[O.jsxs("header",{children:[O.jsxs("div",{className:"brand",children:[O.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),O.jsxs("div",{className:"actions",children:[O.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>G("help"),children:[O.jsx(Z1,{}),O.jsx("span",{children:"How it works"})]}),O.jsxs("button",{className:"primary export",disabled:!f||o.length<2,onClick:()=>G("export"),children:[O.jsx(Ix,{}),"Export video"]})]})]}),O.jsxs("main",{children:[O.jsxs("aside",{children:[O.jsxs("div",{className:"head",children:[O.jsxs("div",{className:"between",children:[O.jsx("h1",{children:"Your itinerary"}),O.jsxs("div",{className:"pop","data-popup":!0,children:[O.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>et("options"),children:O.jsx(aE,{})}),p==="options"&&O.jsxs("div",{className:"dropdown right",children:[O.jsxs("button",{onClick:()=>G("text"),disabled:!o.length,children:[O.jsx(sE,{}),"View as text"]}),O.jsxs("button",{onClick:()=>G("reset"),children:[O.jsx(Hx,{}),"Restore example"]}),O.jsxs("button",{onClick:()=>G("clear"),disabled:!o.length,children:[O.jsx(YE,{}),"Clear itinerary"]})]})]})]}),O.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",O.jsx("i",{}),ap(kx(o))," km"]}),O.jsxs("div",{className:"choice",children:[O.jsxs("button",{className:R?"":"on",onClick:()=>M(!1),children:[O.jsx(pE,{}),"Manual"]}),O.jsxs("button",{className:R?"on":"",onClick:()=>M(!0),children:[O.jsx(Q1,{}),"Paste itinerary"]})]})]}),O.jsx("div",{className:"scroll",ref:Y,children:R?O.jsxs("div",{className:"paste",children:[O.jsx("h3",{children:"Paste your route"}),O.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",O.jsx("button",{className:"inline",onClick:()=>G("ai"),children:"AI prompt"}),"."]}),O.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+sp,value:x,onChange:V=>{N(V.target.value),A("")}}),O.jsxs("div",{className:"between",children:[O.jsx("button",{className:"link",onClick:()=>{N(sp),A("")},children:"Use example"}),O.jsx("button",{className:"link",onClick:()=>{N(eu(o)),A("")},children:"Use current stops"})]}),w&&O.jsx("p",{className:"error",role:"alert",children:w}),O.jsxs("button",{className:"primary wide",disabled:!x.trim()||h==="loading",onClick:()=>{try{lt(eT(x))}catch(V){A(V.message)}},children:["Replace itinerary ",O.jsx(Bx,{})]}),O.jsxs("p",{className:"hint",children:["For a custom stop, use ",O.jsx("b",{children:"Name @ latitude, longitude"}),". For example",O.jsx("br",{}),O.jsx("b",{children:"| 16th St. Mission, US @ 37.765062, -122.419694 | Train"})]})]}):O.jsxs(O.Fragment,{children:[!o.length&&O.jsxs("div",{className:"empty",children:[O.jsx(Du,{}),O.jsx("h3",{children:"Where are you starting?"}),O.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),O.jsx("div",{className:"route",children:o.map((V,pt)=>{const Et=V.place,ce=Ox[Uu.indexOf(V.mode)];return O.jsxs("div",{className:"stop",onDragOver:z=>z.preventDefault(),onDrop:z=>{z.preventDefault(),k(B.current,pt),B.current=-1},children:[pt>0&&O.jsxs("div",{className:"leg",children:[O.jsxs("div",{className:"pop","data-popup":!0,children:[O.jsxs("button",{className:"travel","aria-label":"Travel to "+Et[0],onClick:()=>et("leg"+pt),children:[O.jsx(ce,{}),V.mode,O.jsx(wu,{})]}),p==="leg"+pt&&O.jsx("div",{className:"dropdown methods "+(pt>=3?"up":""),children:Uu.map((z,at)=>{const j=Ox[at];return O.jsxs("button",{onClick:()=>it(pt,{...V,mode:z}),children:[O.jsx(j,{}),z,z===V.mode&&O.jsx(pl,{})]},z)})})]}),O.jsx("span",{className:"leg-divider"}),O.jsxs("label",{className:"speed "+((V.speed??1)!==1?"adjusted":""),title:"Speed relative to other legs. The total video length stays fixed.",children:[O.jsx(uE,{}),V.speed??1,"×",O.jsx(wu,{}),O.jsx("select",{"aria-label":"Speed to "+Et[0]+" (leg "+pt+")",value:V.speed??1,onChange:z=>it(pt,{...V,speed:Number(z.target.value)}),children:Bu.map(z=>O.jsxs("option",{value:z,children:[z,"×"]},z))})]}),O.jsx("span",{className:"leg-time",title:l.frames[pt-1]+" frames at 30 fps",children:l.frames[pt-1]<3?l.frames[pt-1]+"f":(l.frames[pt-1]/30).toFixed(1)+"s"})]}),O.jsxs("div",{className:"entry",children:[O.jsxs("div",{className:"pop handle","data-popup":!0,children:[O.jsx("button",{draggable:!0,"aria-label":"Move "+Et[0],title:"Drag or move stop",onClick:()=>et("move"+pt),onDragStart:z=>{B.current=pt,z.dataTransfer.setData("text/plain",String(pt))},onDragEnd:()=>B.current=-1,children:O.jsx(dE,{})}),p==="move"+pt&&O.jsxs("div",{className:"dropdown "+(pt>=3?"up":""),children:[O.jsxs("button",{disabled:!pt,onClick:()=>k(pt,pt-1),children:[O.jsx(z1,{}),"Move up"]}),O.jsxs("button",{disabled:pt===o.length-1,onClick:()=>k(pt,pt+1),children:[O.jsx(N1,{}),"Move down"]})]})]}),O.jsxs("button",{className:"place",onClick:()=>ut(pt),children:[O.jsx(Uy,{p:Et},Et[1]),O.jsxs("div",{children:[O.jsxs("strong",{children:[Et[0],Et[5]?" · "+Et[5]:""]}),O.jsx("span",{children:ml(Et)?gl(Et):$p(Et[1])})]})]}),O.jsxs("label",{className:"date",title:"Edit arrival date",children:[O.jsx(G1,{}),Vx(V.date)||"Date",O.jsx("input",{type:"date",value:V.date,"aria-label":Et[0]+" date",onClick:z=>{try{z.currentTarget.showPicker()}catch{}},onChange:z=>it(pt,{...V,date:z.target.value})})]}),O.jsx("button",{className:"icon remove","aria-label":"Remove "+Et[0],onClick:()=>e(o.filter((z,at)=>pt!==at)),children:O.jsx(Gx,{})})]})]},pt)})}),O.jsxs("button",{className:"add",disabled:o.length>=vl,onClick:()=>ut(o.length),children:[O.jsx(Fx,{}),o.length>=vl?"120 stop limit":"Add stop"]})]})}),O.jsxs("div",{className:"foot",children:[W,!U&&O.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),O.jsx(N3,{stops:o,config:i,setConfig:s,onReady:d,blocked:m==="export"})]}),m==="search"&&O.jsx(hl,{title:S===o.length?"Add stop":"Edit stop",close:vt,children:O.jsx(O3,{ready:h,stop:o[S],choose:V=>{const pt=S===o.length;it(S,V),vt(),pt&&requestAnimationFrame(()=>Y.current?.scrollTo({top:Y.current.scrollHeight,behavior:"smooth"}))}})}),(m==="ai"||m==="text")&&O.jsxs(hl,{title:m==="ai"?"Get AI prompt":"Your itinerary as text",close:vt,children:[O.jsx("p",{children:m==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),O.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:V=>V.currentTarget.select(),value:m==="ai"?z_:eu(o)}),O.jsxs("div",{className:"buttons",children:[O.jsx("button",{className:"secondary",onClick:()=>{m==="text"&&N(eu(o)),M(!0),vt(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),O.jsxs("button",{className:"primary",onClick:()=>ft(m==="ai"?z_:eu(o)),children:[P?O.jsx(pl,{}):O.jsx(eE,{}),P||(m==="ai"?"Copy prompt":"Copy text")]})]})]}),m==="help"&&O.jsxs(hl,{title:"How it works",close:vt,children:[O.jsx("h3",{children:"1. Build your route"}),O.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them. A slower speed gives that leg more time within the selected duration. Changing every speed by the same factor leaves the timing unchanged."}),O.jsxs("p",{children:["For a station, trailhead or other precise stop, choose ",O.jsx("b",{children:"GPS coordinates"})," when adding or editing a stop. You can also paste ",O.jsx("b",{children:"Name, US @ latitude, longitude"}),". The country code is optional. The coordinates stay in your browser and are included when you copy the itinerary."]}),O.jsx("h3",{children:"2. Preview your journey"}),O.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),O.jsx("h3",{children:"3. Download your video"}),O.jsx("p",{children:"New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),O.jsxs("p",{className:"privacy",children:[O.jsx(zE,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),O.jsxs("small",{children:["Imagery by NASA Earth Observatory, USDA and USGS The National Map, with modified Copernicus Sentinel data (2026). ",_3,". Terrain from NOAA ETOPO and Mapzen."," ",O.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",O.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",O.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),O.jsx("button",{className:"primary wide",onClick:vt,children:"Got it"})]}),(m==="clear"||m==="reset")&&O.jsxs(hl,{title:m==="clear"?"Clear itinerary?":"Restore example?",close:vt,children:[O.jsx("p",{children:"This will replace all stops and any text you have pasted."}),O.jsxs("div",{className:"buttons",children:[O.jsx("button",{className:"secondary",onClick:vt,children:"Cancel"}),O.jsx("button",{className:"primary",onClick:()=>lt(m==="clear"?[]:Iu),children:m==="clear"?"Clear itinerary":"Restore example"})]})]}),m==="export"&&f&&O.jsx(z3,{renderer:f,config:i,stops:o,close:vt})]})}b1.createRoot(document.getElementById("root")).render(O.jsx(P3,{}));export{E3 as a,Ay as b,b3 as i,g3 as l,_3 as w};
