(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();const YM="modulepreload",WM=function(o,e){return new URL(o,e).href},av={},ZM=function(e,a,s){let c=Promise.resolve();if(a&&a.length>0){let m=function(v){return Promise.all(v.map(p=>Promise.resolve(p).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");c=m(a.map(v=>{if(v=WM(v,s),v in av)return;av[v]=!0;const p=v.endsWith(".css"),x=p?'[rel="stylesheet"]':"";if(s)for(let T=d.length-1;T>=0;T--){const A=d[T];if(A.href===v&&(!p||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${x}`))return;const M=document.createElement("link");if(M.rel=p?"stylesheet":YM,p||(M.as="script"),M.crossOrigin="",M.href=v,g&&M.setAttribute("nonce",g),document.head.appendChild(M),p)return new Promise((T,A)=>{M.addEventListener("load",T),M.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${v}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return c.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var rh={exports:{}},el={};var rv;function KM(){if(rv)return el;rv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:d,ref:c!==void 0?c:null,props:f}}return el.Fragment=e,el.jsx=a,el.jsxs=a,el}var sv;function QM(){return sv||(sv=1,rh.exports=KM()),rh.exports}var F=QM(),sh={exports:{}},fe={};var ov;function JM(){if(ov)return fe;ov=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(O){return O===null||typeof O!="object"?null:(O=M&&O[M]||O["@@iterator"],typeof O=="function"?O:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function U(O,ct,K){this.props=O,this.context=ct,this.refs=y,this.updater=K||A}U.prototype.isReactComponent={},U.prototype.setState=function(O,ct){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ct,"setState")},U.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function L(){}L.prototype=U.prototype;function w(O,ct,K){this.props=O,this.context=ct,this.refs=y,this.updater=K||A}var H=w.prototype=new L;H.constructor=w,S(H,U.prototype),H.isPureReactComponent=!0;var P=Array.isArray;function B(){}var q={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(O,ct,K){var st=K.ref;return{$$typeof:o,type:O,key:ct,ref:st!==void 0?st:null,props:K}}function V(O,ct){return C(O.type,ct,O.props)}function nt(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function lt(O){var ct={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(K){return ct[K]})}var _t=/\/+/g;function ft(O,ct){return typeof O=="object"&&O!==null&&O.key!=null?lt(""+O.key):ct.toString(36)}function G(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(B,B):(O.status="pending",O.then(function(ct){O.status==="pending"&&(O.status="fulfilled",O.value=ct)},function(ct){O.status==="pending"&&(O.status="rejected",O.reason=ct)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function rt(O,ct,K,st,Tt){var St=typeof O;(St==="undefined"||St==="boolean")&&(O=null);var bt=!1;if(O===null)bt=!0;else switch(St){case"bigint":case"string":case"number":bt=!0;break;case"object":switch(O.$$typeof){case o:case e:bt=!0;break;case v:return bt=O._init,rt(bt(O._payload),ct,K,st,Tt)}}if(bt)return Tt=Tt(O),bt=st===""?"."+ft(O,0):st,P(Tt)?(K="",bt!=null&&(K=bt.replace(_t,"$&/")+"/"),rt(Tt,ct,K,"",function(I){return I})):Tt!=null&&(nt(Tt)&&(Tt=V(Tt,K+(Tt.key==null||O&&O.key===Tt.key?"":(""+Tt.key).replace(_t,"$&/")+"/")+bt)),ct.push(Tt)),1;bt=0;var Et=st===""?".":st+":";if(P(O))for(var jt=0;jt<O.length;jt++)st=O[jt],St=Et+ft(st,jt),bt+=rt(st,ct,K,St,Tt);else if(jt=T(O),typeof jt=="function")for(O=jt.call(O),jt=0;!(st=O.next()).done;)st=st.value,St=Et+ft(st,jt++),bt+=rt(st,ct,K,St,Tt);else if(St==="object"){if(typeof O.then=="function")return rt(G(O),ct,K,st,Tt);throw ct=String(O),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return bt}function j(O,ct,K){if(O==null)return O;var st=[],Tt=0;return rt(O,st,"","",function(St){return ct.call(K,St,Tt++)}),st}function tt(O){if(O._status===-1){var ct=O._result,K=ct();K.then(function(st){(O._status===0||O._status===-1)&&(O._status=1,O._result=st,K.status===void 0&&(K.status="fulfilled",K.value=st))},function(st){(O._status===0||O._status===-1)&&(O._status=2,O._result=st,K.status===void 0&&(K.status="rejected",K.reason=st))}),O._status===-1&&(O._status=0,O._result=K)}if(O._status===1)return O._result.default;throw O._result}var dt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function it(O){var ct=q.T,K={};K.types=ct!==null?ct.types:null,q.T=K;try{var st=O(),Tt=q.S;Tt!==null&&Tt(K,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(B,dt)}catch(St){dt(St)}finally{ct!==null&&K.types!==null&&(ct.types=K.types),q.T=ct}}function Pt(O){var ct=q.T;if(ct!==null){var K=ct.types;K===null?ct.types=[O]:K.indexOf(O)===-1&&K.push(O)}else it(Pt.bind(null,O))}var It={map:j,forEach:function(O,ct,K){j(O,function(){ct.apply(this,arguments)},K)},count:function(O){var ct=0;return j(O,function(){ct++}),ct},toArray:function(O){return j(O,function(ct){return ct})||[]},only:function(O){if(!nt(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return fe.Activity=p,fe.Children=It,fe.Component=U,fe.Fragment=a,fe.Profiler=c,fe.PureComponent=w,fe.StrictMode=s,fe.Suspense=g,fe.ViewTransition=x,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,fe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return q.H.useMemoCache(O)}},fe.addTransitionType=Pt,fe.cache=function(O){return function(){return O.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(O,ct,K){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var st=S({},O.props),Tt=O.key;if(ct!=null)for(St in ct.key!==void 0&&(Tt=""+ct.key),ct)!D.call(ct,St)||St==="key"||St==="__self"||St==="__source"||St==="ref"&&ct.ref===void 0||(st[St]=ct[St]);var St=arguments.length-2;if(St===1)st.children=K;else if(1<St){for(var bt=Array(St),Et=0;Et<St;Et++)bt[Et]=arguments[Et+2];st.children=bt}return C(O.type,Tt,st)},fe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:f,_context:O},O},fe.createElement=function(O,ct,K){var st,Tt={},St=null;if(ct!=null)for(st in ct.key!==void 0&&(St=""+ct.key),ct)D.call(ct,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(Tt[st]=ct[st]);var bt=arguments.length-2;if(bt===1)Tt.children=K;else if(1<bt){for(var Et=Array(bt),jt=0;jt<bt;jt++)Et[jt]=arguments[jt+2];Tt.children=Et}if(O&&O.defaultProps)for(st in bt=O.defaultProps,bt)Tt[st]===void 0&&(Tt[st]=bt[st]);return C(O,St,Tt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(O){return{$$typeof:h,render:O}},fe.isValidElement=nt,fe.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:tt}},fe.memo=function(O,ct){return{$$typeof:m,type:O,compare:ct===void 0?null:ct}},fe.startTransition=it,fe.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},fe.use=function(O){return q.H.use(O)},fe.useActionState=function(O,ct,K){return q.H.useActionState(O,ct,K)},fe.useCallback=function(O,ct){return q.H.useCallback(O,ct)},fe.useContext=function(O){return q.H.useContext(O)},fe.useDebugValue=function(){},fe.useDeferredValue=function(O,ct){return q.H.useDeferredValue(O,ct)},fe.useEffect=function(O,ct){return q.H.useEffect(O,ct)},fe.useEffectEvent=function(O){return q.H.useEffectEvent(O)},fe.useId=function(){return q.H.useId()},fe.useImperativeHandle=function(O,ct,K){return q.H.useImperativeHandle(O,ct,K)},fe.useInsertionEffect=function(O,ct){return q.H.useInsertionEffect(O,ct)},fe.useLayoutEffect=function(O,ct){return q.H.useLayoutEffect(O,ct)},fe.useMemo=function(O,ct){return q.H.useMemo(O,ct)},fe.useOptimistic=function(O,ct){return q.H.useOptimistic(O,ct)},fe.useReducer=function(O,ct,K){return q.H.useReducer(O,ct,K)},fe.useRef=function(O){return q.H.useRef(O)},fe.useState=function(O){return q.H.useState(O)},fe.useSyncExternalStore=function(O,ct,K){return q.H.useSyncExternalStore(O,ct,K)},fe.useTransition=function(){return q.H.useTransition()},fe.version="19.3.1",fe}var lv;function Bp(){return lv||(lv=1,sh.exports=JM()),sh.exports}var ae=Bp(),oh={exports:{}},nl={},lh={exports:{}},ch={};var cv;function $M(){return cv||(cv=1,(function(o){function e(G,rt){var j=G.length;G.push(rt);t:for(;0<j;){var tt=j-1>>>1,dt=G[tt];if(0<c(dt,rt))G[tt]=rt,G[j]=dt,j=tt;else break t}}function a(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var rt=G[0],j=G.pop();if(j!==rt){G[0]=j;t:for(var tt=0,dt=G.length,it=dt>>>1;tt<it;){var Pt=2*(tt+1)-1,It=G[Pt],O=Pt+1,ct=G[O];if(0>c(It,j))O<dt&&0>c(ct,It)?(G[tt]=ct,G[O]=j,tt=O):(G[tt]=It,G[Pt]=j,tt=Pt);else if(O<dt&&0>c(ct,j))G[tt]=ct,G[O]=j,tt=O;else break t}}return rt}function c(G,rt){var j=G.sortIndex-rt.sortIndex;return j!==0?j:G.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],v=1,p=null,x=3,M=!1,T=!1,A=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(G){for(var rt=a(m);rt!==null;){if(rt.callback===null)s(m);else if(rt.startTime<=G)s(m),rt.sortIndex=rt.expirationTime,e(g,rt);else break;rt=a(m)}}function H(G){if(A=!1,w(G),!T)if(a(g)!==null)T=!0,P||(P=!0,nt());else{var rt=a(m);rt!==null&&ft(H,rt.startTime-G)}}var P=!1,B=-1,q=5,D=-1;function C(){return S?!0:!(o.unstable_now()-D<q)}function V(){if(S=!1,P){var G=o.unstable_now();D=G;var rt=!0;try{t:{T=!1,A&&(A=!1,U(B),B=-1),M=!0;var j=x;try{e:{for(w(G),p=a(g);p!==null&&!(p.expirationTime>G&&C());){var tt=p.callback;if(typeof tt=="function"){p.callback=null,x=p.priorityLevel;var dt=tt(p.expirationTime<=G);if(G=o.unstable_now(),typeof dt=="function"){p.callback=dt,w(G),rt=!0;break e}p===a(g)&&s(g),w(G)}else s(g);p=a(g)}if(p!==null)rt=!0;else{var it=a(m);it!==null&&ft(H,it.startTime-G),rt=!1}}break t}finally{p=null,x=j,M=!1}rt=void 0}}finally{rt?nt():P=!1}}}var nt;if(typeof L=="function")nt=function(){L(V)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,_t=lt.port2;lt.port1.onmessage=V,nt=function(){_t.postMessage(null)}}else nt=function(){y(V,0)};function ft(G,rt){B=y(function(){G(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(G){switch(x){case 1:case 2:case 3:var rt=3;break;default:rt=x}var j=x;x=rt;try{return G()}finally{x=j}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(G,rt){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var j=x;x=G;try{return rt()}finally{x=j}},o.unstable_scheduleCallback=function(G,rt,j){var tt=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?tt+j:tt):j=tt,G){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=j+dt,G={id:v++,callback:rt,priorityLevel:G,startTime:j,expirationTime:dt,sortIndex:-1},j>tt?(G.sortIndex=j,e(m,G),a(g)===null&&G===a(m)&&(A?(U(B),B=-1):A=!0,ft(H,j-tt))):(G.sortIndex=dt,e(g,G),T||M||(T=!0,P||(P=!0,nt()))),G},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(G){var rt=x;return function(){var j=x;x=rt;try{return G.apply(this,arguments)}finally{x=j}}}})(ch)),ch}var uv;function tE(){return uv||(uv=1,lh.exports=$M()),lh.exports}var uh={exports:{}},wn={};var fv;function eE(){if(fv)return wn;fv=1;var o=Bp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,x)},wn.flushSync=function(v){var p=g.T,x=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=p,s.p=x,s.d.f()}},wn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},wn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,p){return v(p)},wn.useFormState=function(v,p,x){return g.H.useFormState(v,p,x)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var dv;function nE(){if(dv)return uh.exports;dv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),uh.exports=eE(),uh.exports}var hv;function iE(){if(hv)return nl;hv=1;var o=tE(),e=Bp(),a=nE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var i=t,r=n;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return g(l),t;if(u===r)return g(l),n;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var _=!1,b=l.child;b;){if(b===i){_=!0,i=l,r=u;break}if(b===r){_=!0,r=l,i=u;break}b=b.sibling}if(!_){for(b=u.child;b;){if(b===i){_=!0,i=u,r=l;break}if(b===r){_=!0,r=u,i=l;break}b=b.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,i,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,i,r,l,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],i=x(t);return i===null||A(n,t,i.child,{foundSelf:!1}),n}function A(t,n,i,r){for(;i!==null;){if(i===n)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&A(t,n,i.child,r))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function L(t,n,i){return t===i?!0:t===n?(y=t,!0):!1}function w(t,n,i){return t===i?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var u=n;u;u=i(u))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)n=i(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var B=Object.assign,q=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),it=Symbol.for("react.activity"),Pt=Symbol.for("react.legacy_hidden"),It=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),K=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=K&&t[K]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function St(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case lt:return"Profiler";case nt:return"StrictMode";case rt:return"Suspense";case j:return"SuspenseList";case it:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ft:return t.displayName||"Context";case _t:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:St(t.type)||"Memo";case dt:n=t._payload,t=t._init;try{return St(t(n))}catch{}}return null}var bt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I={pending:!1,data:null,method:null,action:null},Me=[],le=-1;function te(t){return{current:t}}function Lt(t){0>le||(t.current=Me[le],Me[le]=null,le--)}function $t(t,n){le++,Me[le]=t.current,t.current=n}var Vt=te(null),ce=te(null),Ie=te(null),Qt=te(null);function N(t,n){switch($t(Ie,n),$t(ce,t),$t(Vt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?h_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=h_(n),t=p_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Vt),$t(Vt,t)}function E(){Lt(Vt),Lt(ce),Lt(Ie)}function J(t){var n=t.memoizedState;n!==null&&(zs._currentValue=n.memoizedState,$t(Qt,t)),n=Vt.current;var i=p_(n,t.type);n!==i&&($t(ce,t),$t(Vt,i))}function mt(t){ce.current===t&&(Lt(Vt),Lt(ce)),Qt.current===t&&(Lt(Qt),zs._currentValue=I)}var yt,gt;function Bt(t){if(yt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);yt=n&&n[1]||"",gt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+gt}var Dt=!1;function Wt(t,n){if(!t||Dt)return"";Dt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(zt){var Y=zt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(zt){Y=zt}xt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){Y=zt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(zt){if(zt&&Y&&typeof zt.stack=="string")return[zt.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],b=u[1];if(_&&b){var z=_.split(`
`),Z=b.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===Z.length)for(r=z.length-1,l=Z.length-1;1<=r&&0<=l&&z[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==Z[l]){var ot=`
`+z[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Bt(i):""}function ee(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Wt(t.type,!1);case 11:return Wt(t.type.render,!1);case 1:return Wt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function Rt(t){try{var n="",i=null;do n+=ee(t,i),i=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ut=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,Xt=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,he=o.unstable_requestPaint,X=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,At=o.unstable_NormalPriority,Mt=o.unstable_LowPriority,Jt=o.unstable_IdlePriority,de=o.log,Xe=o.unstable_setDisableYieldValue,be=null,en=null;function pn(t){if(typeof de=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(be,t)}catch{}}var Dn=Math.clz32?Math.clz32:Al,Qi=Math.log,uo=Math.LN2;function Al(t){return t>>>=0,t===0?32:31-(Qi(t)/uo|0)|0}var ur=256,Ji=262144,fr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function dr(t,n,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?l=li(r):(_&=b,_!==0?l=li(_):i||(i=b&~t,i!==0&&(l=li(i))))):(b=r&~u,b!==0?l=li(b):_!==0?l=li(_):i||(i=r&~t,i!==0&&(l=li(i)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,i=n&-n,u>=i||u===32&&(i&4194048)!==0)?n:l}function Ea(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Rl(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var r=31-Dn(i),l=1<<r;n|=t[r],i&=~l}return n}function Nu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=fr;return fr<<=1,(fr&62914560)===0&&(fr=4194304),t}function fo(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function hr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Lu(t,n,i,r,l,u){var _=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,Z=t.hiddenUpdates;for(i=_&~i;0<i;){var ot=31-Dn(i),xt=1<<ot;b[ot]=0,z[ot]=-1;var Y=Z[ot];if(Y!==null)for(Z[ot]=null,ot=0;ot<Y.length;ot++){var at=Y[ot];at!==null&&(at.lane&=-536870913)}i&=~xt}r!==0&&R(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function R(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Q(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&n|t[r]&n&&(t[r]|=n),i&=~l}}function ht(t,n){var i=n&-n;return i=(i&42)!==0?1:pt(i),(i&(t.suspendedLanes|n))!==0?0:i}function pt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ct(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:Q_(t.type))}function Ht(t,n){var i=jt.p;try{return jt.p=t,n()}finally{jt.p=i}}var kt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+kt,Zt="__reactProps$"+kt,oe="__reactContainer$"+kt,re="__reactEvents$"+kt,Se="__reactListeners$"+kt,Be="__reactHandles$"+kt,Je="__reactResources$"+kt,Oe="__reactMarker$"+kt,De="__reactLoad$"+kt;function se(t){delete t[Nt],delete t[Zt],delete t[Se],delete t[Be]}function ze(t){var n;if(n=t[Nt])return n;for(var i=t.parentNode;i;){if(n=i[oe]||i[Nt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=U_(t);t!==null;){if(i=t[Nt])return i;t=U_(t)}return n}t=i,i=t.parentNode}return null}function xe(t){if(t=t[Nt]||t[oe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ue(t){t[Oe]=!0}function Ta(t){t[De]=void 0}var Ze=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Jr={},Oi={};function dy(t){return Ut.call(Oi,t)?!0:Ut.call(Jr,t)?!1:Un.test(t)?Oi[t]=!0:(Jr[t]=!0,!1)}var Ne=!1;function $p(){var t=Ne;return Ne=!1,t}function wl(t,n,i){if(dy(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function Dl(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function $i(t,n,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function tm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hy(t,n,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ou(t){if(!t._valueTracker){var n=tm(t)?"checked":"value";t._valueTracker=hy(t,n,""+t[n])}}function em(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return t&&(r=tm(t)?t.checked?"true":"false":t.value),t=r,t!==i?(n.setValue(t),!0):!1}var py=/[\n"\\]/g;function ci(t){return t.replace(py,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zu(t,n,i,r,l,u,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Pu(t,Kn(t.value)):Pu(t,Kn(n)):i!=null?Pu(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Kn(b):t.removeAttribute("name")}function nm(t,n,i,r,l,u,_,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Ou(t);return}i=i!=null?""+Kn(i):"",n=n!=null?""+Kn(n):i,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ou(t)}function Pu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $r(t,n,i,r){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function im(t,n,i){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Kn(i):""}function am(t,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(s(92));if(bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=Kn(n),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Ou(t)}function ts(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var my=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rm(t,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,i):typeof i!="number"||i===0||my.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function sm(t,n,i){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&i[l]!==r&&(rm(t,l,r),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&rm(t,u,n[u])}function Iu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_y=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return _y.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Bu=null;function Fu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var es=null,ns=null;function om(t){var n=xe(t);if(n&&(t=n.stateNode)){var i=t[Zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(zu(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==t&&r.form===t.form){var l=r[Zt]||null;if(!l)throw Error(s(90));zu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===t.form&&em(r)}break t;case"textarea":im(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&$r(t,!!i.multiple,n,!1)}}}var Hu=!1;function lm(t,n,i){if(Hu)return t(n,i);Hu=!0;try{var r=t(n);return r}finally{if(Hu=!1,(es!==null||ns!==null)&&(Uc(),es&&(n=es,t=ns,ns=es=null,om(n),t)))for(n=0;n<t.length;n++)om(t[n])}}function ho(t,n){var i=t.stateNode;if(i===null)return null;var r=i[Zt]||null;if(r===null)return null;i=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,n,typeof i));return i}var ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gu=!1;if(ta)try{var po={};Object.defineProperty(po,"passive",{get:function(){Gu=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Gu=!1}var ba=null,Vu=null,Nl=null;function cm(){if(Nl)return Nl;var t,n=Vu,i=n.length,r,l="value"in ba?ba.value:ba.textContent,u=l.length;for(t=0;t<i&&n[t]===l[t];t++);var _=i-t;for(r=1;r<=_&&n[i-r]===l[u-r];r++);return Nl=l.slice(t,1<r?1-r:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function um(){return!1}function In(t){function n(i,r,l,u,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(i=t[b],this[b]=i?i(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ol:um,this.isPropagationStopped=um,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=In(Aa),mo=B({},Aa,{view:0,detail:0}),vy=In(mo),ku,Xu,go,Pl=B({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ju,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(ku=t.screenX-go.screenX,Xu=t.screenY-go.screenY):Xu=ku=0,go=t),ku)},movementY:function(t){return"movementY"in t?t.movementY:Xu}}),fm=In(Pl),xy=B({},Pl,{dataTransfer:0}),yy=In(xy),Sy=B({},mo,{relatedTarget:0}),qu=In(Sy),My=B({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ey=In(My),Ty=B({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),by=In(Ty),Ay=B({},Aa,{data:0}),dm=In(Ay),Ry={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=wy[t])?!!n[t]:!1}function ju(){return Dy}var Uy=B({},mo,{key:function(t){if(t.key){var n=Ry[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Cy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ju,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ny=In(Uy),Ly=B({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hm=In(Ly),Oy=B({},Aa,{submitter:0}),zy=In(Oy),Py=B({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ju}),Iy=In(Py),By=B({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fy=In(By),Hy=B({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Gy=In(Hy),Vy=B({},Aa,{newState:0,oldState:0,source:0}),ky=In(Vy),Xy=[9,13,27,32],Yu=ta&&"CompositionEvent"in window,_o=null;ta&&"documentMode"in document&&(_o=document.documentMode);var qy=ta&&"TextEvent"in window&&!_o,pm=ta&&(!Yu||_o&&8<_o&&11>=_o),mm=" ",gm=!1;function _m(t,n){switch(t){case"keyup":return Xy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var is=!1;function jy(t,n){switch(t){case"compositionend":return vm(n);case"keypress":return n.which!==32?null:(gm=!0,mm);case"textInput":return t=n.data,t===mm&&gm?null:t;default:return null}}function Yy(t,n){if(is)return t==="compositionend"||!Yu&&_m(t,n)?(t=cm(),Nl=Vu=ba=null,is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return pm&&n.locale!=="ko"?null:n.data;default:return null}}var Wy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Wy[t.type]:n==="textarea"}function ym(t,n,i,r){es?ns?ns.push(r):ns=[r]:es=r,n=Ic(n,"onChange"),0<n.length&&(i=new zl("onChange","change",null,i,r),t.push({event:i,listeners:n}))}var vo=null,xo=null;function Zy(t){o_(t,0)}function Il(t){var n=mn(t);if(em(n))return t}function Sm(t,n){if(t==="change")return n}var Mm=!1;if(ta){var Wu;if(ta){var Zu="oninput"in document;if(!Zu){var Em=document.createElement("div");Em.setAttribute("oninput","return;"),Zu=typeof Em.oninput=="function"}Wu=Zu}else Wu=!1;Mm=Wu&&(!document.documentMode||9<document.documentMode)}function Tm(){vo&&(vo.detachEvent("onpropertychange",bm),xo=vo=null)}function bm(t){if(t.propertyName==="value"&&Il(xo)){var n=[];ym(n,xo,t,Fu(t)),lm(Zy,n)}}function Ky(t,n,i){t==="focusin"?(Tm(),vo=n,xo=i,vo.attachEvent("onpropertychange",bm)):t==="focusout"&&Tm()}function Qy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(xo)}function Jy(t,n){if(t==="click")return Il(n)}function $y(t,n){if(t==="input"||t==="change")return Il(n)}function tS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:tS;function yo(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ut.call(n,l)||!Qn(t[l],n[l]))return!1}return!0}function Ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Am(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Rm(t,n){var i=Am(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=n&&r>=n)return{node:i,offset:n-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=Am(i)}}function Cm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Cm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function wm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ku(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Ku(t.document)}return n}function Qu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var eS=ta&&"documentMode"in document&&11>=document.documentMode,as=null,Ju=null,So=null,$u=!1;function Dm(t,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;$u||as==null||as!==Ku(r)||(r=as,"selectionStart"in r&&Qu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),So&&yo(So,r)||(So=r,r=Ic(Ju,"onSelect"),0<r.length&&(n=new zl("onSelect","select",null,n,i),t.push({event:n,listeners:r}),n.target=as)))}function pr(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var rs={animationend:pr("Animation","AnimationEnd"),animationiteration:pr("Animation","AnimationIteration"),animationstart:pr("Animation","AnimationStart"),transitionrun:pr("Transition","TransitionRun"),transitionstart:pr("Transition","TransitionStart"),transitioncancel:pr("Transition","TransitionCancel"),transitionend:pr("Transition","TransitionEnd")},tf={},Um={};ta&&(Um=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function mr(t){if(tf[t])return tf[t];if(!rs[t])return t;var n=rs[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in Um)return tf[t]=n[i];return t}var Nm=mr("animationend"),Lm=mr("animationiteration"),Om=mr("animationstart"),nS=mr("transitionrun"),iS=mr("transitionstart"),aS=mr("transitioncancel"),zm=mr("transitionend"),Pm=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function yi(t,n){Pm.set(t,n),ln(n,[t])}var rS=0;function ea(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var i=rS++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function Im(t){if(t==null||typeof t=="string")return t;var n=null,i=bs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function na(t,n){return t=Im(t),n=Im(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],ss=0,nf=0;function Fl(){for(var t=ss,n=nf=ss=0;n<t;){var i=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var l=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}u!==0&&Bm(i,l,u)}}function Hl(t,n,i,r){ui[ss++]=t,ui[ss++]=n,ui[ss++]=i,ui[ss++]=r,nf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function af(t,n,i,r){return Hl(t,n,i,r),Gl(t)}function gr(t,n){return Hl(t,null,null,n),Gl(t)}function Bm(t,n,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=t.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Dn(i),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=i|536870912),u):null}function Gl(t){if(50<ko)throw ko=0,Dc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var os={};function sS(t,n,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,i,r){return new sS(t,n,i,r)}function rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ia(t,n){var i=t.alternate;return i===null?(i=Vn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Fm(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,i,r,l,u){var _=0;if(r=t,typeof r=="function")rf(r)&&(_=1);else if(typeof r=="string")_=OM(t,i,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case it:return t=Vn(31,i,n,l),t.elementType=it,t.lanes=u,t;case V:return _r(i.children,l,u,n);case nt:_=8,l|=24;break;case lt:return t=Vn(12,i,n,l|2),t.elementType=lt,t.lanes=u,t;case rt:return t=Vn(13,i,n,l),t.elementType=rt,t.lanes=u,t;case j:return t=Vn(19,i,n,l),t.elementType=j,t.lanes=u,t;case Pt:case O:return t=l|32,t=Vn(30,i,n,t),t.elementType=O,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:_=10;break t;case _t:_=9;break t;case G:_=11;break t;case tt:_=14;break t;case dt:_=16,r=null;break t}_=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(_,i,n,l),n.elementType=t,n.type=r,n.lanes=u,n}function _r(t,n,i,r){return t=Vn(7,t,r,n),t.lanes=i,t}function sf(t,n,i){return t=Vn(6,t,null,n),t.lanes=i,t}function Hm(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function of(t,n,i){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Gm=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var i=Gm.get(t);return i!==void 0?i:(n={value:t,source:n,stack:Rt(n)},Gm.set(t,n),n)}return{value:t,source:n,stack:Rt(n)}}var ls=[],cs=0,kl=null,Mo=0,di=[],hi=0,Ra=null,Pi=1,Ii="";function aa(t,n){ls[cs++]=Mo,ls[cs++]=kl,kl=t,Mo=n}function Vm(t,n,i){di[hi++]=Pi,di[hi++]=Ii,di[hi++]=Ra,Ra=t;var r=Pi;t=Ii;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var u=32-Dn(n)+l;if(30<u){var _=l-l%5;u=(r&(1<<_)-1).toString(32),r>>=_,l-=_,Pi=1<<32-Dn(n)+l|i<<l|r,Ii=u+t}else Pi=1<<u|i<<l|r,Ii=t}function Xl(t){t.return!==null&&(aa(t,1),Vm(t,1,0))}function lf(t){for(;t===kl;)kl=ls[--cs],ls[cs]=null,Mo=ls[--cs],ls[cs]=null;for(;t===Ra;)Ra=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null,Pi=di[--hi],di[hi]=null}function km(t,n){di[hi++]=Pi,di[hi++]=Ii,di[hi++]=Ra,Pi=n.id,Ii=n.overflow,Ra=t}var yn=null,Ke=null,ye=!1,Ca=null,pi=!1,cf=Error(s(519));function wa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(fi(n,t)),cf}function Xm(t){var n=t.stateNode,i=t.type,r=t.memoizedProps;switch(n[Nt]=t,n[Zt]=r,i){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(i=0;i<qo.length;i++)Te(qo[i],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),nm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),am(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||f_(n.textContent,i)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||wa(t,!0)}function ql(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function us(t){if(t!==yn)return!1;if(!ye)return ql(t),ye=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Fd(t.type,t.memoizedProps)),i=!i),i&&Ke&&wa(t),ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=D_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=D_(t)}else n===27?(n=Ke,qa(t.type)?(t=Wd,Wd=null,Ke=t):Ke=n):Ke=yn?gi(t.stateNode.nextSibling):null;return!0}function vr(){Ke=yn=null,ye=!1}function uf(){var t=Ca;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Ca=null),t}function Eo(t){Ca===null?Ca=[t]:Ca.push(t)}var ff=te(null),xr=null,ra=null;function Da(t,n,i){$t(ff,n._currentValue),n._currentValue=i}function sa(t){t._currentValue=ff.current,Lt(ff)}function jl(t,n,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===i)break;t=t.return}}function df(t,n,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var _=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var z=0;z<n.length;z++)if(b.context===n[z]){u.lanes|=i,b=u.alternate,b!==null&&(b.lanes|=i),jl(u.return,i,t),r||(_=null);break t}u=b.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,u=_.alternate,u!==null&&(u.lanes|=i),jl(_,i,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),jl(l.return,i,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function yr(t,n,i,r){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=l.type;Qn(l.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(l===Qt.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}l=l.return}return t!==null&&df(n,t,i,r),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Sr(t){xr=t,ra=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return qm(xr,t)}function Wl(t,n){return xr===null&&Sr(t),qm(t,n)}function qm(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},ra===null){if(t===null)throw Error(s(308));ra=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ra=ra.next=n;return i}var oS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},lS=o.unstable_scheduleCallback,cS=o.unstable_NormalPriority,cn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hf(){return{controller:new oS,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&lS(cS,function(){t.controller.abort()})}function jm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}var bo=null;function uS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ao=null,pf=0,Mr=0,fs=null;function fS(t,n){if(Ao===null){var i=Ao=[];pf=0,Mr=Dd(),fs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return pf++,n.then(Ym,Ym),n}function Ym(){if(--pf===0&&(bo=null,Ao!==null)){fs!==null&&(fs.status="fulfilled");var t=Ao;Ao=null,Mr=0,fs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function dS(t,n){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Wm=Et.S;Et.S=function(t,n){if(H0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fS(t,n),bo!==null)for(var i=ws;i!==null;)jm(i,bo),i=i.next;if(i=t.types,i!==null){for(var r=ws;r!==null;)jm(r,i),r=r.next;if(Mr!==0){r=bo,r===null&&(r=bo=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}Wm!==null&&Wm(t,n)};var Er=te(null);function mf(){var t=Er.current;return t!==null?t:We.pooledCache}function Zl(t,n){n===null?$t(Er,Er.current):$t(Er,n.pool)}function Zm(){var t=mf();return t===null?null:{parent:cn._currentValue,pool:t}}var ds=Error(s(460)),gf=Error(s(474)),Kl=Error(s(542)),Ql={then:function(){}};function Km(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Qm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(zi,zi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,$m(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,$m(t),t}throw br=n,ds}}function Tr(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(br=i,ds):i}}var br=null;function Jm(){if(br===null)throw Error(s(459));var t=br;return br=null,t}function $m(t){if(t===ds||t===Kl)throw Error(s(483))}var hs=null,Ro=0;function Jl(t){var n=Ro;return Ro+=1,hs===null&&(hs=[]),Qm(hs,t,n)}function Ua(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function tg(t){function n(W,k){if(t){var et=W.deletions;et===null?(W.deletions=[k],W.flags|=16):et.push(k)}}function i(W,k){if(!t)return null;for(;k!==null;)n(W,k),k=k.sibling;return null}function r(W){for(var k=new Map;W!==null;)W.key===null?k.set(W.index,W):k.set(W.key,W),W=W.sibling;return k}function l(W,k){return W=ia(W,k),W.index=0,W.sibling=null,W}function u(W,k,et){return W.index=et,t?(et=W.alternate,et!==null?(et=et.index,et<k?(W.flags|=2,k):et):(W.flags|=134217730,k)):(W.flags|=1048576,k)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function b(W,k,et,vt){return k===null||k.tag!==6?(k=sf(et,W.mode,vt),k.return=W,k):(k=l(k,et),k.return=W,k)}function z(W,k,et,vt){var qt=et.type;return qt===V?(W=ot(W,k,et.props.children,vt,et.key),Ua(W,et),W):k!==null&&(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===dt&&Tr(qt)===k.type)?(k=l(k,et.props),Ua(k,et),k.return=W,k):(k=Vl(et.type,et.key,et.props,null,W.mode,vt),Ua(k,et),k.return=W,k)}function Z(W,k,et,vt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=of(et,W.mode,vt),k.return=W,k):(k=l(k,et.children||[]),k.return=W,k)}function ot(W,k,et,vt,qt){return k===null||k.tag!==7?(k=_r(et,W.mode,vt,qt),k.return=W,k):(k=l(k,et),k.return=W,k)}function xt(W,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=sf(""+k,W.mode,et),k.return=W,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return et=Vl(k.type,k.key,k.props,null,W.mode,et),Ua(et,k),et.return=W,et;case C:return k=of(k,W.mode,et),k.return=W,k;case dt:return k=Tr(k),xt(W,k,et)}if(bt(k)||st(k))return k=_r(k,W.mode,et,null),k.return=W,k;if(typeof k.then=="function")return xt(W,Jl(k),et);if(k.$$typeof===ft)return xt(W,Wl(W,k),et);$l(W,k)}return null}function Y(W,k,et,vt){var qt=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return qt!==null?null:b(W,k,""+et,vt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===qt?z(W,k,et,vt):null;case C:return et.key===qt?Z(W,k,et,vt):null;case dt:return et=Tr(et),Y(W,k,et,vt)}if(bt(et)||st(et))return qt!==null?null:ot(W,k,et,vt,null);if(typeof et.then=="function")return Y(W,k,Jl(et),vt);if(et.$$typeof===ft)return Y(W,k,Wl(W,et),vt);$l(W,et)}return null}function at(W,k,et,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return W=W.get(et)||null,b(k,W,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case D:return W=W.get(vt.key===null?et:vt.key)||null,z(k,W,vt,qt);case C:return W=W.get(vt.key===null?et:vt.key)||null,Z(k,W,vt,qt);case dt:return vt=Tr(vt),at(W,k,et,vt,qt)}if(bt(vt)||st(vt))return W=W.get(et)||null,ot(k,W,vt,qt,null);if(typeof vt.then=="function")return at(W,k,et,Jl(vt),qt);if(vt.$$typeof===ft)return at(W,k,et,Wl(k,vt),qt);$l(k,vt)}return null}function zt(W,k,et,vt){for(var qt=null,Re=null,ie=k,ue=k=0,dn=null;ie!==null&&ue<et.length;ue++){ie.index>ue?(dn=ie,ie=null):dn=ie.sibling;var we=Y(W,ie,et[ue],vt);if(we===null){ie===null&&(ie=dn);break}t&&ie&&we.alternate===null&&n(W,ie),k=u(we,k,ue),Re===null?qt=we:Re.sibling=we,Re=we,ie=dn}if(ue===et.length)return i(W,ie),ye&&aa(W,ue),qt;if(ie===null){for(;ue<et.length;ue++)ie=xt(W,et[ue],vt),ie!==null&&(k=u(ie,k,ue),Re===null?qt=ie:Re.sibling=ie,Re=ie);return ye&&aa(W,ue),qt}for(ie=r(ie);ue<et.length;ue++)dn=at(ie,W,ue,et[ue],vt),dn!==null&&(t&&(we=dn.alternate,we!==null&&ie.delete(we.key===null?ue:we.key)),k=u(dn,k,ue),Re===null?qt=dn:Re.sibling=dn,Re=dn);return t&&ie.forEach(function(Ka){return n(W,Ka)}),ye&&aa(W,ue),qt}function Kt(W,k,et,vt){if(et==null)throw Error(s(151));for(var qt=null,Re=null,ie=k,ue=k=0,dn=null,we=et.next();ie!==null&&!we.done;ue++,we=et.next()){ie.index>ue?(dn=ie,ie=null):dn=ie.sibling;var Ka=Y(W,ie,we.value,vt);if(Ka===null){ie===null&&(ie=dn);break}t&&ie&&Ka.alternate===null&&n(W,ie),k=u(Ka,k,ue),Re===null?qt=Ka:Re.sibling=Ka,Re=Ka,ie=dn}if(we.done)return i(W,ie),ye&&aa(W,ue),qt;if(ie===null){for(;!we.done;ue++,we=et.next())we=xt(W,we.value,vt),we!==null&&(k=u(we,k,ue),Re===null?qt=we:Re.sibling=we,Re=we);return ye&&aa(W,ue),qt}for(ie=r(ie);!we.done;ue++,we=et.next())we=at(ie,W,ue,we.value,vt),we!==null&&(t&&(dn=we.alternate,dn!==null&&ie.delete(dn.key===null?ue:dn.key)),k=u(we,k,ue),Re===null?qt=we:Re.sibling=we,Re=we);return t&&ie.forEach(function(jM){return n(W,jM)}),ye&&aa(W,ue),qt}function me(W,k,et,vt){if(typeof et=="object"&&et!==null&&et.type===V&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var qt=et.key;k!==null;){if(k.key===qt){if(qt=et.type,qt===V){if(k.tag===7){i(W,k.sibling),vt=l(k,et.props.children),Ua(vt,et),vt.return=W,W=vt;break t}}else if(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===dt&&Tr(qt)===k.type){i(W,k.sibling),vt=l(k,et.props),Ua(vt,et),vt.return=W,W=vt;break t}i(W,k);break}else n(W,k);k=k.sibling}et.type===V?(vt=_r(et.props.children,W.mode,vt,et.key),Ua(vt,et),vt.return=W,W=vt):(vt=Vl(et.type,et.key,et.props,null,W.mode,vt),Ua(vt,et),vt.return=W,W=vt)}return _(W);case C:t:{for(qt=et.key;k!==null;){if(k.key===qt)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){i(W,k.sibling),vt=l(k,et.children||[]),vt.return=W,W=vt;break t}else{i(W,k);break}else n(W,k);k=k.sibling}vt=of(et,W.mode,vt),vt.return=W,W=vt}return _(W);case dt:return et=Tr(et),me(W,k,et,vt)}if(bt(et))return zt(W,k,et,vt);if(st(et)){if(qt=st(et),typeof qt!="function")throw Error(s(150));return et=qt.call(et),Kt(W,k,et,vt)}if(typeof et.then=="function")return me(W,k,Jl(et),vt);if(et.$$typeof===ft)return me(W,k,Wl(W,et),vt);$l(W,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(i(W,k.sibling),vt=l(k,et),vt.return=W,W=vt):(i(W,k),vt=sf(et,W.mode,vt),vt.return=W,W=vt),_(W)):i(W,k)}return function(W,k,et,vt){try{Ro=0;var qt=me(W,k,et,vt);return hs=null,qt}catch(ie){if(ie===ds||ie===Kl)throw ie;var Re=Vn(29,ie,null,W.mode);return Re.lanes=vt,Re.return=W,Re}}}var Ar=tg(!0),eg=tg(!1),Na=!1;function _f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Oa(t,n,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Gl(t),Bm(t,null,i),n}return Hl(t,r,n,i),Gl(t)}function Co(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,Q(t,i)}}function xf(t,n){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=_:u=u.next=_,i=i.next}while(i!==null);u===null?l=u=n:u=u.next=n}else l=u=n;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var yf=!1;function wo(){if(yf){var t=fs;if(t!==null)throw t}}function Do(t,n,i,r){yf=!1;var l=t.updateQueue;Na=!1;var u=l.firstBaseUpdate,_=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var z=b,Z=z.next;z.next=null,_===null?u=Z:_.next=Z,_=z;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,b=ot.lastBaseUpdate,b!==_&&(b===null?ot.firstBaseUpdate=Z:b.next=Z,ot.lastBaseUpdate=z))}if(u!==null){var xt=l.baseState;_=0,ot=Z=z=null,b=u;do{var Y=b.lane&-536870913,at=Y!==b.lane;if(at?(Ae&Y)===Y:(r&Y)===Y){Y!==0&&Y===Mr&&(yf=!0),ot!==null&&(ot=ot.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var zt=t,Kt=b;Y=n;var me=i;switch(Kt.tag){case 1:if(zt=Kt.payload,typeof zt=="function"){xt=zt.call(me,xt,Y);break t}xt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Kt.payload,Y=typeof zt=="function"?zt.call(me,xt,Y):zt,Y==null)break t;xt=B({},xt,Y);break t;case 2:Na=!0}}Y=b.callback,Y!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[Y]:at.push(Y))}else at={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ot===null?(Z=ot=at,z=xt):ot=ot.next=at,_|=Y;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;at=b,b=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);ot===null&&(z=xt),l.baseState=z,l.firstBaseUpdate=Z,l.lastBaseUpdate=ot,u===null&&(l.shared.lanes=0),Ga|=_,t.lanes=_,t.memoizedState=xt}}function ng(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function ig(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)ng(i[t],n)}var za=te(null),tc=te(0);function ag(t,n){t=fa,$t(tc,t),$t(za,n),fa=t|n.baseLanes}function Sf(){$t(tc,fa),$t(za,za.current)}function Mf(){fa=tc.current,Lt(za),Lt(tc)}var bn=te(null),Nn=null;function Pa(t){var n=t.alternate;$t(An,An.current&1),$t(bn,t),Nn===null&&(n===null||za.current!==null||n.memoizedState!==null)&&(Nn=t)}function Ef(t){$t(An,An.current),$t(bn,t),Nn===null&&(Nn=t)}function rg(t){t.tag===22?($t(An,An.current),$t(bn,t),Nn===null&&(Nn=t)):Ia()}function Ia(){$t(An,An.current),$t(bn,bn.current)}function Jn(t){Lt(bn),Nn===t&&(Nn=null),Lt(An)}var An=te(0);function Uo(t,n){$t(bn,bn.current),$t(An,n)}function Tf(t){Lt(An),Lt(bn),Nn===t&&(Nn=null)}function ec(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||jd(i)||Yd(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var oa=0,pe=null,qe=null,un=null,nc=!1,ps=!1,Rr=!1,ic=0,No=0,ms=null,hS=0;function rn(){throw Error(s(321))}function bf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!Qn(t[i],n[i]))return!1;return!0}function Af(t,n,i,r,l,u){return oa=u,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?Vg:kg,Rr=!1,u=i(r,l),Rr=!1,ps&&(u=og(n,i,r,l)),sg(t),u}function sg(t){Et.H=uc;var n=qe!==null&&qe.next!==null;if(oa=0,un=qe=pe=null,nc=!1,No=0,ms=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Yl(t)&&(fn=!0))}function og(t,n,i,r){pe=t;var l=0;do{if(ps&&(ms=null),No=0,ps=!1,25<=l)throw Error(s(301));if(l+=1,un=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Et.H=SS,u=n(i,r)}while(ps);return u}function pS(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?Lo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(pe.flags|=1024),n}function Rf(){var t=ic!==0;return ic=0,t}function Cf(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function wf(t){if(nc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nc=!1}oa=0,un=qe=pe=null,ps=!1,No=ic=0,ms=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?pe.memoizedState=un=t:un=un.next=t,un}function on(){if(qe===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=un===null?pe.memoizedState:un.next;if(n!==null)un=n,qe=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},un===null?pe.memoizedState=un=t:un=un.next=t}return un}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lo(t){var n=No;return No+=1,ms===null&&(ms=[]),t=Qm(ms,t,n),n=pe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?Vg:kg),t}function rc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Lo(t);if(t.$$typeof===ct)return;if(t.$$typeof===ft)return Tn(t)}throw Error(s(438,String(t)))}function Df(t){var n=null,i=pe.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=ac(),pe.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),r=0;r<t;r++)i[r]=It;return n.index++,i}function la(t,n){return typeof n=="function"?n(t):n}function sc(t){var n=on();return Uf(n,qe,t)}function Uf(t,n,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var _=l.next;l.next=u.next,u.next=_}n.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=_=null,z=null,Z=n,ot=!1;do{var xt=Z.lane&-536870913;if(xt!==Z.lane?(Ae&xt)===xt:(oa&xt)===xt){var Y=Z.revertLane;if(Y===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),xt===Mr&&(ot=!0);else if((oa&Y)===Y){Z=Z.next,Y===Mr&&(ot=!0);continue}else xt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(b=z=xt,_=u):z=z.next=xt,pe.lanes|=Y,Ga|=Y;xt=Z.action,Rr&&i(u,xt),u=Z.hasEagerState?Z.eagerState:i(u,xt)}else Y={lane:xt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(b=z=Y,_=u):z=z.next=Y,pe.lanes|=xt,Ga|=xt;Z=Z.next}while(Z!==null&&Z!==n);if(z===null?_=u:z.next=b,!Qn(u,t.memoizedState)&&(fn=!0,ot&&(i=fs,i!==null)))throw i;t.memoizedState=u,t.baseState=_,t.baseQueue=z,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Nf(t){var n=on(),i=n.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,u=n.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do u=t(u,_.action),_=_.next;while(_!==l);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),i.lastRenderedState=u}return[u,r]}function lg(t,n,i){var r=pe,l=on(),u=ye;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=n();var _=!Qn((qe||l).memoizedState,i);if(_&&(l.memoizedState=i,fn=!0),l=l.queue,zf(fg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,gs(t?9:8,{destroy:void 0},ug.bind(null,r,l,i,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));u||(oa&127)!==0||cg(r,n,i)}return i}function cg(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=pe.updateQueue,n===null?(n=ac(),pe.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function ug(t,n,i,r){n.value=i,n.getSnapshot=r,dg(n)&&hg(t)}function fg(t,n,i){return i(function(){dg(n)&&hg(t)})}function dg(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!Qn(t,i)}catch{return!0}}function hg(t){var n=gr(t,2);n!==null&&jn(n,t,2)}function Lf(t){var n=Bn();if(typeof t=="function"){var i=t;if(t=i(),Rr){pn(!0);try{i()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:t},n}function pg(t,n,i,r){return t.baseState=i,Uf(t,qe,typeof r=="function"?r:la)}function mS(t,n,i,r,l){if(cc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};Et.T!==null?i(!0):u.isTransition=!1,r(u),i=n.pending,i===null?(u.next=n.pending=u,mg(n,u)):(u.next=i.next,n.pending=i.next=u)}}function mg(t,n){var i=n.action,r=n.payload,l=t.state;if(n.isTransition){var u=Et.T,_={};_.types=u!==null?u.types:null,Et.T=_;try{var b=i(l,r),z=Et.S;z!==null&&z(_,b),gg(t,n,b)}catch(Z){Of(t,n,Z)}finally{u!==null&&_.types!==null&&(u.types=_.types),Et.T=u}}else try{u=i(l,r),gg(t,n,u)}catch(Z){Of(t,n,Z)}}function gg(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){_g(t,n,r)},function(r){return Of(t,n,r)}):_g(t,n,i)}function _g(t,n,i){n.status="fulfilled",n.value=i,vg(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,mg(t,i)))}function Of(t,n,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,vg(n),n=n.next;while(n!==r)}t.action=null}function vg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function xg(t,n){return n}function yg(t,n){if(ye){var i=We.formState;if(i!==null){t:{var r=pe;if(ye){if(Ke){e:{for(var l=Ke,u=pi;l.nodeType!==8;){if(!u){l=null;break e}if(l=gi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Ke=gi(l.nextSibling),r=l.data==="F!";break t}}wa(r)}r=!1}r&&(n=i[0])}}return i=Bn(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xg,lastRenderedState:n},i.queue=r,i=Fg.bind(null,pe,r),r.dispatch=i,r=Lf(!1),u=Hf.bind(null,pe,!1,r.queue),r=Bn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,i=mS.bind(null,pe,l,u,i),l.dispatch=i,r.memoizedState=t,[n,i,!1]}function Sg(t){var n=on();return Mg(n,qe,t)}function Mg(t,n,i){if(n=Uf(t,n,xg)[0],t=sc(la)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Lo(n)}catch(_){throw _===ds?Kl:_}else r=n;n=on();var l=n.queue,u=l.dispatch;return i!==n.memoizedState&&(pe.flags|=2048,gs(9,{destroy:void 0},gS.bind(null,l,i),null)),[r,u,t]}function gS(t,n){t.action=n}function Eg(t){var n=on(),i=qe;if(i!==null)return Mg(n,i,t);on(),n=n.memoizedState,i=on();var r=i.queue.dispatch;return i.memoizedState=t,[n,r,!1]}function gs(t,n,i,r){return t={tag:t,create:i,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=ac(),pe.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,n.lastEffect=t),t}function Tg(){return on().memoizedState}function oc(t,n,i,r){var l=Bn();pe.flags|=t,l.memoizedState=gs(1|n,{destroy:void 0},i,r===void 0?null:r)}function lc(t,n,i,r){var l=on();r=r===void 0?null:r;var u=l.memoizedState.inst;qe!==null&&r!==null&&bf(r,qe.memoizedState.deps)?l.memoizedState=gs(n,u,i,r):(pe.flags|=t,l.memoizedState=gs(1|n,u,i,r))}function bg(t,n){oc(8390656,8,t,n)}function zf(t,n){lc(2048,8,t,n)}function _S(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=ac(),pe.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function Ag(t){var n=on().memoizedState;return _S({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Rg(t,n){return lc(4,2,t,n)}function Cg(t,n){return lc(4,4,t,n)}function wg(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Dg(t,n,i){i=i!=null?i.concat([t]):null,lc(4,4,wg.bind(null,n,t),i)}function Pf(){}function Ug(t,n){var i=on();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&bf(n,r[1])?r[0]:(i.memoizedState=[t,n],t)}function Ng(t,n){var i=on();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&bf(n,r[1]))return r[0];if(r=t(),Rr){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,n],r}function If(t,n,i){return i===void 0||(oa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=V0(),pe.lanes|=t,Ga|=t,i)}function Lg(t,n,i,r){return Qn(i,n)?i:za.current!==null?(t=If(t,i,r),Qn(t,n)||(fn=!0),t):(oa&106)===0||(oa&1073741824)!==0&&(Ae&261930)===0?(fn=!0,t.memoizedState=i):(t=V0(),pe.lanes|=t,Ga|=t,n)}function Og(t,n,i,r,l){var u=jt.p;jt.p=u!==0&&8>u?u:8;var _=Et.T,b={};b.types=_!==null?_.types:null,Et.T=b,Hf(t,!1,n,i);try{var z=l(),Z=Et.S;if(Z!==null&&Z(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ot=dS(z,r);Oo(t,n,ot,ni(t))}else Oo(t,n,r,ni(t))}catch(xt){Oo(t,n,{then:function(){},status:"rejected",reason:xt},ni())}finally{jt.p=u,_!==null&&b.types!==null&&(_.types=b.types),Et.T=_}}function vS(){}function Bf(t,n,i,r){if(t.tag!==5)throw Error(s(476));var l=zg(t).queue;Og(t,l,n,I,i===null?vS:function(){return Pg(t),i(r)})}function zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:I,baseState:I,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:I},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Pg(t){var n=zg(t);n.next===null&&(n=t.alternate.memoizedState),Oo(t,n.next.queue,{},ni())}function Ff(){return Tn(zs)}function Ig(){return on().memoizedState}function Bg(){return on().memoizedState}function xS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ni();t=La(i);var r=Oa(n,t,i);r!==null&&(jn(r,n,i),Co(r,n,i)),n={cache:hf()},t.payload=n;return}n=n.return}}function yS(t,n,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},cc(t)?Hg(n,i):(i=af(t,n,i,r),i!==null&&(jn(i,t,r),Gg(i,n,r)))}function Fg(t,n,i){var r=ni();Oo(t,n,i,r)}function Oo(t,n,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(cc(t))Hg(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,b=u(_,i);if(l.hasEagerState=!0,l.eagerState=b,Qn(b,_))return Hl(t,n,l,0),We===null&&Fl(),!1}catch{}if(i=af(t,n,l,r),i!==null)return jn(i,t,r),Gg(i,n,r),!0}return!1}function Hf(t,n,i,r){if(r={lane:2,revertLane:Dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cc(t)){if(n)throw Error(s(479))}else n=af(t,i,r,2),n!==null&&jn(n,t,2)}function cc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Hg(t,n){ps=nc=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function Gg(t,n,i){if((i&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,Q(t,i)}}var uc={readContext:Tn,use:rc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},Vg={readContext:Tn,use:rc,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:bg,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,oc(4194308,4,wg.bind(null,n,t),i)},useLayoutEffect:function(t,n){return oc(4194308,4,t,n)},useInsertionEffect:function(t,n){oc(4,2,t,n)},useMemo:function(t,n){var i=Bn();n=n===void 0?null:n;var r=t();if(Rr){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,n],r},useReducer:function(t,n,i){var r=Bn();if(i!==void 0){var l=i(n);if(Rr){pn(!0);try{i(n)}finally{pn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=yS.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=Lf(t);var n=t.queue,i=Fg.bind(null,pe,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Pf,useDeferredValue:function(t,n){var i=Bn();return If(i,t,n)},useTransition:function(){var t=Lf(!1);return t=Og.bind(null,pe,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var r=pe,l=Bn();if(ye){if(i===void 0)throw Error(s(407));i=i()}else{if(i=n(),We===null)throw Error(s(349));(Ae&127)!==0||cg(r,n,i)}l.memoizedState=i;var u={value:i,getSnapshot:n};return l.queue=u,bg(fg.bind(null,r,u,t),[t]),r.flags|=2048,gs(9,{destroy:void 0},ug.bind(null,r,u,i,n),null),i},useId:function(){var t=Bn(),n=We.identifierPrefix;if(ye){var i=Ii,r=Pi;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=ic++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=hS++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Ff,useFormState:yg,useActionState:yg,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=Hf.bind(null,pe,!0,i),i.dispatch=n,[t,n]},useMemoCache:Df,useCacheRefresh:function(){return Bn().memoizedState=xS.bind(null,pe)},useEffectEvent:function(t){var n=Bn(),i={impl:t};return n.memoizedState=i,function(){if((Pe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},kg={readContext:Tn,use:rc,useCallback:Ug,useContext:Tn,useEffect:zf,useImperativeHandle:Dg,useInsertionEffect:Rg,useLayoutEffect:Cg,useMemo:Ng,useReducer:sc,useRef:Tg,useState:function(){return sc(la)},useDebugValue:Pf,useDeferredValue:function(t,n){var i=on();return Lg(i,qe.memoizedState,t,n)},useTransition:function(){var t=sc(la)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Lo(t),n]},useSyncExternalStore:lg,useId:Ig,useHostTransitionStatus:Ff,useFormState:Sg,useActionState:Sg,useOptimistic:function(t,n){var i=on();return pg(i,qe,t,n)},useMemoCache:Df,useCacheRefresh:Bg,useEffectEvent:Ag},SS={readContext:Tn,use:rc,useCallback:Ug,useContext:Tn,useEffect:zf,useImperativeHandle:Dg,useInsertionEffect:Rg,useLayoutEffect:Cg,useMemo:Ng,useReducer:Nf,useRef:Tg,useState:function(){return Nf(la)},useDebugValue:Pf,useDeferredValue:function(t,n){var i=on();return qe===null?If(i,t,n):Lg(i,qe.memoizedState,t,n)},useTransition:function(){var t=Nf(la)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Lo(t),n]},useSyncExternalStore:lg,useId:Ig,useHostTransitionStatus:Ff,useFormState:Eg,useActionState:Eg,useOptimistic:function(t,n){var i=on();return qe!==null?pg(i,qe,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Df,useCacheRefresh:Bg,useEffectEvent:Ag};function Gf(t,n,i,r){n=t.memoizedState,i=i(r,n),i=i==null?n:B({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Vf={enqueueSetState:function(t,n,i){t=t._reactInternals;var r=ni(),l=La(r);l.payload=n,i!=null&&(l.callback=i),n=Oa(t,l,r),n!==null&&(jn(n,t,r),Co(n,t,r))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var r=ni(),l=La(r);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Oa(t,l,r),n!==null&&(jn(n,t,r),Co(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ni(),r=La(i);r.tag=2,n!=null&&(r.callback=n),n=Oa(t,r,i),n!==null&&(jn(n,t,i),Co(n,t,i))}};function Xg(t,n,i,r,l,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!yo(i,r)||!yo(l,u):!0}function qg(t,n,i,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==t&&Vf.enqueueReplaceState(n,n.state,null)}function Cr(t,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(t=t.defaultProps){i===n&&(i=B({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function jg(t){Bl(t)}function Yg(t){console.error(t)}function Wg(t){Bl(t)}function fc(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Zg(t,n,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,i){return i=La(i),i.tag=3,i.payload={element:null},i.callback=function(){fc(t,n)},i}function Kg(t){return t=La(t),t.tag=3,t}function Qg(t,n,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){Zg(n,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Zg(n,i,r),typeof l!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function MS(t,n,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&yr(n,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Nc():i.alternate===null&&sn===0&&(sn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Ql?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),Rd(t,r,l)),!1;case 22:return i.flags|=65536,r===Ql?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),Rd(t,r,l)),!1}throw Error(s(435,i.tag))}return Rd(t,r,l),Nc(),!1}if(ye)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==cf&&(t=Error(s(422),{cause:r}),Eo(fi(t,i)))):(r!==cf&&(n=Error(s(423),{cause:r}),Eo(fi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=fi(r,i),l=kf(t.stateNode,r,l),xf(t,l),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,i),Vo===null?Vo=[u]:Vo.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=kf(i.stateNode,r,t),xf(i,t),!1;case 1:if(n=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Va===null||!Va.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Kg(l),Qg(l,t,i,r),xf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Xf=Error(s(461)),fn=!1;function gn(t,n,i,r){n.child=t===null?eg(n,null,i,r):Ar(n,t.child,i,r)}function Jg(t,n,i,r,l){i=i.render;var u=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Sr(n),r=Af(t,n,i,_,u,l),b=Rf(),t!==null&&!fn?(Cf(t,n,l),ca(t,n,l)):(ye&&b&&Xl(n),n.flags|=1,gn(t,n,r,l),n.child)}function $g(t,n,i,r,l){if(t===null){var u=i.type;return typeof u=="function"&&!rf(u)&&u.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=u,t0(t,n,u,r,l)):(t=Vl(i.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!Jf(t,l)){var _=u.memoizedProps;if(i=i.compare,i=i!==null?i:yo,i(_,r)&&t.ref===n.ref)return ca(t,n,l)}return n.flags|=1,t=ia(u,r),t.ref=n.ref,t.return=n,n.child=t}function t0(t,n,i,r,l){if(t!==null){var u=t.memoizedProps;if(yo(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,Jf(t,l))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ca(t,n,l)}return qf(t,n,i,r,l)}function e0(t,n,i,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,n.child=null;return n0(t,n,u,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zl(n,u!==null?u.cachePool:null),u!==null?ag(n,u):Sf(),rg(n);else return r=n.lanes=536870912,n0(t,n,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(Zl(n,u.cachePool),ag(n,u),Ia(),n.memoizedState=null):(t!==null&&Zl(n,null),Sf(),Ia());return gn(t,n,l,i),n.child}function zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function n0(t,n,i,r,l){var u=mf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:i,cachePool:u},t!==null&&Zl(n,null),Sf(),rg(n),t!==null&&yr(t,n,r,!0),n.childLanes=l,null}function dc(t,n){return n=hc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function i0(t,n,i){return Ar(n,t.child,null,i),t=dc(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function ES(t,n,i){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=dc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},zo(null,t);if(Ef(n),(t=Ke)?(t=w_(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Pi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=Hm(t),i.return=n,n.child=i,yn=n,Ke=null)):t=null,t===null)throw wa(n);return n.lanes=536870912,null}return dc(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(Ef(n),l)if(n.flags&256)n.flags&=-257,n=i0(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||yr(t,n,i,!1),l=(i&t.childLanes)!==0,fn||l){if(za.current===null){if(r=We,r!==null&&(_=ht(r,i),_!==0&&_!==u.retryLane))throw u.retryLane=_,gr(t,_),jn(r,t,_),Xf;Nc()}n=i0(t,n,i)}else t=u.treeContext,Ke=gi(_.nextSibling),yn=n,ye=!0,Ca=null,pi=!1,t!==null&&km(n,t),n=dc(n,r),n.flags|=134221824;return n}return t=ia(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _s(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function qf(t,n,i,r,l){return Sr(n),i=Af(t,n,i,r,void 0,l),r=Rf(),t!==null&&!fn?(Cf(t,n,l),ca(t,n,l)):(ye&&r&&Xl(n),n.flags|=1,gn(t,n,i,l),n.child)}function a0(t,n,i,r,l,u){return Sr(n),n.updateQueue=null,i=og(n,r,i,l),sg(t),r=Rf(),t!==null&&!fn?(Cf(t,n,u),ca(t,n,u)):(ye&&r&&Xl(n),n.flags|=1,gn(t,n,i,u),n.child)}function r0(t,n,i,r,l){if(Sr(n),n.stateNode===null){var u=os,_=i.contextType;typeof _=="object"&&_!==null&&(u=Tn(_)),u=new i(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Vf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},_f(n),_=i.contextType,u.context=typeof _=="object"&&_!==null?Tn(_):os,u.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Gf(n,i,_,r),u.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&Vf.enqueueReplaceState(u,u.state,null),Do(n,r,u,l),wo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,z=Cr(i,b);u.props=z;var Z=u.context,ot=i.contextType;_=os,typeof ot=="object"&&ot!==null&&(_=Tn(ot));var xt=i.getDerivedStateFromProps;ot=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ot||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Z!==_)&&qg(n,u,r,_),Na=!1;var Y=n.memoizedState;u.state=Y,Do(n,r,u,l),wo(),Z=n.memoizedState,b||Y!==Z||Na?(typeof xt=="function"&&(Gf(n,i,xt,r),Z=n.memoizedState),(z=Na||Xg(n,i,z,r,Y,Z,_))?(ot||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),u.props=r,u.state=Z,u.context=_,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,vf(t,n),_=n.memoizedProps,ot=Cr(i,_),u.props=ot,xt=n.pendingProps,Y=u.context,Z=i.contextType,z=os,typeof Z=="object"&&Z!==null&&(z=Tn(Z)),b=i.getDerivedStateFromProps,(Z=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==xt||Y!==z)&&qg(n,u,r,z),Na=!1,Y=n.memoizedState,u.state=Y,Do(n,r,u,l),wo();var at=n.memoizedState;_!==xt||Y!==at||Na||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof b=="function"&&(Gf(n,i,b,r),at=n.memoizedState),(ot=Na||Xg(n,i,ot,r,Y,at,z)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(Z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,at,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,at,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),u.props=r,u.state=at,u.context=z,r=ot):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,_s(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Ar(n,t.child,null,l),n.child=Ar(n,null,i,l)):gn(t,n,i,l),n.memoizedState=u.state,t=n.child):t=ca(t,n,l),t}function s0(t,n,i,r){return vr(),n.flags|=256,gn(t,n,i,r),n.child}var jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yf(t){return{baseLanes:t,cachePool:Zm()}}function Wf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ei),t}function o0(t,n,i){var r=n.pendingProps,l=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),_&&(l=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(l?Pa(n):Ia(),(t=Ke)?(t=w_(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Pi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=Hm(t),i.return=n,n.child=i,yn=n,Ke=null)):t=null,t===null)throw wa(n);return Yd(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Ia(),l=n.mode,u=hc({mode:"hidden",children:u},l),r=_r(r,l,i,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=Yf(i),r.childLanes=Wf(t,_,i),n.memoizedState=jf,zo(null,r)):(Pa(n),Zf(n,u))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return TS(t,n,u,_,r,z,b,i)}return l?(Ia(),l=r.fallback,u=n.mode,b=t.child,z=b.sibling,r=ia(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,z!==null?l=ia(z,l):(l=_r(l,u,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,zo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Yf(i):(u=l.cachePool,u!==null?(b=cn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=Zm(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=Wf(t,_,i),n.memoizedState=jf,zo(t.child,r)):(Pa(n),i=t.child,t=i.sibling,i=ia(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=i,n.memoizedState=null,i)}function Zf(t,n){return n=hc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function pc(t,n,i){return Ar(n,t.child,null,i),t=Zf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function TS(t,n,i,r,l,u,_,b){if(i)return n.flags&256?(Pa(n),n.flags&=-257,pc(t,n,b)):n.memoizedState!==null?(Ia(),n.child=t.child,n.flags|=128,null):(Ia(),u=l.fallback,_=n.mode,l=hc({mode:"visible",children:l.children},_),u=_r(u,_,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Ar(n,t.child,null,b),l=n.child,l.memoizedState=Yf(b),l.childLanes=Wf(t,r,b),n.memoizedState=jf,zo(null,l));if(Pa(n),Yd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Eo({value:l,source:null,stack:null})),pc(t,n,b)}if(fn||yr(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(za.current!==null)return pc(t,n,b);if(r=We,r!==null&&(l=ht(r,b),l!==0&&l!==_.retryLane))throw _.retryLane=l,gr(t,l),jn(r,t,l),Xf;return jd(u)||Nc(),pc(t,n,b)}return jd(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=gi(u.nextSibling),yn=n,ye=!0,Ca=null,pi=!1,t!==null&&km(n,t),n=Zf(n,l.children),n.flags|=134221824,n)}function l0(t,n,i){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),jl(t.return,n,i)}function c0(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&ec(i)===null&&(n=t),t=t.sibling}return n}function mc(t,n,i,r,l,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=u)}function Kf(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Qf(t,n,i){var r=n.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var _=An.current;if(n.flags&128)return Uo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Uo(n,_),l==="backwards"&&t!==null?(Kf(t),gn(t,n,r,i),Kf(t)):gn(t,n,r,i),r=ye?Mo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&l0(t,i,n);else if(t.tag===19)l0(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=c0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,Kf(n)),mc(n,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ec(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}mc(n,!0,i,null,u,r);break;case"together":mc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:i=c0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),mc(n,!1,l,i,u,r)}return n.child}function u0(t,n,i){var r=n.pendingProps;return Da(n,n.type,r.value),gn(t,n,r.children,i),n.child}function ca(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Ga|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(yr(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,i=ia(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=ia(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Jf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function bS(t,n,i){switch(n.tag){case 3:N(n,n.stateNode.containerInfo),Da(n,cn,t.memoizedState.cache),vr();break;case 27:case 5:J(n);break;case 4:N(n,n.stateNode.containerInfo);break;case 10:Da(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ef(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Pa(n),n.flags|=128,null;r=yr(t,n,i,!1);var l=n.child.childLanes;return r||(i&l)!==0?o0(t,n,i):(Pa(n),t=ca(t,n,i),t!==null?t.sibling:null)}Pa(n);break;case 19:if(n.flags&128)return Qf(t,n,i);if(l=(t.flags&128)!==0,r=(i&n.childLanes)!==0,r||(yr(t,n,i,!1),r=(i&n.childLanes)!==0),l){if(r)return Qf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Uo(n,An.current),r)break;return null;case 22:return n.lanes=0,e0(t,n,i,n.pendingProps);case 24:Da(n,cn,t.memoizedState.cache)}return ca(t,n,i)}function f0(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!Jf(t,i)&&(n.flags&128)===0)return fn=!1,bS(t,n,i);fn=(t.flags&131072)!==0}else fn=!1,ye&&(n.flags&1048576)!==0&&Vm(n,Mo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Tr(n.elementType),n.type=t,typeof t=="function")rf(t)?(r=Cr(t,r),n.tag=1,n=r0(null,n,t,r,i)):(n.tag=0,n=qf(null,n,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===G){n.tag=11,n=Jg(null,n,t,r,i);break t}else if(l===tt){n.tag=14,n=$g(null,n,t,r,i);break t}else if(l===ft){n.tag=10,n.type=t,n=u0(null,n,i);break t}}throw n=St(t)||t,Error(s(306,n,""))}}return n;case 0:return qf(t,n,n.type,n.pendingProps,i);case 1:return r=n.type,l=Cr(r,n.pendingProps),r0(t,n,r,l,i);case 3:t:{if(N(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;l=u.element,vf(t,n),Do(n,r,null,i);var _=n.memoizedState;if(r=_.cache,Da(n,cn,r),r!==u.cache&&df(n,[cn],i,!0),wo(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=s0(t,n,r,i);break t}else if(r!==l){l=fi(Error(s(424)),n),Eo(l),n=s0(t,n,r,i);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=gi(t.firstChild),yn=n,ye=!0,Ca=null,pi=!0,i=eg(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(vr(),r===l){n=ca(t,n,i);break t}gn(t,n,r,i)}n=n.child}return n;case 26:return _s(t,n),t===null?(i=P_(n.type,null,n.pendingProps,null))?n.memoizedState=i:ye||(n.stateNode=m_(n.type,n.pendingProps,Ie.current,n)):n.memoizedState=P_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return J(n),t===null&&ye&&(r=n.stateNode=N_(n.type,n.pendingProps,Ie.current),yn=n,pi=!0,l=Ke,qa(n.type)?(Wd=l,Ke=gi(r.firstChild)):Ke=l),gn(t,n,n.pendingProps.children,i),_s(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((l=r=Ke)&&(r=xM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Ke=gi(r.firstChild),pi=!1,l=!0):l=!1),l||wa(n)),J(n),l=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,Fd(l,u)?r=null:_!==null&&Fd(l,_)&&(n.flags|=32),n.memoizedState!==null&&(l=Af(t,n,pS,null,null,i),zs._currentValue=l),_s(t,n),gn(t,n,r,i),n.child;case 6:return t===null&&ye&&((t=i=Ke)&&(i=yM(i,n.pendingProps,pi),i!==null?(n.stateNode=i,yn=n,Ke=null,t=!0):t=!1),t||wa(n)),null;case 13:return o0(t,n,i);case 4:return N(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ar(n,null,r,i):gn(t,n,r,i),n.child;case 11:return Jg(t,n,n.type,n.pendingProps,i);case 7:return r=n.pendingProps,_s(t,n),gn(t,n,r,i),n.child;case 8:return gn(t,n,n.pendingProps.children,i),n.child;case 12:return gn(t,n,n.pendingProps.children,i),n.child;case 10:return u0(t,n,i);case 9:return l=n.type._context,r=n.pendingProps.children,Sr(n),l=Tn(l),r=r(l),n.flags|=1,gn(t,n,r,i),n.child;case 14:return $g(t,n,n.type,n.pendingProps,i);case 15:return t0(t,n,n.type,n.pendingProps,i);case 19:return Qf(t,n,i);case 31:return ES(t,n,i);case 22:return e0(t,n,i,n.pendingProps);case 24:return Sr(n),r=Tn(cn),t===null?(l=mf(),l===null&&(l=We,u=hf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),n.memoizedState={parent:r,cache:l},_f(n),Da(n,cn,l)):((t.lanes&i)!==0&&(vf(t,n),Do(n,null,null,i),wo()),l=t.memoizedState,u=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Da(n,cn,r)):(r=u.cache,Da(n,cn,r),r!==l.cache&&df(n,[cn],i,!0))),gn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Xl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:_s(t,n),gn(t,n,r.children,i),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ua(t){t.flags|=4}function $f(t,n,i,r,l){var u;if((u=(t.mode&32)!==0)&&(u=i===null?H_(n,r):H_(n,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(j0())t.flags|=8192;else throw br=Ql,gf}else t.flags&=-16777217}function d0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!G_(n))if(j0())t.flags|=8192;else throw br=Ql,gf}function gc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Ms|=n)}function Po(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,n}function AS(t,n,i){var r=n.pendingProps;switch(lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return i=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),sa(cn),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(us(n)?ua(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uf())),Qe(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(ua(n),u!==null?(Qe(n),d0(n,u)):(Qe(n),$f(n,l,null,r,i))):u?u!==t.memoizedState?(ua(n),Qe(n),d0(n,u)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ua(n),Qe(n),$f(n,l,t,r,i)),null;case 27:if(mt(n),i=Ie.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Vt.current,us(n)?Xm(n):(t=N_(l,r,i),n.stateNode=t,ua(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(u=Vt.current,us(n))Xm(n);else{var _=Yo(Ie.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}u[Nt]=n,u[Zt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Cn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ua(n)}}return Qe(n),n.subtreeFlags&=-33554433,$f(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ua(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ie.current,us(n)){if(t=n.stateNode,i=n.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||f_(t.nodeValue,i)),t||wa(n,!0)}else t=Yo(t).createTextNode(r),t[Nt]=n,n.stateNode=t}return Qe(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(r=us(n),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=n}else vr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else i=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=n}else vr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),l=!1}else l=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),gc(n,n.updateQueue),Qe(n),null);case 4:return E(),t===null&&Od(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return sa(n.type),Qe(n),null;case 19:if(Tf(n),r=n.memoizedState,r===null)return Qe(n),null;if(l=(n.flags&128)!==0,u=r.rendering,u===null)if(l)Po(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ec(t),u!==null){for(n.flags|=128,Po(r,!1),t=u.updateQueue,n.updateQueue=t,gc(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)Fm(i,t),i=i.sibling;return Uo(n,An.current&1|2),ye&&aa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Cc&&(n.flags|=128,l=!0,Po(r,!1),n.lanes=4194304)}else{if(!l)if(t=ec(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,gc(n,t),Po(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!ye)return Qe(n),null}else 2*X()-r.renderingStartTime>Cc&&i!==536870912&&(n.flags|=128,l=!0,Po(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,u=An.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ye?Uo(n,u):(i=u,$t(bn,n),$t(An,i),Nn===null&&(Nn=n)),ye&&aa(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return Jn(n),Mf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),i=n.updateQueue,i!==null&&gc(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),t!==null&&Lt(Er),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),sa(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function RS(t,n){switch(lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return sa(cn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));vr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));vr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Tf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return sa(n.type),null;case 22:case 23:return Jn(n),Mf(),t!==null&&Lt(Er),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return sa(cn),null;case 25:return null;default:return null}}function h0(t,n){switch(lf(n),n.tag){case 3:sa(cn),E();break;case 26:case 27:case 5:mt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Tf(n);break;case 10:sa(n.type);break;case 22:case 23:Jn(n),Mf(),t!==null&&Lt(Er);break;case 24:sa(cn)}}function Io(t,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var u=i.create,_=i.inst;r=u(),_.destroy=r}i=i.next}while(i!==l)}}catch(b){Ve(n,n.return,b)}}function Ba(t,n,i){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,l=n;var z=i,Z=b;try{Z()}catch(ot){Ve(l,z,ot)}}}r=r.next}while(r!==u)}}catch(ot){Ve(n,n.return,ot)}}function p0(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{ig(n,i)}catch(r){Ve(t,t.return,r)}}}function m0(t,n,i){i.props=Cr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Bi(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=ea(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=M_(u)),r=l.ref;break;case 7:if(t.stateNode===null){var _=new ii(t);p(t.child,!1,_M,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(b){Ve(t,n,b)}}function Rn(t,n){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ve(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ve(t,n,l)}else i.current=null}function _c(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)C_(t.stateNode,n[i])}function g0(t){for(var n=t.return;n!==null&&(ed(n)&&C_(t.stateNode,n.stateNode),!td(n));)n=n.return}function Bo(t){for(var n=t.return;n!==null&&(ed(n)&&vM(t.stateNode,n.stateNode),!td(n));)n=n.return}function td(t){return t.tag===5||t.tag===3||t.tag===27}function ed(t){return t&&t.tag===7&&t.stateNode!==null}function nd(t){var n=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ve(t,t.return,l)}}function id(t,n,i){try{var r=t.stateNode;$S(r,t.type,i,n),r[Zt]=n}catch(l){Ve(t,t.return,l)}}function _0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function ad(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rd(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=zi)),_c(t,r),Ne=!0;else if(l!==4&&(l===27&&(_c(t,r),r=null,qa(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(rd(t,n,i,r),t=t.sibling;t!==null;)rd(t,n,i,r),t=t.sibling}function vc(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),_c(t,r),Ne=!0;else if(l!==4&&(l===27&&(_c(t,r),r=null,qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(vc(t,n,i,r),t=t.sibling;t!==null;)vc(t,n,i,r),t=t.sibling}function v0(t){var n=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Cn(n,r,i),n[Nt]=t,n[Zt]=i}catch(u){Ve(t,t.return,u)}}var xc=!1,$n=null;function x0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xc=!0)}var Fi=null;function y0(){var t=Fi;return Fi=null,t}var kn=0;function vs(t,n,i,r,l){return kn=0,S0(t.child,n,i,r,l)}function S0(t,n,i,r,l){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=Vd(_);r.push(b),b.view&&(u=!0)}else u||Vd(_).view&&(u=!0);xc=!0,y_(_,kn===0?n:n+"_"+kn,i),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||S0(t.child,n,i,r,l)&&(u=!0));t=t.sibling}return u}function Hi(t,n){for(;t!==null;)t.tag===5?S_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Hi(t.child,n)),t=t.sibling}function yc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var i=n.name;n=na(n.default,n.share),n!=="none"&&(vs(t,i,n,null,!1)||Hi(t.child,!1))}t=t.sibling}}function sd(t,n){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ea(r,i),u=na(r.default,i.paired?r.share:r.enter);u!=="none"?vs(t,l,u,null,!1)?(yc(t),i.paired||n||As(t,r.onEnter)):Hi(t.child,!1):yc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sd(t,n),t=t.sibling;else yc(t)}function od(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var u=na(i.default,i.share);if(u!=="none"&&(vs(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,As(t,i.onShare)):Hi(t.child,!1)),n.delete(r),n.size===0)break}}}od(t)}t=t.sibling}}}function ld(t){if(t.tag===30){var n=t.memoizedProps,i=ea(n,t.stateNode),r=$n!==null?$n.get(i):void 0,l=na(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(vs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),As(t,n.onShare)):As(t,n.onExit):Hi(t.child,!1)),$n!==null&&od(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ld(t),t=t.sibling;else $n!==null&&od(t)}function M0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=ea(n,t.stateNode);n=na(n.default,n.update),t.flags&=-5,n!=="none"&&vs(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&M0(t);t=t.sibling}}function cd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Hi(t.child,!1))}cd(t)}t=t.sibling}}function Sc(t){if(t.tag===30)t.stateNode.paired=null,Hi(t.child,!1),cd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sc(t),t=t.sibling;else cd(t)}function E0(t){for(t=t.child;t!==null;)t.tag===30?Hi(t.child,!1):(t.subtreeFlags&33554432)!==0&&E0(t),t=t.sibling}function ud(t,n,i,r,l,u,_){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&kn<u.length){var Z=u[kn],ot=Vd(z);(Z.view||ot.view)&&(b=!0);var xt;if(xt=(t.flags&4)===0)if(ot.clip)xt=!0;else{xt=Z.rect;var Y=ot.rect;xt=xt.y!==Y.y||xt.x!==Y.x||xt.height!==Y.height||xt.width!==Y.width}xt&&(t.flags|=4),ot.abs?ot=!Z.abs:(Z=Z.rect,ot=ot.rect,ot=Z.height!==ot.height||Z.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&y_(z,kn===0?i:i+"_"+kn,l),b&&(t.flags&4)!==0||(Fi===null&&(Fi=[]),Fi.push(z,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:ud(t,n.child,i,r,l,u,_)&&(b=!0));n=n.sibling}return b}function T0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ea(i,r),u=na(i.default,i.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;kn=0,l=ud(r,b,l,l,u,_,!1),(t.flags&4)!==0&&l&&As(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&T0(t);t=t.sibling}}var Sn=!1,Fe=!1,Gi=!1,fd=!1,b0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,Vi=!1,Fo=!1,Mc=!1,dd=!1;function CS(t,n,i){if(t=t.containerInfo,Id=Ps,t=wm(t),Qu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,z=-1,Z=-1,ot=0,xt=0,Y=t,at=null;e:for(;;){for(var zt;Y!==r||u!==0&&Y.nodeType!==3||(z=b+u),Y!==_||l!==0&&Y.nodeType!==3||(Z=b+l),Y.nodeType===3&&(b+=Y.nodeValue.length),(zt=Y.firstChild)!==null;)at=Y,Y=zt;for(;;){if(Y===t)break e;if(at===r&&++ot===u&&(z=b),at===_&&++xt===l&&(Z=b),(zt=Y.nextSibling)!==null)break;Y=at,at=Y.parentNode}Y=zt}r=z===-1||Z===-1?null:{start:z,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Bd={focusedElem:t,selectionRange:r},Ps=!1,i=(i&335544064)===i,Mn=n,n=i?9270:1024;Mn!==null;){if(t=Mn,i&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)i&&ld(r[u]);if(t.alternate===null&&(t.flags&2)!==0)i&&x0(t),Ec(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&ld(r),Ec(i);continue}else if(r!==null&&r.memoizedState!==null){i&&x0(t),Ec(i);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(i&&M0(t),Ec(i))}}$n=null}function Ec(t){for(;Mn!==null;){var n=Mn,i=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Cr(n.type,l);i=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(b){Ve(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,i=r.nodeType,i===9)qd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":qd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ea(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=na(l.default,l.update),l!=="none"&&vs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function A0(t,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ki(t,i),r&4&&Io(5,i);break;case 1:if(ki(t,i),r&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(_){Ve(i,i.return,_)}else{var l=Cr(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ve(i,i.return,_)}}r&64&&p0(i),r&512&&Bi(i,i.return);break;case 3:if(ki(t,i),r&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{ig(t,n)}catch(_){Ve(i,i.return,_)}}break;case 27:n===null&&r&4&&v0(i);case 26:case 5:ki(t,i),n===null&&r&4&&nd(i),r&512&&Bi(i,i.return);break;case 12:ki(t,i);break;case 31:ki(t,i),r&4&&D0(t,i);break;case 13:ki(t,i),r&4&&U0(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=HS.bind(null,i),SM(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,l=Fe,Sn=r,(Fe=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ei(t,i,r)):ki(t,i),Sn=n,Fe=l}break;case 30:ki(t,i),r&512&&Bi(i,i.return);break;case 7:r&512&&Bi(i,i.return);default:ki(t,i)}}function hd(t,n){for(t=t.child;t!==null;)R0(t,n),t=t.sibling}function R0(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Ve(t,t.return,z)}pd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(z){Ve(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?x_(b,!0):x_(t.stateNode,!1)}catch(z){Ve(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&hd(t,n);break;default:hd(t,n)}}function pd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=n;switch(i.tag){case 4:R0(i,r);break t;case 22:i.memoizedState===null&&pd(i,r);break t;default:pd(i,r)}}t=t.sibling}}function C0(t){var n=t.alternate;n!==null&&(t.alternate=null,C0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Xn=!1;function Si(t,n,i){for(i=i.child;i!==null;)w0(t,n,i),i=i.sibling}function w0(t,n,i){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(be,i)}catch{}switch(i.tag){case 26:Fe||Rn(i,n),Si(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Fe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Fe||Rn(i,n),Bo(i);var r=$e,l=Xn;qa(i.type)&&($e=i.stateNode,Xn=!1),Si(t,n,i),L_(i.stateNode,i.type,i.memoizedProps),$e=r,Xn=l;break;case 5:Fe||Rn(i,n),Bo(i);case 6:if(i.tag===6&&Bo(i),r=$e,l=Xn,$e=null,Si(t,n,i),$e=r,Xn=l,$e!==null)if(Xn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),Ne=!0}catch(u){Ve(i,n,u)}else try{$e.removeChild(i.stateNode),Ne=!0}catch(u){Ve(i,n,u)}break;case 18:$e!==null&&(Xn?(t=$e,v_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Is(t)):v_($e,i.stateNode));break;case 4:r=$e,l=Xn,$e=i.stateNode.containerInfo,Xn=!0,Si(t,n,i),$e=r,Xn=l;break;case 0:case 11:case 14:case 15:Ba(2,i,n),Fe||Ba(4,i,n),Si(t,n,i);break;case 1:Fe||(Rn(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&m0(i,n,r)),Si(t,n,i);break;case 21:Si(t,n,i);break;case 22:Fe=(r=Fe)||i.memoizedState!==null,Si(t,n,i),Fe=r;break;case 30:Rn(i,n),Si(t,n,i);break;case 7:Fe||Rn(i,n),Si(t,n,i);break;default:Si(t,n,i)}}function D0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Is(t)}catch(i){Ve(n,n.return,i)}}}function U0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Is(t)}catch(i){Ve(n,n.return,i)}}function wS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new b0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new b0),n;default:throw Error(s(435,t.tag))}}function Tc(t,n){var i=wS(t);n.forEach(function(r){if(!i.has(r)){i.add(r);var l=GS.bind(null,t,r);r.then(l,l)}})}function Fn(t,n,i){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],_=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(qa(z.type)){$e=z.stateNode,Xn=!1;break t}break;case 5:$e=z.stateNode,Xn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Xn=!0;break t}z=z.return}if($e===null)throw Error(s(160));w0(_,b,u),$e=null,Xn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)N0(n,t,i),n=n.sibling}var Mi=null;function N0(t,n,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Fn(n,t,i),Hn(t),l&4&&(Ba(3,t,t.return),Io(3,t),Ba(5,t,t.return));break;case 1:Fn(n,t,i),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(u=Mi,Fn(n,t,i),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=m_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Oe]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,n,i),r[Nt]=t,Ue(r),n=r;break t;case"link":if(u=F_("link","href",l).get(n+(i.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(_,1);break e}}r=l.createElement(n),Cn(r,n,i),l.head.appendChild(r);break;case"meta":if(u=F_("meta","content",l).get(n+(i.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(_,1);break e}}r=l.createElement(n),Cn(r,n,i),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nt]=t,Ue(r),n=r}t.stateNode=n}else Sn||Jd(u,t.type,t.stateNode);else t.stateNode=B_(u,i,t.memoizedProps);else l!==i?(l===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):l.count--,i===null?Sn||Jd(u,t.type,t.stateNode):B_(u,i,t.memoizedProps)):i===null&&t.stateNode!==null&&id(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,i),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&l&4&&id(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Gi,Gi=!1,Fn(n,t,i),Gi=u,Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{ts(n,""),Ne=!0}catch(ot){Ve(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,id(t,n,r!==null?r.memoizedProps:n)),l&1024&&(fd=!0);break;case 6:if(Fn(n,t,i),Hn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,Ne=!0}catch(ot){Ve(t,t.return,ot)}}break;case 3:if(Ne=!1,Fc=null,u=Mi,Mi=Wo(n.containerInfo),Fn(n,t,i),Mi=u,Hn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Is(n.containerInfo)}catch(ot){Ve(t,t.return,ot)}fd&&(fd=!1,L0(t)),Ne=!1;break;case 4:l=Gi,Gi=Sn,r=$p(),u=Mi,Mi=Wo(t.stateNode.containerInfo),Fn(n,t,i),Hn(t),Mi=u,Ne&&Fo&&(Mc=!0),Ne=r,Gi=l;break;case 12:Fn(n,t,i),Hn(t);break;case 31:Fn(n,t,i),Hn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 13:Fn(n,t,i),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Rc=X()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=Sn,z=Fe,Z=Gi;Sn=b||u,Gi=Z||u,Fe=z||_,Fn(n,t,i),Fe=z,Gi=Z,Sn=b,Hn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Sn||Fe||(n=_||Fe,i=Sn,r=Fe,Sn=u||Sn,Fe=n,Fa(t,2),Sn=i,Fe=r),!u&&Gi||hd(t,u)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,Tc(t,i))));break;case 19:Fn(n,t,i),Hn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 30:l&512&&(Fe||r===null||Rn(r,r.return)),l=$p(),u=Fo,_=(i&335544064)===i,b=t.memoizedProps,Fo=_&&na(b.default,b.update)!=="none",Fn(n,t,i),Hn(t),_&&r!==null&&Ne&&(t.flags|=4),Fo=u,Ne=l;break;case 21:break;case 7:l&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,i),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var i,r=t.return;r!==null;){if(_0(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ed(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(td(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var b=i.stateNode,z=ad(t);vc(t,z,b,_);break;case 5:var Z=i.stateNode;i.flags&32&&(ts(Z,""),i.flags&=-33);var ot=ad(t);vc(t,ot,Z,_);break;case 3:case 4:var xt=i.stateNode.containerInfo,Y=ad(t);rd(t,Y,xt,_);break;default:throw Error(s(161))}}catch(at){Ve(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function L0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;L0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ps=!0,n.reset(),Ps=!1),t=t.sibling}}function xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)O0(n,t),n=n.sibling;else T0(n)}function O0(t,n){var i=t.alternate;if(i===null)sd(t,!1);else switch(t.tag){case 3:if(dd=Vi=!1,y0(),xs(n,t),!Vi&&!Mc){if(t=Fi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];S_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dd=!0}Fi=null;break;case 5:xs(n,t);break;case 4:r=Vi,Vi=!1,xs(n,t),Vi&&(Mc=!0),Vi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?sd(t,!1):xs(n,t));break;case 30:r=Vi,l=y0(),Vi=!1,xs(n,t),Vi&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=ea(u,_),_=ea(i.memoizedProps,_);var b=na(u.default,u.update);b==="none"?n=!1:(u=i.memoizedState,i.memoizedState=null,i=t.child,kn=0,n=ud(t,i,n,_,b,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(As(t,t.memoizedProps.onUpdate),Fi=l):l!==null&&(l.push.apply(l,Fi),Fi=l),Vi=(t.flags&32)!==0?!0:r;break;default:xs(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)A0(t,n.alternate,n),n=n.sibling}function Fa(t,n){for(t=t.child;t!==null;){var i=t,r=n;switch(i.tag){case 0:case 11:case 14:case 15:Ba(4,i,i.return),Fa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&m0(i,i.return,l),Fa(i,r);break;case 27:(r&2)!==0&&L_(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Bo(i),Fa(i,r);break;case 6:Bo(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),Fa(i,r);break;case 22:i.memoizedState===null&&Fa(i,r);break;case 30:Rn(i,i.return),Fa(i,r);break;case 7:Rn(i,i.return);default:Fa(i,r)}t=t.sibling}}function Ei(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var r=n.alternate,l=t,u=n,_=u.flags,b=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(l,u,i),Io(4,u);break;case 1:if(Ei(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Ve(r,r.return,ot)}if(r=u,l=r.updateQueue,l!==null){var z=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)ng(Z[l],z)}catch(ot){Ve(r,r.return,ot)}}b&&_&64&&p0(u),Bi(u,u.return);break;case 27:(i&2)!==0&&v0(u);case 5:u.tag!==5&&u.tag!==27||g0(u),Ei(l,u,i),b&&r===null&&_&4&&nd(u),Bi(u,u.return);break;case 6:g0(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Sn||Jd(Wo(z.ownerDocument),u.type,z),Ei(l,u,i),b&&r===null&&_&4&&nd(u),Bi(u,u.return);break;case 12:Ei(l,u,i);break;case 31:Ei(l,u,i),b&&_&4&&D0(l,u);break;case 13:Ei(l,u,i),b&&_&4&&U0(l,u);break;case 22:u.memoizedState===null&&Ei(l,u,i),Bi(u,u.return);break;case 30:Ei(l,u,i),Bi(u,u.return);break;case 7:Bi(u,u.return);default:Ei(l,u,i)}n=n.sibling}}function md(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&To(i))}function gd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&To(t))}function mi(t,n,i,r){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)z0(t,n,i,r),n=n.sibling;else l&&E0(n)}function z0(t,n,i,r){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Sc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,i,r),u&2048&&Io(9,n);break;case 1:mi(t,n,i,r);break;case 3:mi(t,n,i,r),l&&dd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&To(u)));break;case 12:if(u&2048){mi(t,n,i,r),u=n.stateNode;try{var _=n.memoizedProps,b=_.id,z=_.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Z){Ve(n,n.return,Z)}}else mi(t,n,i,r);break;case 31:mi(t,n,i,r);break;case 13:mi(t,n,i,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Sc(b),_._visibility&2?mi(t,n,i,r):Ho(t,n)):(l&&b!==null&&b.memoizedState!==null&&Sc(n),_._visibility&2?mi(t,n,i,r):(_._visibility|=2,ys(t,n,i,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&md(b,n);break;case 24:mi(t,n,i,r),u&2048&&gd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Hi(u.child,!0),Hi(n.child,!0))),mi(t,n,i,r);break;default:mi(t,n,i,r)}}function ys(t,n,i,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,b=i,z=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:ys(u,_,b,z,l),Io(8,_);break;case 23:break;case 22:var ot=_.stateNode;_.memoizedState!==null?ot._visibility&2?ys(u,_,b,z,l):Ho(u,_):(ot._visibility|=2,ys(u,_,b,z,l)),l&&Z&2048&&md(_.alternate,_);break;case 24:ys(u,_,b,z,l),l&&Z&2048&&gd(_.alternate,_);break;default:ys(u,_,b,z,l)}n=n.sibling}}function Ho(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,r=n,l=r.flags;switch(r.tag){case 22:Ho(i,r),l&2048&&md(r.alternate,r);break;case 24:Ho(i,r),l&2048&&gd(r.alternate,r);break;default:Ho(i,r)}n=n.sibling}}var wr=8192;function Dr(t,n,i){if(t.subtreeFlags&wr)for(t=t.child;t!==null;)P0(t,n,i),t=t.sibling}function P0(t,n,i){switch(t.tag){case 26:Dr(t,n,i),t.flags&wr&&(t.memoizedState!==null?zM(i,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&k_(i,t)));break;case 5:Dr(t,n,i),t.flags&wr&&(t=t.stateNode,(n&335544128)===n&&k_(i,t));break;case 3:case 4:var r=Mi;Mi=Wo(t.stateNode.containerInfo),Dr(t,n,i),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=wr,wr=16777216,Dr(t,n,i),wr=r):Dr(t,n,i));break;case 30:if((t.flags&wr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Dr(t,n,i);break;default:Dr(t,n,i)}}function I0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Go(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];Mn=r,F0(r,t)}I0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)B0(t),t=t.sibling}function B0(t){switch(t.tag){case 0:case 11:case 15:Go(t),t.flags&2048&&Ba(9,t,t.return);break;case 3:Go(t);break;case 12:Go(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bc(t)):Go(t);break;default:Go(t)}}function bc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];Mn=r,F0(r,t)}I0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ba(8,n,n.return),bc(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,bc(n));break;default:bc(n)}t=t.sibling}}function F0(t,n){for(;Mn!==null;){var i=Mn;switch(i.tag){case 0:case 11:case 15:Ba(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Mn=r;else t:for(i=t;Mn!==null;){r=Mn;var l=r.sibling,u=r.return;if(C0(r),r===i){Mn=null;break t}if(l!==null){l.return=u,Mn=l;break t}Mn=u}}}var DS={getCacheForType:function(t){var n=Tn(cn),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return Tn(cn).controller.signal}},US=typeof WeakMap=="function"?WeakMap:Map,Pe=0,We=null,Ee=null,Ae=0,Ge=0,ti=null,Ha=!1,Ss=!1,_d=!1,fa=0,sn=0,Ga=0,Ur=0,Ac=0,ei=0,Ms=0,Vo=null,qn=null,vd=!1,Rc=0,H0=0,Cc=1/0,wc=null,Va=null,nn=0,Ti=null,Nr=null,Xi=0,xd=0,yd=null,G0=null,Es=null,Ts=null,bs=null,ko=0,Dc=null;function ni(){return(Pe&2)!==0&&Ae!==0?Ae&-Ae:Et.T!==null?Dd():Ct()}function V0(){if(ei===0)if((Ae&536870912)===0||ye){var t=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function As(t,n){if(n!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=M_(ea(t.memoizedProps,i))),Ts===null&&(Ts=[]),Ts.push(n.bind(null,r))}}function jn(t,n,i){(t===We&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Rs(t,0),ka(t,Ae,ei,!1)),hr(t,i),((Pe&2)===0||t!==We)&&(t===We&&((Pe&2)===0&&(Ur|=i),sn===4&&ka(t,Ae,ei,!1)),qi(t))}function k0(t,n,i){if((Pe&6)!==0)throw Error(s(327));var r=!i&&(n&127)===0&&(n&t.expiredLanes)===0||Ea(t,n),l=r?OS(t,n):Md(t,n,!0),u=r;do{if(l===0){Ss&&!r&&ka(t,n,0,!1);break}else{if(i=t.current.alternate,u&&!NS(i)){l=Md(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;l=Vo;var z=b.current.memoizedState.isDehydrated;if(z&&(Rs(b,_).flags|=256),_=Md(b,_,!1),_!==2&&_!==6){if(_d&&!z){b.errorRecoveryDisabledLanes|=u,Ur|=u,l=4;break t}u=qn,qn=l,u!==null&&(qn===null?qn=u:qn.push.apply(qn,u))}l=_}if(u=!1,l!==2)continue}}if(l===1){Rs(t,0),ka(t,n,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ka(r,n,ei,!Ha);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Rc+300-X(),10<l)){if(ka(r,n,ei,!Ha),dr(r,0,!0)!==0)break t;Xi=n,r.timeoutHandle=Gd(X0.bind(null,r,i,qn,wc,vd,n,ei,Ur,Ms,Ha,u,"Throttled",-0,0),l);break t}X0(r,i,qn,wc,vd,n,ei,Ur,Ms,Ha,u,null,-0,0)}}break}while(!0);qi(t)}function X0(t,n,i,r,l,u,_,b,z,Z,ot,xt,Y,at){t.timeoutHandle=-1;var zt=n.subtreeFlags,Kt=(u&335544064)===u;if(xt=null,(Kt||zt&8192||(zt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},$n=null,P0(n,u,xt),Kt&&(zt=xt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=Qo.bind(zt),Kt.finished.then(zt,zt))),zt=(u&62914560)===u?Rc-X():(u&4194048)===u?H0-X():0,zt=PM(xt,zt),zt!==null)){Xi=u,t.cancelPendingCommit=zt(J0.bind(null,t,n,u,i,r,l,_,b,z,Z,ot,xt,null,Y,at)),ka(t,u,_,!Z);return}J0(t,n,u,i,r,l,_,b,z,Z,ot,xt)}function NS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!Qn(u(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ka(t,n,i,r){n=Rl(t,n),n&=~Ac,n&=~Ur,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var u=31-Dn(l),_=1<<u;r[u]=-1,l&=~_}i!==0&&R(t,i,n)}function Uc(){return(Pe&6)===0?(Xo(0),!1):!0}function Sd(){if(Ee!==null){if(Ge===0)var t=Ee.return;else t=Ee,ra=xr=null,wf(t),hs=null,Ro=0,t=Ee;for(;t!==null;)h0(t.alternate,t),t=t.return;Ee=null}}function Rs(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,nM(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Xi=0,Sd(),We=t,Ee=i=ia(t.current,null),Ae=n,Ge=0,ti=null,Ha=!1,Ss=Ea(t,n),_d=!1,Ms=ei=Ac=Ur=Ga=sn=0,qn=Vo=null,vd=!1,fa=Rl(t,n),Fl(),i}function q0(t,n){pe=null,Et.H=uc,n===ds||n===Kl?(n=Jm(),Ge=3):n===gf?(n=Jm(),Ge=4):Ge=n===Xf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Ee===null&&(sn=1,fc(t,fi(n,t.current)))}function j0(){var t=bn.current;return t===null?!0:(Ae&4194048)===Ae?Nn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Nn:!1}function Y0(){var t=Et.H;return Et.H=uc,t===null?uc:t}function W0(){var t=Et.A;return Et.A=DS,t}function Nc(){sn=4,Ha||(Ae&4194048)!==Ae&&bn.current!==null||(Ss=!0),(Ga&134217727)===0&&(Ur&134217727)===0||We===null||ka(We,Ae,ei,!1)}function Md(t,n,i){var r=Pe;Pe|=2;var l=Y0(),u=W0();(We!==t||Ae!==n)&&(wc=null,Rs(t,n)),n=!1;var _=sn;t:do try{if(Ge!==0&&Ee!==null){var b=Ee,z=ti;switch(Ge){case 8:Sd(),_=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var Z=Ge;if(Ge=0,ti=null,Cs(t,b,z,Z),i&&Ss){_=0;break t}break;default:Z=Ge,Ge=0,ti=null,Cs(t,b,z,Z)}}LS(),_=sn;break}catch(ot){q0(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ra=xr=null,Pe=r,Et.H=l,Et.A=u,Ee===null&&(We=null,Ae=0,Fl()),_}function LS(){for(;Ee!==null;)Z0(Ee)}function OS(t,n){var i=Pe;Pe|=2;var r=Y0(),l=W0();We!==t||Ae!==n?(wc=null,Cc=X()+500,Rs(t,n)):Ss=Ea(t,n);t:do try{if(Ge!==0&&Ee!==null){n=Ee;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,Cs(t,n,u,1);break;case 2:case 9:if(Km(u)){Ge=0,ti=null,K0(n);break}n=function(){Ge!==2&&Ge!==9||We!==t||(Ge=7),qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:Km(u)?(Ge=0,ti=null,K0(n)):(Ge=0,ti=null,Cs(t,n,u,7));break;case 5:var _=null;switch(Ee.tag){case 26:_=Ee.memoizedState;case 5:case 27:var b=Ee;if(_?G_(_):b.stateNode.complete){Ge=0,ti=null;var z=b.sibling;if(z!==null)Ee=z;else{var Z=b.return;Z!==null?(Ee=Z,Lc(Z)):Ee=null}break e}}Ge=0,ti=null,Cs(t,n,u,5);break;case 6:Ge=0,ti=null,Cs(t,n,u,6);break;case 8:Sd(),sn=6;break t;default:throw Error(s(462))}}zS();break}catch(ot){q0(t,ot)}while(!0);return ra=xr=null,Et.H=r,Et.A=l,Pe=i,Ee!==null?0:(We=null,Ae=0,Fl(),sn)}function zS(){for(;Ee!==null&&!Ft();)Z0(Ee)}function Z0(t){var n=f0(t.alternate,t,fa);t.memoizedProps=t.pendingProps,n===null?Lc(t):Ee=n}function K0(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=a0(i,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=a0(i,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:wf(n);var r=n;r===yn&&(ye?(ql(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(ql(r),ye=!0));default:h0(i,n),n=Ee=Fm(n,fa),n=f0(i,n,fa)}t.memoizedProps=t.pendingProps,n===null?Lc(t):Ee=n}function Cs(t,n,i,r){ra=xr=null,wf(n),hs=null,Ro=0;var l=n.return;try{if(MS(t,l,n,i,Ae)){sn=1,fc(t,fi(i,t.current)),Ee=null;return}}catch(u){if(l!==null)throw Ee=l,u;sn=1,fc(t,fi(i,t.current)),Ee=null;return}n.flags&32768?(ye||r===1?t=!0:Ss||(Ae&536870912)!==0?t=!1:(Ha=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Q0(n,t)):Lc(n)}function Lc(t){var n=t;do{if((n.flags&32768)!==0){Q0(n,Ha);return}t=n.return;var i=AS(n.alternate,n,fa);if(i!==null){Ee=i;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);sn===0&&(sn=5)}function Q0(t,n){do{var i=RS(t.alternate,t);if(i!==null){i.flags&=32767,Ee=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=i}while(t!==null);sn=6,Ee=null}function J0(t,n,i,r,l,u,_,b,z,Z,ot,xt){t.cancelPendingCommit=null;do Oc();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,Ae=0),Nr=n,Ti=t,Xi=i,yd=l,G0=r,PS(t,n,i,_,b,z,xt)}}function PS(t,n,i,r,l,u,_){var b=n.lanes|n.childLanes;if(xd=b,b|=nf,Lu(t,i,b,r,l,u),Ts=null,(i&335544064)===i?(bs=uS(t),r=10262):(bs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,VS(At,function(){return Ad(),null})):(t.callbackNode=null,t.callbackPriority=0),xc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=jt.p,jt.p=2,u=Pe,Pe|=4;try{CS(t,n,i)}finally{Pe=u,jt.p=l,Et.T=r}}nn=1,xc?Es=lM(_,t.containerInfo,bs,Ed,Td,BS,bd,Ad,IS):(Ed(),Td(),bd())}function IS(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function BS(){nn===3&&(nn=0,O0(Nr,Ti),nn=4)}function Ed(){if(nn===1){nn=0;var t=Ti,n=Nr,i=Xi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=jt.p;jt.p=2;var u=Pe;Pe|=4;try{Fo=Mc=!1,N0(n,t,i),i=Bd;var _=wm(t.containerInfo),b=i.focusedElem,z=i.selectionRange;if(_!==b&&b&&b.ownerDocument&&Cm(b.ownerDocument.documentElement,b)){if(z!==null&&Qu(b)){var Z=z.start,ot=z.end;if(ot===void 0&&(ot=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(ot,b.value.length);else{var xt=b.ownerDocument||document,Y=xt&&xt.defaultView||window;if(Y.getSelection){var at=Y.getSelection(),zt=b.textContent.length,Kt=Math.min(z.start,zt),me=z.end===void 0?Kt:Math.min(z.end,zt);!at.extend&&Kt>me&&(_=me,me=Kt,Kt=_);var W=Rm(b,Kt),k=Rm(b,me);if(W&&k&&(at.rangeCount!==1||at.anchorNode!==W.node||at.anchorOffset!==W.offset||at.focusNode!==k.node||at.focusOffset!==k.offset)){var et=xt.createRange();et.setStart(W.node,W.offset),at.removeAllRanges(),Kt>me?(at.addRange(et),at.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),at.addRange(et))}}}}for(xt=[],at=b;at=at.parentNode;)at.nodeType===1&&xt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<xt.length;b++){var vt=xt[b];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Ps=!!Id,Bd=Id=null}finally{Pe=u,jt.p=l,Et.T=r}}t.current=n,nn=2}}function Td(){if(nn===2){nn=0;var t=Ti,n=Nr,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=jt.p;jt.p=2;var l=Pe;Pe|=4;try{A0(t,n.alternate,n)}finally{Pe=l,jt.p=r,Et.T=i}}nn=3}}function bd(){if(nn===4||nn===3){nn=0;var t=Es;Es=null,he();var n=Ti,i=Nr,r=Xi,l=G0,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?nn=5:(nn=0,Nr=Ti=null,$0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Va=null),$(r),i=i.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(be,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,u=jt.p,jt.p=2,Et.T=null;try{for(var _=n.onRecoverableError,b=0;b<l.length;b++){var z=l[b];_(z.value,{componentStack:z.stack})}}finally{Et.T=i,jt.p=u}}if(l=Ts,_=bs,bs=null,l!==null&&(Ts=null,_===null&&(_=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(_),i!==void 0&&t.finished.finally(i);(Xi&3)!==0&&Oc(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Dc?ko++:(ko=0,Dc=n):(ko=0,Dc=null),Xo(0)}}function $0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,To(n)))}function Oc(){return Es!==null&&(Es.skipTransition(),Es=null),Ed(),Td(),bd(),Ad()}function Ad(){if(nn!==5)return!1;var t=Ti,n=xd;xd=0;var i=$(Xi),r=Et.T,l=jt.p;try{jt.p=32>i?32:i,Et.T=null,i=yd,yd=null;var u=Ti,_=Xi;if(nn=0,Nr=Ti=null,Xi=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,B0(u.current),z0(u,u.current,_,i),Pe=b,Xo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{jt.p=l,Et.T=r,$0(t,n)}}function t_(t,n,i){n=fi(i,n),n=kf(t.stateNode,n,2),t=Oa(t,n,2),t!==null&&(hr(t,2),qi(t))}function Ve(t,n,i){if(t.tag===3)t_(t,t,i);else for(;n!==null;){if(n.tag===3){t_(n,t,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Va===null||!Va.has(r))){t=fi(i,t),i=Kg(2),r=Oa(n,i,2),r!==null&&(Qg(i,r,n,t),hr(r,2),qi(r));break}}n=n.return}}function Rd(t,n,i){var r=t.pingCache;if(r===null){r=t.pingCache=new US;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(i)||(_d=!0,l.add(i),t=FS.bind(null,t,n,i),n.then(t,t))}function FS(t,n,i){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,We===t&&(Ae&i)===i&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>X()-Rc)&&(Pe&2)===0?Rs(t,0):Ac|=i,Ms===Ae&&(Ms=0)),qi(t)}function e_(t,n){n===0&&(n=Cl()),t=gr(t,n),t!==null&&(hr(t,n),qi(t))}function HS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),e_(t,i)}function GS(t,n){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),e_(t,i)}function VS(t,n){return ne(t,n)}var ws=null,Ds=null,Cd=!1,zc=!1,wd=!1,Xa=0;function qi(t){t!==Ds&&t.next===null&&(Ds===null?ws=Ds=t:Ds=Ds.next=t),zc=!0,Cd||(Cd=!0,XS())}function Xo(t,n){if(!wd&&zc){wd=!0;do for(var i=!1,r=ws;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var _=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=l&~(_&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,r_(r,u))}else u=Ae,u=dr(r,r===We?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ea(r,u)||(i=!0,r_(r,u));r=r.next}while(i);wd=!1}}function kS(){n_()}function n_(){zc=Cd=!1;var t=0;Xa!==0&&eM()&&(t=Xa);for(var n=X(),i=null,r=ws;r!==null;){var l=r.next,u=i_(r,n);u===0?(r.next=null,i===null?ws=l:i.next=l,l===null&&(Ds=i)):(i=r,(t!==0||(u&3)!==0)&&(zc=!0)),r=l}nn!==0&&nn!==5||Xo(t),Xa!==0&&(Xa=0)}function i_(t,n){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-Dn(u),b=1<<_,z=l[_];z===-1?((b&i)===0||(b&r)!==0)&&(l[_]=Nu(b,n)):z<=n&&(t.expiredLanes|=b),u&=~b}if(n=We,i=Ae,i=dr(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Xt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ea(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(r!==null&&Xt(r),$(i)){case 2:case 8:i=Yt;break;case 32:i=At;break;case 268435456:i=Jt;break;default:i=At}return r=a_.bind(null,t),i=ne(i,r),t.callbackPriority=n,t.callbackNode=i,n}return r!==null&&r!==null&&Xt(r),t.callbackPriority=2,t.callbackNode=null,2}function a_(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Oc()&&t.callbackNode!==i)return null;var r=Ae;return r=dr(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(k0(t,r,n),i_(t,X()),t.callbackNode!=null&&t.callbackNode===i?a_.bind(null,t):null)}function r_(t,n){if(Oc())return null;k0(t,n,!0)}function XS(){iM(function(){(Pe&6)!==0?ne(Ot,kS):n_()})}function Dd(){if(Xa===0){var t=Mr;t===0&&(t=ur,ur<<=1,(ur&261888)===0&&(ur=256)),Xa=t}return Xa}function s_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function qS(t,n,i,r,l){if(n==="submit"&&i&&i.stateNode===l){var u=s_((l[Zt]||null).action),_=r.submitter;_&&(n=(n=_[Zt]||null)?s_(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var b=new zl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Xa!==0){var z=new FormData(l,_);Bf(i,{pending:!0,data:z,method:l.method,action:u},null,z)}}else typeof u=="function"&&(b.preventDefault(),z=new FormData(l,_),Bf(i,{pending:!0,data:z,method:l.method,action:u},u,z))},currentTarget:l}]})}}for(var Ud=0;Ud<ef.length;Ud++){var Nd=ef[Ud],jS=Nd.toLowerCase(),YS=Nd[0].toUpperCase()+Nd.slice(1);yi(jS,"on"+YS)}yi(Nm,"onAnimationEnd"),yi(Lm,"onAnimationIteration"),yi(Om,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(nS,"onTransitionRun"),yi(iS,"onTransitionStart"),yi(aS,"onTransitionCancel"),yi(zm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function o_(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],z=b.instance,Z=b.currentTarget;if(b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(ot){Bl(ot)}l.currentTarget=null,u=z}else for(_=0;_<r.length;_++){if(b=r[_],z=b.instance,Z=b.currentTarget,b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(ot){Bl(ot)}l.currentTarget=null,u=z}}}}function Te(t,n){var i=n[re];i===void 0&&(i=n[re]=new Set);var r=t+"__bubble";i.has(r)||(l_(n,t,2,!1),i.add(r))}function Ld(t,n,i){var r=0;n&&(r|=4),l_(i,t,r,n)}var Pc="_reactListening"+Math.random().toString(36).slice(2);function Od(t){if(!t[Pc]){t[Pc]=!0,Ze.forEach(function(i){i!=="selectionchange"&&(WS.has(i)||Ld(i,!1,t),Ld(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pc]||(n[Pc]=!0,Ld("selectionchange",!1,n))}}function l_(t,n,i,r){switch(Q_(n)){case 2:var l=HM;break;case 8:l=GM;break;default:l=th}i=l.bind(null,n,i,t),l=void 0,!Gu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function zd(t,n,i,r,l){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===l)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;b!==null;){if(_=ze(b),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=u=_;continue t}b=b.parentNode}}r=r.return}lm(function(){var Z=u,ot=Fu(i),xt=[];t:{var Y=Pm.get(t);if(Y!==void 0){var at=zl,zt=t;switch(t){case"keypress":if(Ll(i)===0)break t;case"keydown":case"keyup":at=Ny;break;case"focusin":zt="focus",at=qu;break;case"focusout":zt="blur",at=qu;break;case"beforeblur":case"afterblur":at=qu;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=yy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=Iy;break;case Nm:case Lm:case Om:at=Ey;break;case zm:at=Fy;break;case"scroll":case"scrollend":at=vy;break;case"wheel":at=Gy;break;case"copy":case"cut":case"paste":at=by;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=hm;break;case"submit":at=zy;break;case"toggle":case"beforetoggle":at=ky}var Kt=(n&4)!==0,me=!Kt&&(t==="scroll"||t==="scrollend"),W=Kt?Y!==null?Y+"Capture":null:Y;Kt=[];for(var k=Z,et;k!==null;){var vt=k;if(et=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||et===null||W===null||(vt=ho(k,W),vt!=null&&Kt.push(jo(k,vt,et))),me)break;k=k.return}0<Kt.length&&(Y=new at(Y,zt,null,i,ot),xt.push({event:Y,listeners:Kt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",at&&i!==Bu&&(zt=i.relatedTarget||i.fromElement)&&(ze(zt)||zt[oe]))break t;(Y||at)&&(zt=ot.window===ot?ot:(at=ot.ownerDocument)?at.defaultView||at.parentWindow:window,Y?(at=i.relatedTarget||i.toElement,Y=Z,at=at?ze(at):null,at!==null&&(me=f(at),Kt=at.tag,at!==me||Kt!==5&&Kt!==27&&Kt!==6)&&(at=null)):(Y=null,at=Z),Y!==at&&(Kt=fm,vt="onMouseLeave",W="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=hm,vt="onPointerLeave",W="onPointerEnter",k="pointer"),me=Y==null?zt:mn(Y),et=at==null?zt:mn(at),zt=new Kt(vt,k+"leave",Y,i,ot),zt.target=me,zt.relatedTarget=et,vt=null,ze(ot)===Z&&(Kt=new Kt(W,k+"enter",at,i,ot),Kt.target=et,Kt.relatedTarget=me,vt=Kt),me=vt,Kt=Y&&at?P(Y,at,ZS):null,Y!==null&&c_(xt,zt,Y,Kt,!1),at!==null&&me!==null&&c_(xt,me,at,Kt,!0)))}t:{if(Y=Z?mn(Z):window,at=Y.nodeName&&Y.nodeName.toLowerCase(),at==="select"||at==="input"&&Y.type==="file")var qt=Sm;else if(xm(Y))if(Mm)qt=$y;else{qt=Qy;var Re=Ky}else at=Y.nodeName,!at||at.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&Iu(Z.elementType)&&(qt=Sm):qt=Jy;if(qt&&(qt=qt(t,Z))){ym(xt,qt,i,ot);break t}Re&&Re(t,Y,Z)}switch(Re=Z?mn(Z):window,t){case"focusin":(xm(Re)||Re.contentEditable==="true")&&(as=Re,Ju=Z,So=null);break;case"focusout":So=Ju=as=null;break;case"mousedown":$u=!0;break;case"contextmenu":case"mouseup":case"dragend":$u=!1,Dm(xt,i,ot);break;case"selectionchange":if(eS)break;case"keydown":case"keyup":Dm(xt,i,ot)}var ie;if(Yu)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else is?_m(t,i)&&(ue="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ue="onCompositionStart");ue&&(pm&&i.locale!=="ko"&&(is||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&is&&(ie=cm()):(ba=ot,Vu="value"in ba?ba.value:ba.textContent,is=!0)),Re=Ic(Z,ue),0<Re.length&&(ue=new dm(ue,t,null,i,ot),xt.push({event:ue,listeners:Re}),ie?ue.data=ie:(ie=vm(i),ie!==null&&(ue.data=ie)))),(ie=qy?jy(t,i):Yy(t,i))&&(ue=Ic(Z,"onBeforeInput"),0<ue.length&&(Re=new dm("onBeforeInput","beforeinput",null,i,ot),xt.push({event:Re,listeners:ue}),Re.data=ie)),qS(xt,t,Z,i,ot)}o_(xt,n)})}function jo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function Ic(t,n){for(var i=n+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=ho(t,i),l!=null&&r.unshift(jo(t,l,u)),l=ho(t,n),l!=null&&r.push(jo(t,l,u))),t.tag===3)return r;t=t.return}return[]}function ZS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function c_(t,n,i,r,l){for(var u=n._reactName,_=[];i!==null&&i!==r;){var b=i,z=b.alternate,Z=b.stateNode;if(b=b.tag,z!==null&&z===r)break;b!==5&&b!==26&&b!==27||Z===null||(z=Z,l?(Z=ho(i,u),Z!=null&&_.unshift(jo(i,Z,z))):l||(Z=ho(i,u),Z!=null&&_.push(jo(i,Z,z)))),i=i.return}_.length!==0&&t.push({event:n,listeners:_})}var KS=/\r\n?/g,QS=/\u0000|\uFFFD/g;function u_(t){return(typeof t=="string"?t:""+t).replace(KS,`
`).replace(QS,"")}function f_(t,n){return n=u_(n),u_(t)===n}function ke(t,n,i,r,l,u){switch(i){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ts(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ts(t,""+r);else return;break;case"className":Dl(t,"class",r);break;case"tabIndex":Dl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,i,r);break;case"style":sm(t,r,u);return;case"data":if(n!=="object"){Dl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Ul(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(n!=="input"&&ke(t,n,"name",l.name,l,null),ke(t,n,"formEncType",l.formEncType,l,null),ke(t,n,"formMethod",l.formMethod,l,null),ke(t,n,"formTarget",l.formTarget,l,null)):(ke(t,n,"encType",l.encType,l,null),ke(t,n,"method",l.method,l,null),ke(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Ul(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=zi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));u?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Ul(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),wl(t,"popover",r);break;case"xlinkActuate":$i(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":$i(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":$i(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":$i(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":$i(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":$i(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":$i(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":$i(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":$i(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":wl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=gy.get(i)||i,wl(t,i,r);else return}Ne=!0}function Pd(t,n,i,r,l,u){switch(i){case"style":sm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));u?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")ts(t,r);else if(typeof r=="number"||typeof r=="bigint")ts(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),n=t[Zt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(u,r,l);break t}Ne=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):wl(t,i,r)}return}Ne=!0}function Cn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var _=i[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,_,i,null)}}l&&ke(t,n,"srcSet",i.srcSet,i,null),r&&ke(t,n,"src",i.src,i,null);return;case"input":Te("invalid",t);var b=u=_=l=null,z=null,Z=null;for(r in i)if(i.hasOwnProperty(r)){var ot=i[r];if(ot!=null)switch(r){case"name":l=ot;break;case"type":_=ot;break;case"checked":z=ot;break;case"defaultChecked":Z=ot;break;case"value":u=ot;break;case"defaultValue":b=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:ke(t,n,r,ot,i,null)}}nm(t,u,b,z,Z,_,l,!1);return;case"select":Te("invalid",t),r=_=u=null;for(l in i)if(i.hasOwnProperty(l)&&(b=i[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:ke(t,n,l,b,i,null)}n=u,i=_,t.multiple=!!r,n!=null?$r(t,!!r,n,!1):i!=null&&$r(t,!!r,i,!0);return;case"textarea":Te("invalid",t),u=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(b=i[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,_,b,i,null)}am(t,r,l,u);return;case"option":for(z in i)i.hasOwnProperty(z)&&(r=i[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,z,r,i,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)Te(qo[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in i)if(i.hasOwnProperty(Z)&&(r=i[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Z,r,i,null)}return;default:if(Iu(n)){for(ot in i)i.hasOwnProperty(ot)&&(r=i[ot],r!==void 0&&Pd(t,n,ot,r,i,void 0));return}}for(b in i)i.hasOwnProperty(b)&&(r=i[b],r!=null&&ke(t,n,b,r,i,null))}var JS={};function $S(t,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,_=null,b=null,z=null,Z=null,ot=null;for(at in i){var xt=i[at];if(i.hasOwnProperty(at)&&xt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":z=xt;default:r.hasOwnProperty(at)||ke(t,n,at,null,r,xt)}}for(var Y in r){var at=r[Y];if(xt=i[Y],r.hasOwnProperty(Y)&&(at!=null||xt!=null))switch(Y){case"type":at!==xt&&(Ne=!0),u=at;break;case"name":at!==xt&&(Ne=!0),l=at;break;case"checked":at!==xt&&(Ne=!0),Z=at;break;case"defaultChecked":at!==xt&&(Ne=!0),ot=at;break;case"value":at!==xt&&(Ne=!0),_=at;break;case"defaultValue":at!==xt&&(Ne=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==xt&&ke(t,n,Y,at,r,xt)}}zu(t,_,b,z,Z,ot,u,l);return;case"select":at=_=b=Y=null;for(u in i)if(z=i[u],i.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":at=z;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,z)}for(l in r)if(u=r[l],z=i[l],r.hasOwnProperty(l)&&(u!=null||z!=null))switch(l){case"value":u!==z&&(Ne=!0),Y=u;break;case"defaultValue":u!==z&&(Ne=!0),b=u;break;case"multiple":u!==z&&(Ne=!0),_=u;default:u!==z&&ke(t,n,l,u,r,z)}n=b,i=_,r=at,Y!=null?$r(t,!!i,Y,!1):!!r!=!!i&&(n!=null?$r(t,!!i,n,!0):$r(t,!!i,i?[]:"",!1));return;case"textarea":at=Y=null;for(b in i)if(l=i[b],i.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,l)}for(_ in r)if(l=r[_],u=i[_],r.hasOwnProperty(_)&&(l!=null||u!=null))switch(_){case"value":l!==u&&(Ne=!0),Y=l;break;case"defaultValue":l!==u&&(Ne=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&ke(t,n,_,l,r,u)}im(t,Y,at);return;case"option":for(var zt in i)Y=i[zt],i.hasOwnProperty(zt)&&Y!=null&&!r.hasOwnProperty(zt)&&(zt==="selected"?t.selected=!1:ke(t,n,zt,null,r,Y));for(z in r)Y=r[z],at=i[z],r.hasOwnProperty(z)&&Y!==at&&(Y!=null||at!=null)&&(z==="selected"?(Y!==at&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):ke(t,n,z,Y,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in i)Y=i[Kt],i.hasOwnProperty(Kt)&&Y!=null&&!r.hasOwnProperty(Kt)&&ke(t,n,Kt,null,r,Y);for(Z in r)if(Y=r[Z],at=i[Z],r.hasOwnProperty(Z)&&Y!==at&&(Y!=null||at!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:ke(t,n,Z,Y,r,at)}return;default:if(Iu(n)){for(var me in i)Y=i[me],i.hasOwnProperty(me)&&Y!==void 0&&!r.hasOwnProperty(me)&&Pd(t,n,me,void 0,r,Y);for(ot in r)Y=r[ot],at=i[ot],!r.hasOwnProperty(ot)||Y===at||Y===void 0&&at===void 0||Pd(t,n,ot,Y,r,at);return}}for(var W in i)Y=i[W],i.hasOwnProperty(W)&&Y!=null&&!r.hasOwnProperty(W)&&ke(t,n,W,null,r,Y);for(xt in r)Y=r[xt],at=i[xt],!r.hasOwnProperty(xt)||Y===at||Y==null&&at==null||ke(t,n,xt,Y,r,at)}function d_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,_=l.initiatorType,b=l.duration;if(u&&b&&d_(_)){for(_=0,b=l.responseEnd,r+=1;r<i.length;r++){var z=i[r],Z=z.startTime;if(Z>b)break;var ot=z.transferSize,xt=z.initiatorType;ot&&d_(xt)&&(z=z.responseEnd,_+=ot*(z<b?1:(b-Z)/(z-Z)))}if(--r,n+=8*(u+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Id=null,Bd=null;function Yo(t){return t.nodeType===9?t:t.ownerDocument}function h_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function p_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function m_(t,n,i,r){return i=Yo(i).createElement(t),i[Nt]=r,i[Zt]=n,Cn(i,t,n),Ue(i),i}function Fd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hd=null;function eM(){var t=window.event;return t&&t.type==="popstate"?t===Hd?!1:(Hd=t,!0):(Hd=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,nM=typeof clearTimeout=="function"?clearTimeout:void 0,g_=typeof Promise=="function"?Promise:void 0,__=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gd,iM=typeof queueMicrotask=="function"?queueMicrotask:typeof g_<"u"?function(t){return g_.resolve(null).then(t).catch(aM)}:Gd;function aM(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function v_(t,n){var i=n,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Is(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Zd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Zd(i);for(var u=i.firstChild;u;){var _=u.nextSibling,b=u.nodeName;u[Oe]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=_}}else i==="body"&&Zd(t.ownerDocument.body);i=l}while(i);Is(n)}function x_(t,n){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function y_(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function S_(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function rM(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Vd(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return rM(n,i,t)}function sM(t){return t.documentElement.clientHeight}function oM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function lM(t,n,i,r,l,u,_,b,z){var Z=n.nodeType===9?n:n.ownerDocument;try{var ot=Z.startViewTransition({update:function(){var Y=Z.defaultView,at=Y.navigation&&Y.navigation.transition,zt=Z.fonts.status;r();var Kt=[];if(zt==="loaded"&&(sM(Z),Z.fonts.status==="loading"&&Kt.push(Z.fonts.ready)),zt=Kt.length,t!==null)for(var me=t.suspenseyImages,W=0,k=0;k<me.length;k++){var et=me[k];if(!et.complete){var vt=et.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<Y.innerHeight&&vt.left<Y.innerWidth){if(W+=V_(et),W>Hc){Kt.length=zt;break}et=new Promise(oM.bind(et)),Kt.push(et)}}}if(0<Kt.length)return Y=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,Y]):Y).then(u,u);if(l(),at)return at.finished.then(u,u);u()},types:i});Z.__reactViewTransition=ot;var xt=[];return ot.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),at=0;at<Y.length;at++){var zt=Y[at],Kt=zt.effect,me=Kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){xt.push(zt),zt=Kt.getKeyframes();for(var W=me=void 0,k=!0,et=0;et<zt.length;et++){var vt=zt[et],qt=vt.width;if(me===void 0)me=qt;else if(me!==qt){k=!1;break}if(qt=vt.height,W===void 0)W=qt;else if(W!==qt){k=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}k&&me!==void 0&&W!==void 0&&(Kt.setKeyframes(zt),k=getComputedStyle(Kt.target,Kt.pseudoElement),k.width!==me||k.height!==W)&&(k=zt[0],k.width=me,k.height=W,k=zt[zt.length-1],k.width=me,k.height=W,Kt.setKeyframes(zt))}}_()},function(Y){Z.__reactViewTransition===ot&&(Z.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&z(Y)}finally{r(),l(),_()}}),ot.finished.finally(function(){for(var Y=0;Y<xt.length;Y++)xt[Y].cancel();Z.__reactViewTransition===ot&&(Z.__reactViewTransition=null),b()}),ot}catch{return r(),l(),_(),null}}function Lr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Lr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:B({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Lr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(i[l])}return r},Lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function M_(t){return{name:t,group:new Lr("group",t),imagePair:new Lr("image-pair",t),old:new Lr("old",t),new:new Lr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(T_(u,t,n,i)===-1){var _=this,b=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(b=function(z){_.removeEventListener(t,n,i),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(l=_.removeEventListener.bind(_,t,n,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Us(i),u.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:b,cleanup:l}),p(this._fragmentFiber.child,!1,cM,t,b,r)}this._eventListeners=u}};function cM(t,n,i,r){return S(t).addEventListener(n,i,r),!1}ii.prototype.removeEventListener=function(t,n,i){var r=this._eventListeners;if(r!==null&&(n=T_(r,t,n,i),n!==-1)){var l=r[n];i=l.attachedListener;var u=l.cleanup;l=Us(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,uM,t,i,l),r.splice(n,1),u!==null&&u()}};function uM(t,n,i,r){return S(t).removeEventListener(n,i,r),!1}function Us(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function E_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function T_(t,n,i,r){if(t.length===0)return-1;r=E_(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===i&&E_(u.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,Us(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,Us(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,b_,t,void 0,void 0)};function b_(t,n){return t.tag===6?!1:(t=S(t),MM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,kd,n,void 0,void 0);for(var i=n.length-1;0<=i&&!b_(n[i],t);i--);};function kd(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Yo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,fM,t,void 0,void 0))};function fM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,dM,t,void 0,void 0)};function dM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,hM,t,void 0,void 0);for(var i=n=0;i<bi.length;i++){var r=bi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function hM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var bi=[],Xd=!1;function pM(t,n,i){bi.push({fragmentInstance:t,observer:n,instance:i}),Xd||(Xd=!0,EM(function(){Xd=!1;var r=bi;bi=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,mM,t,void 0,void 0),t};function mM(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,kd,i,void 0,void 0);var r=S(n);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(i[0]),l=S(i[i.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&l===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||gM(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function gM(t,n,i,r,l){var u=ze(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){i=!0;break t}u=u.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===i)&&(n=P(i,u,H),n===null?n=!1:(p(n,!0,L,u,i),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=P(r,u,H),n===null?n=!1:(p(n,!0,w,u,r),u=y,U=y=null,n=u!==null)),n):!1}function A_(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,kd,n,void 0,void 0);var i=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),A_(t,i);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?n.length-1:0;r!==(i?-1:n.length);){var l=n[r];l.tag===6?(l=S(l),A_(l,i)):S(l).scrollIntoView(t),r+=i?-1:1}};function _M(t,n){return t=S(t),R_(t,n),!1}function R_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function C_(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Us(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){for(var _=0,b=0;b<bi.length;b++){var z=bi[b];(z.fragmentInstance!==n||z.observer!==u||z.instance!==t)&&(bi[_++]=z)}bi.length=_,u.observe(t)}),R_(t,n))}function vM(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Us(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?pM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function qd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":qd(i),se(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function xM(t,n,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Oe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function yM(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=gi(t.nextSibling),t===null))return null;return t}function w_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function jd(t){return t.data==="$?"||t.data==="$~"}function Yd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SM(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wd=null;function D_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return gi(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function U_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function MM(t,n){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function EM(t){__(function(){__(function(n){return t(n)})})}function N_(t,n,i){switch(n=Yo(i),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function L_(t,n,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&ke(t,n,r,null,JS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),se(t)}function Zd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);se(t)}var _i=new Map,O_=new Set;function Wo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var da=jt.d;jt.d={f:TM,r:bM,D:AM,C:RM,L:CM,m:wM,X:UM,S:DM,M:NM};function TM(){var t=da.f(),n=Uc();return t||n}function bM(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?Pg(n):da.r(t)}var Ns=typeof document>"u"?null:document;function z_(t,n,i){var r=Ns;if(r&&typeof n=="string"&&n){var l=ci(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),O_.has(l)||(O_.add(l),t={rel:t,crossOrigin:i,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ue(n),r.head.appendChild(n)))}}function AM(t){da.D(t),z_("dns-prefetch",t,null)}function RM(t,n){da.C(t,n),z_("preconnect",t,n)}function CM(t,n,i){da.L(t,n,i);var r=Ns;if(r&&t&&n){var l='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ci(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ci(i.imageSizes)+'"]')):l+='[href="'+ci(t)+'"]';var u=l;switch(n){case"style":u=Ls(t);break;case"script":u=Os(t)}if(!(_i.has(u)||(t=B({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),_i.set(u,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Zo(u))||n==="script"&&r.querySelector(Ko(u))))){var _=r.createElement("link");Cn(_,"link",t),n==="style"&&(_[De]=!0,_.onload=_.onerror=function(){Ta(_)}),Ue(_),r.head.appendChild(_)}}}function wM(t,n){da.m(t,n);var i=Ns;if(i&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Os(t)}if(!_i.has(u)&&(t=B({rel:"modulepreload",href:t},n),_i.set(u,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Ko(u)))return}r=i.createElement("link"),Cn(r,"link",t),Ue(r),i.head.appendChild(r)}}}function DM(t,n,i){da.S(t,n,i);var r=Ns;if(r&&t){var l=Zn(r).hoistableStyles,u=Ls(t);n=n||"default";var _=l.get(u);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(Zo(u)))b.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":n},i),(i=_i.get(u))&&Kd(t,i);var z=_=r.createElement("link");Ue(z),Cn(z,"link",t),z._p=new Promise(function(Z,ot){z.onload=Z,z.onerror=ot}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Bc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},l.set(u,_)}}}function UM(t,n){da.X(t,n);var i=Ns;if(i&&t){var r=Zn(i).hoistableScripts,l=Os(t),u=r.get(l);u||(u=i.querySelector(Ko(l)),u||(t=B({src:t,async:!0},n),(n=_i.get(l))&&Qd(t,n),u=i.createElement("script"),Ue(u),Cn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function NM(t,n){da.M(t,n);var i=Ns;if(i&&t){var r=Zn(i).hoistableScripts,l=Os(t),u=r.get(l);u||(u=i.querySelector(Ko(l)),u||(t=B({src:t,async:!0,type:"module"},n),(n=_i.get(l))&&Qd(t,n),u=i.createElement("script"),Ue(u),Cn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function P_(t,n,i,r){var l=(l=Ie.current)?Wo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ls(i.href),n=Zn(l).hoistableStyles,r=n.get(i),r||(r={type:"style",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ls(i.href);var u=Zn(l).hoistableStyles,_=u.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=l.querySelector(Zo(t)))?u._p||(_.instance=u,_.state.loading=5):(u=_i.get(t),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},_i.set(t,u)),LM(l,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Os(i),n=Zn(l).hoistableScripts,r=n.get(i),r||(r={type:"script",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ls(t){return'href="'+ci(t)+'"'}function Zo(t){return'link[rel="stylesheet"]['+t+"]"}function I_(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function LM(t,n,i,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[De]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[De]=!0,n.onload=n.onerror=Ta.bind(null,n),Cn(n,"link",i),Ue(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Os(t){return'[src="'+ci(t)+'"]'}function Ko(t){return"script[async]"+t}function B_(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(i.href)+'"]');if(r)return n.instance=r,Ue(r),r;var l=B({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ue(r),Cn(r,"style",l),Bc(r,i.precedence,t),n.instance=r;case"stylesheet":l=Ls(i.href);var u=t.querySelector(Zo(l));if(u)return n.state.loading|=4,n.instance=u,Ue(u),u;r=I_(i),(l=_i.get(l))&&Kd(r,l),u=(t.ownerDocument||t).createElement("link"),Ue(u);var _=u;return _._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),Cn(u,"link",r),n.state.loading|=4,Bc(u,i.precedence,t),n.instance=u;case"script":return u=Os(i.src),(l=t.querySelector(Ko(u)))?(n.instance=l,Ue(l),l):(r=i,(l=_i.get(u))&&(r=B({},i),Qd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ue(l),Cn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bc(r,i.precedence,t));return n.instance}function Bc(t,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Qd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fc=null;function F_(t,n,i){if(Fc===null){var r=new Map,l=Fc=new Map;l.set(i,r)}else l=Fc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var u=i[l];if(!(u[Oe]||u[Nt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(u):r.set(_,[u])}}return r}function Jd(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function OM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function H_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function G_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function V_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function k_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=V_(n),t.suspenseyImages.push(n)),t=IM.bind(t),n.decode().then(t,t))}function zM(t,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ls(r.href),u=n.querySelector(Zo(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Qo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=u,Ue(u);return}u=n.ownerDocument||n,r=I_(r),(l=_i.get(l))&&Kd(r,l),u=u.createElement("link"),Ue(u);var _=u;_._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),Cn(u,"link",r),i.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Qo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Hc=0;function PM(t,n){return t.stylesheets&&t.count===0&&Vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Hc===0&&(Hc=62500*tM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Hc?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function X_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Qo(){this.count--,X_(this)}function IM(){this.imgCount--,X_(this)}var Gc=null;function Vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gc=new Map,n.forEach(BM,t),Gc=null,Qo.call(t))}function BM(t,n){if(!(n.state.loading&4)){var i=Gc.get(t);if(i)var r=i.get(null);else{i=new Map,Gc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var _=l[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=n.instance,_=l.getAttribute("data-precedence"),u=i.get(_)||r,u===r&&i.set(null,l),i.set(_,l),this.count++,r=Qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var zs={$$typeof:ft,Provider:null,Consumer:null,_currentValue:I,_currentValue2:I,_threadCount:0};function FM(t,n,i,r,l,u,_,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function q_(t,n,i,r,l,u,_,b,z,Z,ot,xt){return t=new FM(t,n,i,_,z,Z,ot,xt,b),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=hf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:n},_f(u),t}function j_(t){return t?(t=os,t):os}function Y_(t,n,i,r,l,u){l=j_(l),r.context===null?r.context=l:r.pendingContext=l,r=La(n),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Oa(t,r,n),i!==null&&(jn(i,t,n),Co(i,t,n))}function W_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function $d(t,n){W_(t,n),(t=t.alternate)&&W_(t,n)}function Z_(t){if(t.tag===13||t.tag===31){var n=gr(t,67108864);n!==null&&jn(n,t,67108864),$d(t,67108864)}}function K_(t){if(t.tag===13||t.tag===31){var n=ni();n=pt(n);var i=gr(t,n);i!==null&&jn(i,t,n),$d(t,n)}}var Ps=!0;function HM(t,n,i,r){var l=Et.T;Et.T=null;var u=jt.p;try{jt.p=2,th(t,n,i,r)}finally{jt.p=u,Et.T=l}}function GM(t,n,i,r){var l=Et.T;Et.T=null;var u=jt.p;try{jt.p=8,th(t,n,i,r)}finally{jt.p=u,Et.T=l}}function th(t,n,i,r){if(Ps){var l=eh(r);if(l===null)zd(t,n,r,kc,i),J_(t,r);else if(kM(l,t,n,i,r))r.stopPropagation();else if(J_(t,r),n&4&&-1<VM.indexOf(t)){for(;l!==null;){var u=xe(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=li(u.pendingLanes);if(_!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var z=1<<31-Dn(_);b.entanglements[1]|=z,_&=~z}qi(u),(Pe&6)===0&&(Cc=X()+500,Xo(0))}}break;case 31:case 13:b=gr(u,2),b!==null&&jn(b,u,2),Uc(),$d(u,2)}if(u=eh(r),u===null&&zd(t,n,r,kc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else zd(t,n,r,null,i)}}function eh(t){return t=Fu(t),nh(t)}var kc=null;function nh(t){if(kc=null,t=ze(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=d(n),t!==null)return t;t=null}else if(i===31){if(t=h(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return kc=t,null}function Q_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Ot:return 2;case Yt:return 8;case At:case Mt:return 32;case Jt:return 268435456;default:return 32}default:return 32}}var ih=!1,ja=null,Ya=null,Wa=null,Jo=new Map,$o=new Map,Za=[],VM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function J_(t,n){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":Wa=null;break;case"pointerover":case"pointerout":Jo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(n.pointerId)}}function tl(t,n,i,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},n!==null&&(n=xe(n),n!==null&&Z_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function kM(t,n,i,r,l){switch(n){case"focusin":return ja=tl(ja,t,n,i,r,l),!0;case"dragenter":return Ya=tl(Ya,t,n,i,r,l),!0;case"mouseover":return Wa=tl(Wa,t,n,i,r,l),!0;case"pointerover":var u=l.pointerId;return Jo.set(u,tl(Jo.get(u)||null,t,n,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,$o.set(u,tl($o.get(u)||null,t,n,i,r,l)),!0}return!1}function $_(t){var n=ze(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){t.blockedOn=n,Ht(t.priority,function(){K_(i)});return}}else if(n===31){if(n=h(i),n!==null){t.blockedOn=n,Ht(t.priority,function(){K_(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=eh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Bu=r,i.target.dispatchEvent(r),Bu=null}else return n=xe(i),n!==null&&Z_(n),t.blockedOn=i,!1;n.shift()}return!0}function tv(t,n,i){Xc(t)&&i.delete(n)}function XM(){ih=!1,ja!==null&&Xc(ja)&&(ja=null),Ya!==null&&Xc(Ya)&&(Ya=null),Wa!==null&&Xc(Wa)&&(Wa=null),Jo.forEach(tv),$o.forEach(tv)}function qc(t,n){t.blockedOn===n&&(t.blockedOn=null,ih||(ih=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,XM)))}var jc=null;function ev(t){jc!==t&&(jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jc===t&&(jc=null);for(var n=0;n<t.length;n+=3){var i=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(nh(r||i)===null)continue;break}var u=xe(i);u!==null&&(t.splice(n,3),n-=3,Bf(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Is(t){function n(z){return qc(z,t)}ja!==null&&qc(ja,t),Ya!==null&&qc(Ya,t),Wa!==null&&qc(Wa,t),Jo.forEach(n),$o.forEach(n);for(var i=0;i<Za.length;i++){var r=Za[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Za.length&&(i=Za[0],i.blockedOn===null);)$_(i),i.blockedOn===null&&Za.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],_=l[Zt]||null;if(typeof u=="function")_||ev(i);else if(_){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,_=u[Zt]||null)b=_.formAction;else if(nh(l)!==null)continue}else b=_.action;typeof b=="function"?i[r+1]=b:(i.splice(r,3),r-=3),ev(i)}}}function nv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ah(t){this._internalRoot=t}Yc.prototype.render=ah.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var i=n.current,r=ni();Y_(i,r,t,n,null,null)},Yc.prototype.unmount=ah.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Y_(t.current,2,null,t,null,null),Uc(),n[oe]=null}};function Yc(t){this._internalRoot=t}Yc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ct();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Za.length&&n!==0&&n<Za[i].priority;i++);Za.splice(i,0,t),i===0&&$_(t)}};var iv=e.version;if(iv!=="19.3.1")throw Error(s(527,iv,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var qM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{be=Wc.inject(qM),en=Wc}catch{}}return nl.createRoot=function(t,n){if(!c(t))throw Error(s(299));var i=!1,r="",l=jg,u=Yg,_=Wg;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=q_(t,1,!1,null,null,i,r,null,l,u,_,nv),t[oe]=n.current,Od(t),new ah(n)},nl.hydrateRoot=function(t,n,i){if(!c(t))throw Error(s(299));var r=!1,l="",u=jg,_=Yg,b=Wg,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(b=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),n=q_(t,1,!0,n,i??null,r,l,z,u,_,b,nv),n.context=j_(null),i=n.current,r=ni(),r=pt(r),l=La(r),l.callback=null,Oa(i,l,r),i=r,n.current.lanes=i,hr(n,i),qi(n),t[oe]=n.current,Od(t),new Yc(n)},nl.version="19.3.1",nl}var pv;function aE(){if(pv)return oh.exports;pv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),oh.exports=iE(),oh.exports}var rE=aE();const sE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),oE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,s)=>s?s.toUpperCase():a.toLowerCase()),mv=o=>{const e=oE(o);return e.charAt(0).toUpperCase()+e.slice(1)},yx=(...o)=>o.filter((e,a,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===a).join(" ").trim(),lE=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var cE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const uE=ae.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:d,...h},g)=>ae.createElement("svg",{ref:g,...cE,width:e,height:e,stroke:o,strokeWidth:s?Number(a)*24/Number(e):a,className:yx("lucide",c),...!f&&!lE(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,v])=>ae.createElement(m,v)),...Array.isArray(f)?f:[f]]));const ve=(o,e)=>{const a=ae.forwardRef(({className:s,...c},f)=>ae.createElement(uE,{ref:f,iconNode:e,className:yx(`lucide-${sE(mv(o))}`,`lucide-${o}`,s),...c}));return a.displayName=mv(o),a};const fE=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],dE=ve("arrow-down",fE);const hE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Sx=ve("arrow-right",hE);const pE=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],mE=ve("arrow-up",pE);const gE=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],_E=ve("bike",gE);const vE=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],xE=ve("bus",vE);const yE=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],SE=ve("calendar-days",yE);const ME=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],EE=ve("car-front",ME);const TE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ul=ve("check",TE);const bE=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],jh=ve("chevron-down",bE);const AE=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],RE=ve("chevron-right",AE);const CE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],wE=ve("circle-question-mark",CE);const DE=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],UE=ve("clipboard-paste",DE);const NE=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],LE=ve("clock-3",NE);const OE=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],zE=ve("copy",OE);const PE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Mx=ve("download",PE);const IE=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],BE=ve("ellipsis",IE);const FE=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],HE=ve("file-text",FE);const GE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],VE=ve("footprints",GE);const kE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],XE=ve("grip-vertical",kE);const qE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],jE=ve("list",qE);const YE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],gv=ve("loader-circle",YE);const WE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Ex=ve("map-pin",WE);const ZE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],KE=ve("maximize",ZE);const QE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],JE=ve("minimize",QE);const $E=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],t1=ve("pause",$E);const e1=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],n1=ve("plane",e1);const i1=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],a1=ve("play",i1);const r1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Tx=ve("plus",r1);const s1=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],o1=ve("rectangle-horizontal",s1);const l1=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],c1=ve("rectangle-vertical",l1);const u1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],bx=ve("rotate-ccw",u1);const f1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],d1=ve("search",f1);const h1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],p1=ve("shield-check",h1);const m1=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],g1=ve("ship",m1);const _1=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],v1=ve("sliders-horizontal",_1);const x1=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],y1=ve("sparkles",x1);const S1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],M1=ve("square",S1);const E1=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],T1=ve("train-front",E1);const b1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],A1=ve("trash-2",b1);const R1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ax=ve("x",R1),Eu=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],fl=120,Ru=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],C1=new Intl.DisplayNames(["en"],{type:"region"}),Fp=o=>o?C1.of(o)||o:"Custom location",Rx=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",fh=o=>o[5]||o[0];function Hp(o,e){const a=Math.PI/180,s=Math.sin((e[2]-o[2])*a/2)**2+Math.cos(o[2]*a)*Math.cos(e[2]*a)*Math.sin((e[3]-o[3])*a/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const Cx=o=>o.slice(1).reduce((e,a,s)=>e+Hp(o[s].place,a.place),0),Yh=o=>Math.round(o).toLocaleString("en-US"),Tu=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let wx=[];const w1=[["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],D1={nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function U1(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();wx=[...Ru.map(a=>a.place),...e,...w1].map(a=>({p:a,n:Tu(a[0]),detail:Tu(a[6]||"")}))}function Dx(o,e=!1){const a=o.match(/^(.{1,60}?)\s*@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);if(a)return Math.abs(+a[2])<=90&&Math.abs(+a[3])<=180?[[a[1].trim(),"",+a[2],+a[3]]]:[];const[s,...c]=Tu(o).split(",").map(g=>g.trim());if(!s)return[];const f=s.toUpperCase(),d=[];for(const{p:g,n:m,detail:v}of wx){const p=m===s||m===D1[s],x=g[5],M=x===f,T=x?.startsWith(f);if(!M&&!p&&(e||!m.startsWith(s)&&!T&&!(s.length>2&&(v.includes(s)||m.includes(s))))||!c.every(S=>!S||g[1].toLowerCase()===S||g[4]?.toLowerCase()===S||Tu(Fp(g[1]))===S||{uk:"GB",usa:"US",uae:"AE"}[S]===g[1]))continue;let A=6;M?A=-1:p?A=x?2:m===s?0:1:T?A=3:m.startsWith(s)&&(A=x?5:4),d.push([A,g])}d.sort((g,m)=>g[0]-m[0]);const h=[];for(const[,g]of d)if(h.some(m=>g[5]?g[5]===m[5]:!m[5]&&m[0]===g[0]&&m[1]===g[1]&&Hp(m,g)<12)||h.push(g),h.length===9)break;return h}const Wh=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,_v=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For a place outside the city index, use Name @ latitude,longitude with decimal coordinates I provide.

Example output:
${Wh}

My travel notes:
[Paste your notes here]`,Zc=o=>o.map(({place:e,date:a,mode:s},c)=>[a,e[5]||(e[1]?[e[0],e[4],e[1]].filter(Boolean).join(", "):e[0]+" @ "+e[2]+","+e[3]),c?s:"Start"].join(" | ")).join(`
`);function N1(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(a=>a.trim()).filter(Boolean);if(e.length<2||e.length>fl)throw Error("Enter 2–"+fl+" stops, one per line or separated by arrows.");return e.map((a,s)=>{const c=a.split("|").map(p=>p.trim()),[f,d,h]=c.length===1?["",a,"Flight"]:c,g=p=>{throw Error("Stop "+(s+1)+" — "+p)};c.length!==1&&c.length!==3&&g("Use date | place | mode."),f&&(!/^\d{4}-\d{2}-\d{2}$/.test(f)||isNaN(Date.parse(f))||new Date(f).toISOString().slice(0,10)!==f)&&g("Use YYYY-MM-DD or leave the date blank.");const m=Eu.find(p=>p.toLowerCase()===h?.toLowerCase());!m&&!(s===0&&h?.toLowerCase()==="start")&&g("Use "+Eu.join(", ")+".");const v=Dx(d,!0)[0];return v||g("Cannot find “"+d+"”. Try a city, IATA code or Name @ lat,lon."),{place:v,date:f,mode:m||"Flight"}})}const Gp="180",L1=0,vv=1,O1=2,Ux=1,z1=2,va=3,cr=0,Wn=1,Yi=2,or=0,to=1,xv=2,yv=3,Sv=4,P1=5,kr=100,I1=101,B1=102,F1=103,H1=104,G1=200,V1=201,k1=202,X1=203,Zh=204,Kh=205,q1=206,j1=207,Y1=208,W1=209,Z1=210,K1=211,Q1=212,J1=213,$1=214,Qh=0,Jh=1,$h=2,no=3,tp=4,ep=5,np=6,ip=7,Nx=0,tT=1,eT=2,lr=0,nT=1,iT=2,aT=3,rT=4,sT=5,oT=6,lT=7,Lx=300,io=301,ao=302,ap=303,rp=304,Cu=306,dl=1e3,qr=1001,sp=1002,si=1003,cT=1004,Kc=1005,Ui=1006,dh=1007,jr=1008,Sa=1009,Ox=1010,zx=1011,hl=1012,Vp=1013,Zr=1014,xa=1015,Sl=1016,kp=1017,Xp=1018,pl=1020,Px=35902,Ix=35899,Bx=1021,Fx=1022,Ni=1023,ml=1026,gl=1027,qp=1028,jp=1029,Hx=1030,Yp=1031,Wp=1033,vu=33776,xu=33777,yu=33778,Su=33779,op=35840,lp=35841,cp=35842,up=35843,fp=36196,dp=37492,hp=37496,pp=37808,mp=37809,gp=37810,_p=37811,vp=37812,xp=37813,yp=37814,Sp=37815,Mp=37816,Ep=37817,Tp=37818,bp=37819,Ap=37820,Rp=37821,Cp=36492,wp=36494,Dp=36495,Up=36283,Np=36284,Lp=36285,Op=36286,uT=3200,fT=3201,dT=0,hT=1,ar="",xi="srgb",ro="srgb-linear",bu="linear",je="srgb",Bs=7680,Mv=519,pT=512,mT=513,gT=514,Gx=515,_T=516,vT=517,xT=518,yT=519,Ev=35044,Tv="300 es",Wi=2e3,Au=2001;class oo{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){const s=this._listeners;if(s===void 0)return;const c=s[e];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const s=a[e.type];if(s!==void 0){e.target=this;const c=s.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=Math.PI/180,zp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Ce(o,e,a){return Math.max(e,Math.min(a,o))}function ST(o,e){return(o%e+e)%e}function ph(o,e,a){return(1-a)*o+a*e}function il(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,a=0){He.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,s=this.y,c=e.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Ce(this.x,e.x,a.x),this.y=Ce(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Ce(this.x,e,a),this.y=Ce(this.y,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*c+e.x,this.y=f*c+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class El{constructor(e=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=c}static slerpFlat(e,a,s,c,f,d,h){let g=s[c+0],m=s[c+1],v=s[c+2],p=s[c+3];const x=f[d+0],M=f[d+1],T=f[d+2],A=f[d+3];if(h===0){e[a+0]=g,e[a+1]=m,e[a+2]=v,e[a+3]=p;return}if(h===1){e[a+0]=x,e[a+1]=M,e[a+2]=T,e[a+3]=A;return}if(p!==A||g!==x||m!==M||v!==T){let S=1-h;const y=g*x+m*M+v*T+p*A,U=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const H=Math.sqrt(L),P=Math.atan2(H,y*U);S=Math.sin(S*P)/H,h=Math.sin(h*P)/H}const w=h*U;if(g=g*S+x*w,m=m*S+M*w,v=v*S+T*w,p=p*S+A*w,S===1-h){const H=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=H,m*=H,v*=H,p*=H}}e[a]=g,e[a+1]=m,e[a+2]=v,e[a+3]=p}static multiplyQuaternionsFlat(e,a,s,c,f,d){const h=s[c],g=s[c+1],m=s[c+2],v=s[c+3],p=f[d],x=f[d+1],M=f[d+2],T=f[d+3];return e[a]=h*T+v*p+g*M-m*x,e[a+1]=g*T+v*x+m*p-h*M,e[a+2]=m*T+v*M+h*x-g*p,e[a+3]=v*T-h*p-g*x-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,c){return this._x=e,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const s=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),v=h(c/2),p=h(f/2),x=g(s/2),M=g(c/2),T=g(f/2);switch(d){case"XYZ":this._x=x*v*p+m*M*T,this._y=m*M*p-x*v*T,this._z=m*v*T+x*M*p,this._w=m*v*p-x*M*T;break;case"YXZ":this._x=x*v*p+m*M*T,this._y=m*M*p-x*v*T,this._z=m*v*T-x*M*p,this._w=m*v*p+x*M*T;break;case"ZXY":this._x=x*v*p-m*M*T,this._y=m*M*p+x*v*T,this._z=m*v*T+x*M*p,this._w=m*v*p-x*M*T;break;case"ZYX":this._x=x*v*p-m*M*T,this._y=m*M*p+x*v*T,this._z=m*v*T-x*M*p,this._w=m*v*p+x*M*T;break;case"YZX":this._x=x*v*p+m*M*T,this._y=m*M*p+x*v*T,this._z=m*v*T-x*M*p,this._w=m*v*p-x*M*T;break;case"XZY":this._x=x*v*p-m*M*T,this._y=m*M*p-x*v*T,this._z=m*v*T+x*M*p,this._w=m*v*p+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const s=a/2,c=Math.sin(s);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,s=a[0],c=a[4],f=a[8],d=a[1],h=a[5],g=a[9],m=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-m)*M,this._z=(d-c)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-g)/M,this._x=.25*M,this._y=(c+d)/M,this._z=(f+m)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-m)/M,this._x=(c+d)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-c)/M,this._x=(f+m)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,a){const s=this.angleTo(e);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const s=e._x,c=e._y,f=e._z,d=e._w,h=a._x,g=a._y,m=a._z,v=a._w;return this._x=s*v+d*h+c*m-f*g,this._y=c*v+d*g+f*h-s*m,this._z=f*v+d*m+s*g-c*h,this._w=d*v-s*h-c*g-f*m,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const s=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=c,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*c+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,h),p=Math.sin((1-a)*v)/m,x=Math.sin(a*v)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=c*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(e=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(bv.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(bv.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=e.elements,d=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*d,this}applyQuaternion(e){const a=this.x,s=this.y,c=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*c-h*s),v=2*(h*a-f*c),p=2*(f*s-d*a);return this.x=a+g*m+d*p-h*v,this.y=s+g*v+h*m-f*p,this.z=c+g*p+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Ce(this.x,e.x,a.x),this.y=Ce(this.y,e.y,a.y),this.z=Ce(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Ce(this.x,e,a),this.y=Ce(this.y,e,a),this.z=Ce(this.z,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const s=e.x,c=e.y,f=e.z,d=a.x,h=a.y,g=a.z;return this.x=c*g-f*h,this.y=f*d-s*g,this.z=s*h-c*d,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y,c=this.z-e.z;return a*a+s*s+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){const c=Math.sin(a)*e;return this.x=c*Math.sin(s),this.y=Math.cos(a)*e,this.z=c*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mh=new ut,bv=new El;class ge{constructor(e,a,s,c,f,d,h,g,m){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,d,h,g,m)}set(e,a,s,c,f,d,h,g,m){const v=this.elements;return v[0]=e,v[1]=c,v[2]=h,v[3]=a,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],v=s[4],p=s[7],x=s[2],M=s[5],T=s[8],A=c[0],S=c[3],y=c[6],U=c[1],L=c[4],w=c[7],H=c[2],P=c[5],B=c[8];return f[0]=d*A+h*U+g*H,f[3]=d*S+h*L+g*P,f[6]=d*y+h*w+g*B,f[1]=m*A+v*U+p*H,f[4]=m*S+v*L+p*P,f[7]=m*y+v*w+p*B,f[2]=x*A+M*U+T*H,f[5]=x*S+M*L+T*P,f[8]=x*y+M*w+T*B,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8];return a*d*v-a*h*m-s*f*v+s*h*g+c*f*m-c*d*g}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=v*d-h*m,x=h*g-v*f,M=m*f-d*g,T=a*p+s*x+c*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=p*A,e[1]=(c*m-v*s)*A,e[2]=(h*s-c*d)*A,e[3]=x*A,e[4]=(v*a-c*g)*A,e[5]=(c*f-h*a)*A,e[6]=M*A,e[7]=(s*g-m*a)*A,e[8]=(d*a-s*f)*A,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,c,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-c*m,c*g,-c*(-m*d+g*h)+h+a,0,0,1),this}scale(e,a){return this.premultiply(gh.makeScale(e,a)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,a){return this.premultiply(gh.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gh=new ge;function Vx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function _l(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function MT(){const o=_l("canvas");return o.style.display="block",o}const Av={};function vl(o){o in Av||(Av[o]=!0,console.warn(o))}function ET(o,e,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const Rv=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cv=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function TT(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(c.r=ya(c.r),c.g=ya(c.g),c.b=ya(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(c.r=eo(c.r),c.g=eo(c.g),c.b=eo(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===ar?bu:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return vl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return vl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[ro]:{primaries:e,whitePoint:s,transfer:bu,toXYZ:Rv,fromXYZ:Cv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:je,toXYZ:Rv,fromXYZ:Cv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Le=TT();function ya(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function eo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class bT{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Fs===void 0&&(Fs=_l("canvas")),Fs.width=e.width,Fs.height=e.height;const c=Fs.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),s=Fs}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=_l("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const c=s.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=ya(f[d]/255)*255;return s.putImageData(c,0,0),a}else if(e.data){const a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ya(a[s]/255)*255):a[s]=ya(a[s]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AT=0;class Zp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(_h(c[d].image)):f.push(_h(c[d]))}else f=_h(c);s.url=f}return a||(e.images[this.uuid]=s),s}}function _h(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let RT=0;const vh=new ut;class zn extends oo{constructor(e=zn.DEFAULT_IMAGE,a=zn.DEFAULT_MAPPING,s=qr,c=qr,f=Ui,d=jr,h=Ni,g=Sa,m=zn.DEFAULT_ANISOTROPY,v=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=Ml(),this.name="",this.source=new Zp(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}c&&s&&c.isVector2&&s.isVector2||c&&s&&c.isVector3&&s.isVector3||c&&s&&c.isMatrix3&&s.isMatrix3?c.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Lx;zn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,a=0,s=0,c=1){tn.prototype.isVector4=!0,this.x=e,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,s,c){return this.x=e,this.y=a,this.z=s,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*a+d[4]*s+d[8]*c+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*c+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*c+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,s,c,f;const g=e.elements,m=g[0],v=g[4],p=g[8],x=g[1],M=g[5],T=g[9],A=g[2],S=g[6],y=g[10];if(Math.abs(v-x)<.01&&Math.abs(p-A)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+A)<.1&&Math.abs(T+S)<.1&&Math.abs(m+M+y-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(m+1)/2,w=(M+1)/2,H=(y+1)/2,P=(v+x)/4,B=(p+A)/4,q=(T+S)/4;return L>w&&L>H?L<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(L),c=P/s,f=B/s):w>H?w<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(w),s=P/c,f=q/c):H<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(H),s=B/f,c=q/f),this.set(s,c,f,a),this}let U=Math.sqrt((S-T)*(S-T)+(p-A)*(p-A)+(x-v)*(x-v));return Math.abs(U)<.001&&(U=1),this.x=(S-T)/U,this.y=(p-A)/U,this.z=(x-v)/U,this.w=Math.acos((m+M+y-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Ce(this.x,e.x,a.x),this.y=Ce(this.y,e.y,a.y),this.z=Ce(this.z,e.z,a.z),this.w=Ce(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Ce(this.x,e,a),this.y=Ce(this.y,e,a),this.z=Ce(this.z,e,a),this.w=Ce(this.w,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this.w=e.w+(a.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CT extends oo{constructor(e=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=s.depth,this.scissor=new tn(0,0,e,a),this.scissorTest=!1,this.viewport=new tn(0,0,e,a);const c={width:e,height:a,depth:s.depth},f=new zn(c);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const a={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,s=1){if(this.width!==e||this.height!==a||this.depth!==s){this.width=e,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=a,this.textures[c].image.depth=s,this.textures[c].isArrayTexture=this.textures[c].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,s=e.textures.length;a<s;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},e.textures[a].image);this.textures[a].source=new Zp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kr extends CT{constructor(e=1,a=1,s={}){super(e,a,s),this.isWebGLRenderTarget=!0}}class kx extends zn{constructor(e=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=si,this.minFilter=si,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wT extends zn{constructor(e=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=si,this.minFilter=si,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tl{constructor(e=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(Ai.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(Ai.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const s=Ai.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Qc.copy(s.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(al),Jc.subVectors(this.max,al),Hs.subVectors(e.a,al),Gs.subVectors(e.b,al),Vs.subVectors(e.c,al),Qa.subVectors(Gs,Hs),Ja.subVectors(Vs,Gs),Or.subVectors(Hs,Vs);let a=[0,-Qa.z,Qa.y,0,-Ja.z,Ja.y,0,-Or.z,Or.y,Qa.z,0,-Qa.x,Ja.z,0,-Ja.x,Or.z,0,-Or.x,-Qa.y,Qa.x,0,-Ja.y,Ja.x,0,-Or.y,Or.x,0];return!xh(a,Hs,Gs,Vs,Jc)||(a=[1,0,0,0,1,0,0,0,1],!xh(a,Hs,Gs,Vs,Jc))?!1:($c.crossVectors(Qa,Ja),a=[$c.x,$c.y,$c.z],xh(a,Hs,Gs,Vs,Jc))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ha=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Ai=new ut,Qc=new Tl,Hs=new ut,Gs=new ut,Vs=new ut,Qa=new ut,Ja=new ut,Or=new ut,al=new ut,Jc=new ut,$c=new ut,zr=new ut;function xh(o,e,a,s,c){for(let f=0,d=o.length-3;f<=d;f+=3){zr.fromArray(o,f);const h=c.x*Math.abs(zr.x)+c.y*Math.abs(zr.y)+c.z*Math.abs(zr.z),g=e.dot(zr),m=a.dot(zr),v=s.dot(zr);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>h)return!1}return!0}const DT=new Tl,rl=new ut,yh=new ut;class Kp{constructor(e=new ut,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const s=this.center;a!==void 0?s.copy(a):DT.setFromPoints(e).getCenter(s);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);const a=rl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(rl,c/s),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(yh)),this.expandByPoint(rl.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pa=new ut,Sh=new ut,tu=new ut,$a=new ut,Mh=new ut,eu=new ut,Eh=new ut;class UT{constructor(e=new ut,a=new ut(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pa)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=pa.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(pa.copy(this.origin).addScaledVector(this.direction,a),pa.distanceToSquared(e))}distanceSqToSegment(e,a,s,c){Sh.copy(e).add(a).multiplyScalar(.5),tu.copy(a).sub(e).normalize(),$a.copy(this.origin).sub(Sh);const f=e.distanceTo(a)*.5,d=-this.direction.dot(tu),h=$a.dot(this.direction),g=-$a.dot(tu),m=$a.lengthSq(),v=Math.abs(1-d*d);let p,x,M,T;if(v>0)if(p=d*g-h,x=d*h-g,T=f*v,p>=0)if(x>=-T)if(x<=T){const A=1/v;p*=A,x*=A,M=p*(p+d*x+2*h)+x*(d*p+x+2*g)+m}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*g)+m;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*g)+m;else x<=-T?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+x*(x+2*g)+m):x<=T?(p=0,x=Math.min(Math.max(-f,-g),f),M=x*(x+2*g)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+x*(x+2*g)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(Sh).addScaledVector(tu,x),M}intersectSphere(e,a){pa.subVectors(e.center,this.origin);const s=pa.dot(this.direction),c=pa.dot(pa)-s*s,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/a;return s>=0?s:null}intersectPlane(e,a){const s=this.distanceToPlane(e);return s===null?null:this.at(s,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let s,c,f,d,h,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,c=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,c=(e.min.x-x.x)*m),v>=0?(f=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),s>d||f>c||((f>s||isNaN(s))&&(s=f),(d<c||isNaN(c))&&(c=d),p>=0?(h=(e.min.z-x.z)*p,g=(e.max.z-x.z)*p):(h=(e.max.z-x.z)*p,g=(e.min.z-x.z)*p),s>g||h>c)||((h>s||s!==s)&&(s=h),(g<c||c!==c)&&(c=g),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(e){return this.intersectBox(e,pa)!==null}intersectTriangle(e,a,s,c,f){Mh.subVectors(a,e),eu.subVectors(s,e),Eh.crossVectors(Mh,eu);let d=this.direction.dot(Eh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;$a.subVectors(this.origin,e);const g=h*this.direction.dot(eu.crossVectors($a,eu));if(g<0)return null;const m=h*this.direction.dot(Mh.cross($a));if(m<0||g+m>d)return null;const v=-h*$a.dot(Eh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n{constructor(e,a,s,c,f,d,h,g,m,v,p,x,M,T,A,S){_n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,d,h,g,m,v,p,x,M,T,A,S)}set(e,a,s,c,f,d,h,g,m,v,p,x,M,T,A,S){const y=this.elements;return y[0]=e,y[4]=a,y[8]=s,y[12]=c,y[1]=f,y[5]=d,y[9]=h,y[13]=g,y[2]=m,y[6]=v,y[10]=p,y[14]=x,y[3]=M,y[7]=T,y[11]=A,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){const a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,s=e.elements,c=1/ks.setFromMatrixColumn(e,0).length(),f=1/ks.setFromMatrixColumn(e,1).length(),d=1/ks.setFromMatrixColumn(e,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,s=e.x,c=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(c),m=Math.sin(c),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const x=d*v,M=d*p,T=h*v,A=h*p;a[0]=g*v,a[4]=-g*p,a[8]=m,a[1]=M+T*m,a[5]=x-A*m,a[9]=-h*g,a[2]=A-x*m,a[6]=T+M*m,a[10]=d*g}else if(e.order==="YXZ"){const x=g*v,M=g*p,T=m*v,A=m*p;a[0]=x+A*h,a[4]=T*h-M,a[8]=d*m,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-T,a[6]=A+x*h,a[10]=d*g}else if(e.order==="ZXY"){const x=g*v,M=g*p,T=m*v,A=m*p;a[0]=x-A*h,a[4]=-d*p,a[8]=T+M*h,a[1]=M+T*h,a[5]=d*v,a[9]=A-x*h,a[2]=-d*m,a[6]=h,a[10]=d*g}else if(e.order==="ZYX"){const x=d*v,M=d*p,T=h*v,A=h*p;a[0]=g*v,a[4]=T*m-M,a[8]=x*m+A,a[1]=g*p,a[5]=A*m+x,a[9]=M*m-T,a[2]=-m,a[6]=h*g,a[10]=d*g}else if(e.order==="YZX"){const x=d*g,M=d*m,T=h*g,A=h*m;a[0]=g*v,a[4]=A-x*p,a[8]=T*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-m*v,a[6]=M*p+T,a[10]=x-A*p}else if(e.order==="XZY"){const x=d*g,M=d*m,T=h*g,A=h*m;a[0]=g*v,a[4]=-p,a[8]=m*v,a[1]=x*p+A,a[5]=d*v,a[9]=M*p-T,a[2]=T*p-M,a[6]=h*v,a[10]=A*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(NT,e,LT)}lookAt(e,a,s){const c=this.elements;return ai.subVectors(e,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),tr.crossVectors(s,ai),tr.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),tr.crossVectors(s,ai)),tr.normalize(),nu.crossVectors(ai,tr),c[0]=tr.x,c[4]=nu.x,c[8]=ai.x,c[1]=tr.y,c[5]=nu.y,c[9]=ai.y,c[2]=tr.z,c[6]=nu.z,c[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],v=s[1],p=s[5],x=s[9],M=s[13],T=s[2],A=s[6],S=s[10],y=s[14],U=s[3],L=s[7],w=s[11],H=s[15],P=c[0],B=c[4],q=c[8],D=c[12],C=c[1],V=c[5],nt=c[9],lt=c[13],_t=c[2],ft=c[6],G=c[10],rt=c[14],j=c[3],tt=c[7],dt=c[11],it=c[15];return f[0]=d*P+h*C+g*_t+m*j,f[4]=d*B+h*V+g*ft+m*tt,f[8]=d*q+h*nt+g*G+m*dt,f[12]=d*D+h*lt+g*rt+m*it,f[1]=v*P+p*C+x*_t+M*j,f[5]=v*B+p*V+x*ft+M*tt,f[9]=v*q+p*nt+x*G+M*dt,f[13]=v*D+p*lt+x*rt+M*it,f[2]=T*P+A*C+S*_t+y*j,f[6]=T*B+A*V+S*ft+y*tt,f[10]=T*q+A*nt+S*G+y*dt,f[14]=T*D+A*lt+S*rt+y*it,f[3]=U*P+L*C+w*_t+H*j,f[7]=U*B+L*V+w*ft+H*tt,f[11]=U*q+L*nt+w*G+H*dt,f[15]=U*D+L*lt+w*rt+H*it,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[4],c=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],v=e[2],p=e[6],x=e[10],M=e[14],T=e[3],A=e[7],S=e[11],y=e[15];return T*(+f*g*p-c*m*p-f*h*x+s*m*x+c*h*M-s*g*M)+A*(+a*g*M-a*m*x+f*d*x-c*d*M+c*m*v-f*g*v)+S*(+a*m*p-a*h*M-f*d*p+s*d*M+f*h*v-s*m*v)+y*(-c*h*v-a*g*p+a*h*x+c*d*p-s*d*x+s*g*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=a,c[14]=s),this}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=e[9],x=e[10],M=e[11],T=e[12],A=e[13],S=e[14],y=e[15],U=p*S*m-A*x*m+A*g*M-h*S*M-p*g*y+h*x*y,L=T*x*m-v*S*m-T*g*M+d*S*M+v*g*y-d*x*y,w=v*A*m-T*p*m+T*h*M-d*A*M-v*h*y+d*p*y,H=T*p*g-v*A*g-T*h*x+d*A*x+v*h*S-d*p*S,P=a*U+s*L+c*w+f*H;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/P;return e[0]=U*B,e[1]=(A*x*f-p*S*f-A*c*M+s*S*M+p*c*y-s*x*y)*B,e[2]=(h*S*f-A*g*f+A*c*m-s*S*m-h*c*y+s*g*y)*B,e[3]=(p*g*f-h*x*f-p*c*m+s*x*m+h*c*M-s*g*M)*B,e[4]=L*B,e[5]=(v*S*f-T*x*f+T*c*M-a*S*M-v*c*y+a*x*y)*B,e[6]=(T*g*f-d*S*f-T*c*m+a*S*m+d*c*y-a*g*y)*B,e[7]=(d*x*f-v*g*f+v*c*m-a*x*m-d*c*M+a*g*M)*B,e[8]=w*B,e[9]=(T*p*f-v*A*f-T*s*M+a*A*M+v*s*y-a*p*y)*B,e[10]=(d*A*f-T*h*f+T*s*m-a*A*m-d*s*y+a*h*y)*B,e[11]=(v*h*f-d*p*f-v*s*m+a*p*m+d*s*M-a*h*M)*B,e[12]=H*B,e[13]=(v*A*c-T*p*c+T*s*x-a*A*x-v*s*S+a*p*S)*B,e[14]=(T*h*c-d*A*c-T*s*g+a*A*g+d*s*S-a*h*S)*B,e[15]=(d*p*c-v*h*c+v*s*g-a*p*g-d*s*x+a*h*x)*B,this}scale(e){const a=this.elements,s=e.x,c=e.y,f=e.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-c*g,m*g+c*h,0,m*h+c*g,v*h+s,v*g-c*d,0,m*g-c*h,v*g+c*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,c,f,d){return this.set(1,s,f,0,e,1,d,0,a,c,1,0,0,0,0,1),this}compose(e,a,s){const c=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,m=f+f,v=d+d,p=h+h,x=f*m,M=f*v,T=f*p,A=d*v,S=d*p,y=h*p,U=g*m,L=g*v,w=g*p,H=s.x,P=s.y,B=s.z;return c[0]=(1-(A+y))*H,c[1]=(M+w)*H,c[2]=(T-L)*H,c[3]=0,c[4]=(M-w)*P,c[5]=(1-(x+y))*P,c[6]=(S+U)*P,c[7]=0,c[8]=(T+L)*B,c[9]=(S-U)*B,c[10]=(1-(x+A))*B,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,a,s){const c=this.elements;let f=ks.set(c[0],c[1],c[2]).length();const d=ks.set(c[4],c[5],c[6]).length(),h=ks.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ri.copy(this);const m=1/f,v=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=v,Ri.elements[5]*=v,Ri.elements[6]*=v,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,a.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,a,s,c,f,d,h=Wi,g=!1){const m=this.elements,v=2*f/(a-e),p=2*f/(s-c),x=(a+e)/(a-e),M=(s+c)/(s-c);let T,A;if(g)T=f/(d-f),A=d*f/(d-f);else if(h===Wi)T=-(d+f)/(d-f),A=-2*d*f/(d-f);else if(h===Au)T=-d/(d-f),A=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,a,s,c,f,d,h=Wi,g=!1){const m=this.elements,v=2/(a-e),p=2/(s-c),x=-(a+e)/(a-e),M=-(s+c)/(s-c);let T,A;if(g)T=1/(d-f),A=d/(d-f);else if(h===Wi)T=-2/(d-f),A=-(d+f)/(d-f);else if(h===Au)T=-1/(d-f),A=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}}const ks=new ut,Ri=new _n,NT=new ut(0,0,0),LT=new ut(1,1,1),tr=new ut,nu=new ut,ai=new ut,wv=new _n,Dv=new El;class Ma{constructor(e=0,a=0,s=0,c=Ma.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,c=this._order){return this._x=e,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],g=c[1],m=c[5],v=c[9],p=c[2],x=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return wv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wv,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Dv.setFromEuler(this),this.setFromQuaternion(Dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ma.DEFAULT_ORDER="XYZ";class Xx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OT=0;const Uv=new ut,Xs=new El,ma=new _n,iu=new ut,sl=new ut,zT=new ut,PT=new El,Nv=new ut(1,0,0),Lv=new ut(0,1,0),Ov=new ut(0,0,1),zv={type:"added"},IT={type:"removed"},qs={type:"childadded",child:null},Th={type:"childremoved",child:null};class oi extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new ut,a=new Ma,s=new El,c=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new _n},normalMatrix:{value:new ge}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Xs.setFromAxisAngle(e,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,a){return Xs.setFromAxisAngle(e,a),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Nv,e)}rotateY(e){return this.rotateOnAxis(Lv,e)}rotateZ(e){return this.rotateOnAxis(Ov,e)}translateOnAxis(e,a){return Uv.copy(e).applyQuaternion(this.quaternion),this.position.add(Uv.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Nv,e)}translateY(e){return this.translateOnAxis(Lv,e)}translateZ(e){return this.translateOnAxis(Ov,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?iu.copy(e):iu.set(e,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(sl,iu,this.up):ma.lookAt(iu,sl,this.up),this.quaternion.setFromRotationMatrix(ma),c&&(ma.extractRotation(c.matrixWorld),Xs.setFromRotationMatrix(ma),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zv),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(IT),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zv),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const d=this.children[s].getObjectByProperty(e,a);if(d!==void 0)return d}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,zT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,PT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];c.animations.push(f(e.animations,g))}}if(a){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),v=d(e.images),p=d(e.shapes),x=d(e.skeletons),M=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=c,s;function d(h){const g=[];for(const m in h){const v=h[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){const c=e.children[s];this.add(c.clone())}return this}}oi.DEFAULT_UP=new ut(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new ut,ga=new ut,bh=new ut,_a=new ut,js=new ut,Ys=new ut,Pv=new ut,Ah=new ut,Rh=new ut,Ch=new ut,wh=new tn,Dh=new tn,Uh=new tn;class Di{constructor(e=new ut,a=new ut,s=new ut){this.a=e,this.b=a,this.c=s}static getNormal(e,a,s,c){c.subVectors(s,a),Ci.subVectors(e,a),c.cross(Ci);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,a,s,c,f){Ci.subVectors(c,a),ga.subVectors(s,a),bh.subVectors(e,a);const d=Ci.dot(Ci),h=Ci.dot(ga),g=Ci.dot(bh),m=ga.dot(ga),v=ga.dot(bh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(m*g-h*v)*x,T=(d*v-h*g)*x;return f.set(1-M-T,T,M)}static containsPoint(e,a,s,c){return this.getBarycoord(e,a,s,c,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,a,s,c,f,d,h,g){return this.getBarycoord(e,a,s,c,_a)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,_a.x),g.addScaledVector(d,_a.y),g.addScaledVector(h,_a.z),g)}static getInterpolatedAttribute(e,a,s,c,f,d){return wh.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),wh.fromBufferAttribute(e,a),Dh.fromBufferAttribute(e,s),Uh.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(wh,f.x),d.addScaledVector(Dh,f.y),d.addScaledVector(Uh,f.z),d}static isFrontFacing(e,a,s,c){return Ci.subVectors(s,a),ga.subVectors(e,a),Ci.cross(ga).dot(c)<0}set(e,a,s){return this.a.copy(e),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(e,a,s,c){return this.a.copy(e[a]),this.b.copy(e[s]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,a,s,c){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ga.subVectors(this.a,this.b),Ci.cross(ga).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Di.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,s,c,f){return Di.getInterpolation(e,this.a,this.b,this.c,a,s,c,f)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const s=this.a,c=this.b,f=this.c;let d,h;js.subVectors(c,s),Ys.subVectors(f,s),Ah.subVectors(e,s);const g=js.dot(Ah),m=Ys.dot(Ah);if(g<=0&&m<=0)return a.copy(s);Rh.subVectors(e,c);const v=js.dot(Rh),p=Ys.dot(Rh);if(v>=0&&p<=v)return a.copy(c);const x=g*p-v*m;if(x<=0&&g>=0&&v<=0)return d=g/(g-v),a.copy(s).addScaledVector(js,d);Ch.subVectors(e,f);const M=js.dot(Ch),T=Ys.dot(Ch);if(T>=0&&M<=T)return a.copy(f);const A=M*m-g*T;if(A<=0&&m>=0&&T<=0)return h=m/(m-T),a.copy(s).addScaledVector(Ys,h);const S=v*T-M*p;if(S<=0&&p-v>=0&&M-T>=0)return Pv.subVectors(f,c),h=(p-v)/(p-v+(M-T)),a.copy(c).addScaledVector(Pv,h);const y=1/(S+A+x);return d=A*y,h=x*y,a.copy(s).addScaledVector(js,d).addScaledVector(Ys,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},au={h:0,s:0,l:0};function Nh(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class Ye{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,a),this}setRGB(e,a,s,c=Le.workingColorSpace){return this.r=e,this.g=a,this.b=s,Le.colorSpaceToWorking(this,c),this}setHSL(e,a,s,c=Le.workingColorSpace){if(e=ST(e,1),a=Ce(a,0,1),s=Ce(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Nh(d,f,e+1/3),this.g=Nh(d,f,e),this.b=Nh(d,f,e-1/3)}return Le.colorSpaceToWorking(this,c),this}setStyle(e,a=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=xi){const s=qx[e.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Le.workingToColorSpace(On.copy(this),e),Math.round(Ce(On.r*255,0,255))*65536+Math.round(Ce(On.g*255,0,255))*256+Math.round(Ce(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Le.workingColorSpace){Le.workingToColorSpace(On.copy(this),a);const s=On.r,c=On.g,f=On.b,d=Math.max(s,c,f),h=Math.min(s,c,f);let g,m;const v=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:g=(c-f)/p+(c<f?6:0);break;case c:g=(f-s)/p+2;break;case f:g=(s-c)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,a=Le.workingColorSpace){return Le.workingToColorSpace(On.copy(this),a),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Le.workingToColorSpace(On.copy(this),e);const a=On.r,s=On.g,c=On.b;return e!==xi?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(e,a,s){return this.getHSL(er),this.setHSL(er.h+e,er.s+a,er.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL(er),e.getHSL(au);const s=ph(er.h,au.h,a),c=ph(er.s,au.s,a),f=ph(er.l,au.l,a);return this.setHSL(s,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,s=this.g,c=this.b,f=e.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ye;Ye.NAMES=qx;let BT=0;class wu extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=to,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Zh&&(s.blendSrc=this.blendSrc),this.blendDst!==Kh&&(s.blendDst=this.blendDst),this.blendEquation!==kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=c(e.textures),d=c(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jx extends wu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ma,this.combine=Nx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ut,ru=new He;let FT=0;class Zi{constructor(e,a,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FT++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=Ev,this.updateRanges=[],this.gpuType=xa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=a.array[s+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)ru.fromBufferAttribute(this,a),ru.applyMatrix3(e),this.setXY(a,ru.x,ru.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=il(s,this.array)),s}setComponent(e,a,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=il(a,this.array)),a}setX(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=il(a,this.array)),a}setY(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=il(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=il(a,this.array)),a}setW(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,c){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),c=Yn(c,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this}setXYZW(e,a,s,c,f){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),c=Yn(c,this.array),f=Yn(f,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ev&&(e.usage=this.usage),e}}class Yx extends Zi{constructor(e,a,s){super(new Uint16Array(e),a,s)}}class Wx extends Zi{constructor(e,a,s){super(new Uint32Array(e),a,s)}}class Wr extends Zi{constructor(e,a,s){super(new Float32Array(e),a,s)}}let HT=0;const vi=new _n,Lh=new oi,Ws=new ut,ri=new Tl,ol=new Tl,En=new ut;class Qr extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vx(e)?Wx:Yx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ge().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,a,s){return vi.makeTranslation(e,a,s),this.applyMatrix4(vi),this}scale(e,a,s){return vi.makeScale(e,a,s),this.applyMatrix4(vi),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Wr(s,3))}else{const s=Math.min(e.length,a.count);for(let c=0;c<s;c++){const f=e[c];a.setXYZ(c,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kp);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ol.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,ol.min),ri.expandByPoint(En),En.addVectors(ri.max,ol.max),ri.expandByPoint(En)):(ri.expandByPoint(ol.min),ri.expandByPoint(ol.max))}ri.getCenter(s);let c=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),c=Math.max(c,s.distanceToSquared(En));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)En.fromBufferAttribute(h,m),g&&(Ws.fromBufferAttribute(e,m),En.add(Ws)),c=Math.max(c,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let q=0;q<s.count;q++)h[q]=new ut,g[q]=new ut;const m=new ut,v=new ut,p=new ut,x=new He,M=new He,T=new He,A=new ut,S=new ut;function y(q,D,C){m.fromBufferAttribute(s,q),v.fromBufferAttribute(s,D),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,q),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,C),v.sub(m),p.sub(m),M.sub(x),T.sub(x);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(V),S.copy(p).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(V),h[q].add(A),h[D].add(A),h[C].add(A),g[q].add(S),g[D].add(S),g[C].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let q=0,D=U.length;q<D;++q){const C=U[q],V=C.start,nt=C.count;for(let lt=V,_t=V+nt;lt<_t;lt+=3)y(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const L=new ut,w=new ut,H=new ut,P=new ut;function B(q){H.fromBufferAttribute(c,q),P.copy(H);const D=h[q];L.copy(D),L.sub(H.multiplyScalar(H.dot(D))).normalize(),w.crossVectors(P,D);const V=w.dot(g[q])<0?-1:1;d.setXYZW(q,L.x,L.y,L.z,V)}for(let q=0,D=U.length;q<D;++q){const C=U[q],V=C.start,nt=C.count;for(let lt=V,_t=V+nt;lt<_t;lt+=3)B(e.getX(lt+0)),B(e.getX(lt+1)),B(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Zi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const c=new ut,f=new ut,d=new ut,h=new ut,g=new ut,m=new ut,v=new ut,p=new ut;if(e)for(let x=0,M=e.count;x<M;x+=3){const T=e.getX(x+0),A=e.getX(x+1),S=e.getX(x+2);c.fromBufferAttribute(a,T),f.fromBufferAttribute(a,A),d.fromBufferAttribute(a,S),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),h.fromBufferAttribute(s,T),g.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),h.add(v),g.add(v),m.add(v),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(A,g.x,g.y,g.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let x=0,M=a.count;x<M;x+=3)c.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)En.fromBufferAttribute(e,a),En.normalize(),e.setXYZ(a,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,v=h.itemSize,p=h.normalized,x=new m.constructor(g.length*v);let M=0,T=0;for(let A=0,S=g.length;A<S;A++){h.isInterleavedBufferAttribute?M=g[A]*h.data.stride+h.offset:M=g[A]*v;for(let y=0;y<v;y++)x[T++]=m[M++]}return new Zi(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Qr,s=this.index.array,c=this.attributes;for(const h in c){const g=c[h],m=e(g,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const x=m[v],M=e(x,s);g.push(M)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const c={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,x=m.length;p<x;p++){const M=m[p];v.push(M.toJSON(e.data))}v.length>0&&(c[g]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const c=e.attributes;for(const m in c){const v=c[m];this.setAttribute(m,v.clone(a))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iv=new _n,Pr=new UT,su=new Kp,Bv=new ut,ou=new ut,lu=new ut,cu=new ut,Oh=new ut,uu=new ut,Fv=new ut,fu=new ut;class Li extends oi{constructor(e=new Qr,a=new jx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){uu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=h[g],p=f[g];v!==0&&(Oh.fromBufferAttribute(p,e),d?uu.addScaledVector(Oh,v):uu.addScaledVector(Oh.sub(a),v))}a.add(uu)}return a}raycast(e,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),su.copy(s.boundingSphere),su.applyMatrix4(f),Pr.copy(e.ray).recast(e.near),!(su.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(su,Bv)===null||Pr.origin.distanceToSquared(Bv)>(e.far-e.near)**2))&&(Iv.copy(f).invert(),Pr.copy(e.ray).applyMatrix4(Iv),!(s.boundingBox!==null&&Pr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,a,Pr)))}_computeIntersections(e,a,s){let c;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,A=x.length;T<A;T++){const S=x[T],y=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=U,H=L;w<H;w+=3){const P=h.getX(w),B=h.getX(w+1),q=h.getX(w+2);c=du(this,y,e,s,m,v,p,P,B,q),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const T=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=T,y=A;S<y;S+=3){const U=h.getX(S),L=h.getX(S+1),w=h.getX(S+2);c=du(this,d,e,s,m,v,p,U,L,w),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}else if(g!==void 0)if(Array.isArray(d))for(let T=0,A=x.length;T<A;T++){const S=x[T],y=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(g.count,Math.min(S.start+S.count,M.start+M.count));for(let w=U,H=L;w<H;w+=3){const P=w,B=w+1,q=w+2;c=du(this,y,e,s,m,v,p,P,B,q),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const T=Math.max(0,M.start),A=Math.min(g.count,M.start+M.count);for(let S=T,y=A;S<y;S+=3){const U=S,L=S+1,w=S+2;c=du(this,d,e,s,m,v,p,U,L,w),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}}}function GT(o,e,a,s,c,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,c,!0,h):g=s.intersectTriangle(c,f,d,e.side===cr,h),g===null)return null;fu.copy(h),fu.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(fu);return m<a.near||m>a.far?null:{distance:m,point:fu.clone(),object:o}}function du(o,e,a,s,c,f,d,h,g,m){o.getVertexPosition(h,ou),o.getVertexPosition(g,lu),o.getVertexPosition(m,cu);const v=GT(o,e,a,s,ou,lu,cu,Fv);if(v){const p=new ut;Di.getBarycoord(Fv,ou,lu,cu,p),c&&(v.uv=Di.getInterpolatedAttribute(c,h,g,m,p,new He)),f&&(v.uv1=Di.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(v.normal=Di.getInterpolatedAttribute(d,h,g,m,p,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:g,c:m,normal:new ut,materialIndex:0};Di.getNormal(ou,lu,cu,x.normal),v.face=x,v.barycoord=p}return v}class bl extends Qr{constructor(e=1,a=1,s=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],v=[],p=[];let x=0,M=0;T("z","y","x",-1,-1,s,a,e,d,f,0),T("z","y","x",1,-1,s,a,-e,d,f,1),T("x","z","y",1,1,e,s,a,c,d,2),T("x","z","y",1,-1,e,s,-a,c,d,3),T("x","y","z",1,-1,e,a,s,c,f,4),T("x","y","z",-1,-1,e,a,-s,c,f,5),this.setIndex(g),this.setAttribute("position",new Wr(m,3)),this.setAttribute("normal",new Wr(v,3)),this.setAttribute("uv",new Wr(p,2));function T(A,S,y,U,L,w,H,P,B,q,D){const C=w/B,V=H/q,nt=w/2,lt=H/2,_t=P/2,ft=B+1,G=q+1;let rt=0,j=0;const tt=new ut;for(let dt=0;dt<G;dt++){const it=dt*V-lt;for(let Pt=0;Pt<ft;Pt++){const It=Pt*C-nt;tt[A]=It*U,tt[S]=it*L,tt[y]=_t,m.push(tt.x,tt.y,tt.z),tt[A]=0,tt[S]=0,tt[y]=P>0?1:-1,v.push(tt.x,tt.y,tt.z),p.push(Pt/B),p.push(1-dt/q),rt+=1}}for(let dt=0;dt<q;dt++)for(let it=0;it<B;it++){const Pt=x+it+ft*dt,It=x+it+ft*(dt+1),O=x+(it+1)+ft*(dt+1),ct=x+(it+1)+ft*dt;g.push(Pt,It,ct),g.push(It,O,ct),j+=6}h.addGroup(M,j,D),M+=j,x+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function so(o){const e={};for(const a in o){e[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=c.clone():Array.isArray(c)?e[a][s]=c.slice():e[a][s]=c}}return e}function Gn(o){const e={};for(let a=0;a<o.length;a++){const s=so(o[a]);for(const c in s)e[c]=s[c]}return e}function VT(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function Zx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const kT={clone:so,merge:Gn};var XT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends wu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XT,this.fragmentShader=qT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=VT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?a.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?a.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[c]={type:"m4",value:d.toArray()}:a.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Du extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new ut,Hv=new He,Gv=new He;class wi extends Du{constructor(e=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=zp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zp*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,s){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,a){return this.getViewBounds(e,Hv,Gv),a.subVectors(Gv,Hv)}setViewOffset(e,a,s,c,f,d){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(hh*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*c/g,a-=d.offsetY*s/m,c*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Zs=-90,Ks=1;class jT extends oi{constructor(e,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new wi(Zs,Ks,e,a);c.layers=this.layers,this.add(c);const f=new wi(Zs,Ks,e,a);f.layers=this.layers,this.add(f);const d=new wi(Zs,Ks,e,a);d.layers=this.layers,this.add(d);const h=new wi(Zs,Ks,e,a);h.layers=this.layers,this.add(h);const g=new wi(Zs,Ks,e,a);g.layers=this.layers,this.add(g);const m=new wi(Zs,Ks,e,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[s,c,f,d,h,g]=a;for(const m of a)this.remove(m);if(e===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Au)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of a)this.add(m),m.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,v]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,c),e.render(a,f),e.setRenderTarget(s,1,c),e.render(a,d),e.setRenderTarget(s,2,c),e.render(a,h),e.setRenderTarget(s,3,c),e.render(a,g),e.setRenderTarget(s,4,c),e.render(a,m),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,c),e.render(a,v),e.setRenderTarget(p,x,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Kx extends zn{constructor(e=[],a=io,s,c,f,d,h,g,m,v){super(e,a,s,c,f,d,h,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class YT extends Kr{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},c=[s,s,s,s,s,s];this.texture=new Kx(c),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new bl(5,5,5),f=new Ki({name:"CubemapFromEquirect",uniforms:so(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:or});f.uniforms.tEquirect.value=a;const d=new Li(c,f),h=a.minFilter;return a.minFilter===jr&&(a.minFilter=Ui),new jT(1,10,this).update(e,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,a=!0,s=!0,c=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(a,s,c);e.setRenderTarget(f)}}class hu extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WT={type:"move"};class zh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const s of e.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,s){let c=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const A of e.hand.values()){const S=a.getJointPose(A,s),y=this._getHandJoint(m,A);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,T=.005;m.inputState.pinching&&x>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(c=a.getPose(e.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(WT)))}return h!==null&&(h.visible=c!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const s=new hu;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[a.jointName]=s,e.add(s)}return e.joints[a.jointName]}}class Qx extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ma,this.environmentIntensity=1,this.environmentRotation=new Ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class ZT extends zn{constructor(e=null,a=1,s=1,c,f,d,h,g,m=si,v=si,p,x){super(null,d,h,g,m,v,c,f,p,x),this.isDataTexture=!0,this.image={data:e,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ph=new ut,KT=new ut,QT=new ge;class Hr{constructor(e=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,s,c){return this.normal.set(e,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,s){const c=Ph.subVectors(s,a).cross(KT.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const s=e.delta(Ph),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return a<0&&s>0||s<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const s=a||QT.getNormalMatrix(e),c=this.coplanarPoint(Ph).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ir=new Kp,JT=new He(.5,.5),pu=new ut;class Jx{constructor(e=new Hr,a=new Hr,s=new Hr,c=new Hr,f=new Hr,d=new Hr){this.planes=[e,a,s,c,f,d]}set(e,a,s,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(a),h[2].copy(s),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,a=Wi,s=!1){const c=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],v=f[4],p=f[5],x=f[6],M=f[7],T=f[8],A=f[9],S=f[10],y=f[11],U=f[12],L=f[13],w=f[14],H=f[15];if(c[0].setComponents(m-d,M-v,y-T,H-U).normalize(),c[1].setComponents(m+d,M+v,y+T,H+U).normalize(),c[2].setComponents(m+h,M+p,y+A,H+L).normalize(),c[3].setComponents(m-h,M-p,y-A,H-L).normalize(),s)c[4].setComponents(g,x,S,w).normalize(),c[5].setComponents(m-g,M-x,y-S,H-w).normalize();else if(c[4].setComponents(m-g,M-x,y-S,H-w).normalize(),a===Wi)c[5].setComponents(m+g,M+x,y+S,H+w).normalize();else if(a===Au)c[5].setComponents(g,x,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){Ir.center.set(0,0,0);const a=JT.distanceTo(e.center);return Ir.radius=.7071067811865476+a,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){const a=this.planes,s=e.center,c=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(e){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(pu.x=c.normal.x>0?e.max.x:e.min.x,pu.y=c.normal.y>0?e.max.y:e.min.y,pu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $x extends zn{constructor(e,a,s=Zr,c,f,d,h=si,g=si,m,v=ml,p=1){if(v!==ml&&v!==gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:a,depth:p};super(x,c,f,d,h,g,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class ty extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lo extends Qr{constructor(e=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:s,heightSegments:c};const f=e/2,d=a/2,h=Math.floor(s),g=Math.floor(c),m=h+1,v=g+1,p=e/h,x=a/g,M=[],T=[],A=[],S=[];for(let y=0;y<v;y++){const U=y*x-d;for(let L=0;L<m;L++){const w=L*p-f;T.push(w,-U,0),A.push(0,0,1),S.push(L/h),S.push(1-y/g)}}for(let y=0;y<g;y++)for(let U=0;U<h;U++){const L=U+m*y,w=U+m*(y+1),H=U+1+m*(y+1),P=U+1+m*y;M.push(L,w,P),M.push(w,H,P)}this.setIndex(M),this.setAttribute("position",new Wr(T,3)),this.setAttribute("normal",new Wr(A,3)),this.setAttribute("uv",new Wr(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.widthSegments,e.heightSegments)}}class $T extends wu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tb extends wu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ih={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class eb{constructor(e,a,s){const c=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=s,this.abortController=new AbortController,this.itemStart=function(v){h++,f===!1&&c.onStart!==void 0&&c.onStart(v,d,h),f=!0},this.itemEnd=function(v){d++,c.onProgress!==void 0&&c.onProgress(v,d,h),d===h&&(f=!1,c.onLoad!==void 0&&c.onLoad())},this.itemError=function(v){c.onError!==void 0&&c.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,p){return m.push(v,p),this},this.removeHandler=function(v){const p=m.indexOf(v);return p!==-1&&m.splice(p,2),this},this.getHandler=function(v){for(let p=0,x=m.length;p<x;p+=2){const M=m[p],T=m[p+1];if(M.global&&(M.lastIndex=0),M.test(v))return T}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const nb=new eb;class Qp{constructor(e){this.manager=e!==void 0?e:nb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){const s=this;return new Promise(function(c,f){s.load(e,c,a,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Qp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qs=new WeakMap;class ib extends Qp{constructor(e){super(e)}load(e,a,s,c){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Ih.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){a&&a(d),f.manager.itemEnd(e)},0);else{let p=Qs.get(d);p===void 0&&(p=[],Qs.set(d,p)),p.push({onLoad:a,onError:c})}return d}const h=_l("img");function g(){v(),a&&a(this);const p=Qs.get(this)||[];for(let x=0;x<p.length;x++){const M=p[x];M.onLoad&&M.onLoad(this)}Qs.delete(this),f.manager.itemEnd(e)}function m(p){v(),c&&c(p),Ih.remove(`image:${e}`);const x=Qs.get(this)||[];for(let M=0;M<x.length;M++){const T=x[M];T.onError&&T.onError(p)}Qs.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function v(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Ih.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class ey extends Qp{constructor(e){super(e)}load(e,a,s,c){const f=new zn,d=new ib(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,a!==void 0&&a(f)},s,c),f}}class ab extends Du{constructor(e=-1,a=1,s=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,s,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=c+a,g=c-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class rb extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Vv(o,e,a,s){const c=sb(s);switch(a){case Bx:return o*e;case qp:return o*e/c.components*c.byteLength;case jp:return o*e/c.components*c.byteLength;case Hx:return o*e*2/c.components*c.byteLength;case Yp:return o*e*2/c.components*c.byteLength;case Fx:return o*e*3/c.components*c.byteLength;case Ni:return o*e*4/c.components*c.byteLength;case Wp:return o*e*4/c.components*c.byteLength;case vu:case xu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yu:case Su:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:case up:return Math.max(o,16)*Math.max(e,8)/4;case op:case cp:return Math.max(o,8)*Math.max(e,8)/2;case fp:case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Cp:case wp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Up:case Np:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function sb(o){switch(o){case Sa:case Ox:return{byteLength:1,components:1};case hl:case zx:case Sl:return{byteLength:2,components:1};case kp:case Xp:return{byteLength:2,components:4};case Zr:case Vp:case xa:return{byteLength:4,components:1};case Px:case Ix:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gp);function ny(){let o=null,e=!1,a=null,s=null;function c(f,d){a(f,d),s=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&a!==null&&(s=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function ob(o){const e=new WeakMap;function a(h,g){const m=h.array,v=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(g,x),o.bufferData(g,m,v),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<p.length;M++){const T=p[x],A=p[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++x,p[x]=A)}p.length=x+1;for(let M=0,T=p.length;M<T;M++){const A=p[M];o.bufferSubData(m,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,a(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:c,remove:f,update:d}}var lb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cb=`#ifdef USE_ALPHAHASH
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
#endif`,ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pb=`#ifdef USE_AOMAP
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
#endif`,mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gb=`#ifdef USE_BATCHING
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
#endif`,_b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sb=`#ifdef USE_IRIDESCENCE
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
#endif`,Mb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ub=`#define PI 3.141592653589793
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
} // validated`,Nb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zb=`#ifdef USE_GRADIENTMAP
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
}`,Kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$b=`uniform bool receiveShadow;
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
#endif`,tA=`#ifdef USE_ENVMAP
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
#endif`,eA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rA=`PhysicalMaterial material;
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
#endif`,sA=`struct PhysicalMaterial {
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
}`,oA=`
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
#endif`,lA=`#if defined( RE_IndirectDiffuse )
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
#endif`,cA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_A=`#if defined( USE_POINTS_UV )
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
#endif`,vA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EA=`#ifdef USE_MORPHTARGETS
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
#endif`,TA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DA=`#ifdef USE_NORMALMAP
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
#endif`,UA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jA=`float getShadowMask() {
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
}`,YA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WA=`#ifdef USE_SKINNING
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
#endif`,ZA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KA=`#ifdef USE_SKINNING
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
#endif`,QA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l2=`uniform sampler2D t2D;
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`uniform float scale;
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
}`,y2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,M2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,T2=`#define LAMBERT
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
}`,b2=`#define MATCAP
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
}`,A2=`#define MATCAP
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
}`,R2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,w2=`#define PHONG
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
}`,D2=`#define PHONG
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
}`,U2=`#define STANDARD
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
}`,N2=`#define STANDARD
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
}`,L2=`#define TOON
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
}`,O2=`#define TOON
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
}`,z2=`uniform float size;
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
}`,P2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,B2=`uniform vec3 color;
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
}`,F2=`uniform float rotation;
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
}`,H2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:lb,alphahash_pars_fragment:cb,alphamap_fragment:ub,alphamap_pars_fragment:fb,alphatest_fragment:db,alphatest_pars_fragment:hb,aomap_fragment:pb,aomap_pars_fragment:mb,batching_pars_vertex:gb,batching_vertex:_b,begin_vertex:vb,beginnormal_vertex:xb,bsdfs:yb,iridescence_fragment:Sb,bumpmap_pars_fragment:Mb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:Tb,clipping_planes_pars_vertex:bb,clipping_planes_vertex:Ab,color_fragment:Rb,color_pars_fragment:Cb,color_pars_vertex:wb,color_vertex:Db,common:Ub,cube_uv_reflection_fragment:Nb,defaultnormal_vertex:Lb,displacementmap_pars_vertex:Ob,displacementmap_vertex:zb,emissivemap_fragment:Pb,emissivemap_pars_fragment:Ib,colorspace_fragment:Bb,colorspace_pars_fragment:Fb,envmap_fragment:Hb,envmap_common_pars_fragment:Gb,envmap_pars_fragment:Vb,envmap_pars_vertex:kb,envmap_physical_pars_fragment:tA,envmap_vertex:Xb,fog_vertex:qb,fog_pars_vertex:jb,fog_fragment:Yb,fog_pars_fragment:Wb,gradientmap_pars_fragment:Zb,lightmap_pars_fragment:Kb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:Jb,lights_pars_begin:$b,lights_toon_fragment:eA,lights_toon_pars_fragment:nA,lights_phong_fragment:iA,lights_phong_pars_fragment:aA,lights_physical_fragment:rA,lights_physical_pars_fragment:sA,lights_fragment_begin:oA,lights_fragment_maps:lA,lights_fragment_end:cA,logdepthbuf_fragment:uA,logdepthbuf_pars_fragment:fA,logdepthbuf_pars_vertex:dA,logdepthbuf_vertex:hA,map_fragment:pA,map_pars_fragment:mA,map_particle_fragment:gA,map_particle_pars_fragment:_A,metalnessmap_fragment:vA,metalnessmap_pars_fragment:xA,morphinstance_vertex:yA,morphcolor_vertex:SA,morphnormal_vertex:MA,morphtarget_pars_vertex:EA,morphtarget_vertex:TA,normal_fragment_begin:bA,normal_fragment_maps:AA,normal_pars_fragment:RA,normal_pars_vertex:CA,normal_vertex:wA,normalmap_pars_fragment:DA,clearcoat_normal_fragment_begin:UA,clearcoat_normal_fragment_maps:NA,clearcoat_pars_fragment:LA,iridescence_pars_fragment:OA,opaque_fragment:zA,packing:PA,premultiplied_alpha_fragment:IA,project_vertex:BA,dithering_fragment:FA,dithering_pars_fragment:HA,roughnessmap_fragment:GA,roughnessmap_pars_fragment:VA,shadowmap_pars_fragment:kA,shadowmap_pars_vertex:XA,shadowmap_vertex:qA,shadowmask_pars_fragment:jA,skinbase_vertex:YA,skinning_pars_vertex:WA,skinning_vertex:ZA,skinnormal_vertex:KA,specularmap_fragment:QA,specularmap_pars_fragment:JA,tonemapping_fragment:$A,tonemapping_pars_fragment:t2,transmission_fragment:e2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:a2,uv_vertex:r2,worldpos_vertex:s2,background_vert:o2,background_frag:l2,backgroundCube_vert:c2,backgroundCube_frag:u2,cube_vert:f2,cube_frag:d2,depth_vert:h2,depth_frag:p2,distanceRGBA_vert:m2,distanceRGBA_frag:g2,equirect_vert:_2,equirect_frag:v2,linedashed_vert:x2,linedashed_frag:y2,meshbasic_vert:S2,meshbasic_frag:M2,meshlambert_vert:E2,meshlambert_frag:T2,meshmatcap_vert:b2,meshmatcap_frag:A2,meshnormal_vert:R2,meshnormal_frag:C2,meshphong_vert:w2,meshphong_frag:D2,meshphysical_vert:U2,meshphysical_frag:N2,meshtoon_vert:L2,meshtoon_frag:O2,points_vert:z2,points_frag:P2,shadow_vert:I2,shadow_frag:B2,sprite_vert:F2,sprite_frag:H2},Gt={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ji={basic:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Gn([Gt.points,Gt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Gn([Gt.common,Gt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Gn([Gt.sprite,Gt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Gn([Gt.lights,Gt.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ji.physical={uniforms:Gn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const mu={r:0,b:0,g:0},Br=new Ma,G2=new _n;function V2(o,e,a,s,c,f,d){const h=new Ye(0);let g=f===!0?0:1,m,v,p=null,x=0,M=null;function T(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?a:e).get(w)),w}function A(L){let w=!1;const H=T(L);H===null?y(h,g):H&&H.isColor&&(y(H,1),w=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,w){const H=T(w);H&&(H.isCubeTexture||H.mapping===Cu)?(v===void 0&&(v=new Li(new bl(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:so(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(P,B,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Br.copy(w.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),v.material.uniforms.envMap.value=H,v.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(Br)),v.material.toneMapped=Le.getTransfer(H.colorSpace)!==je,(p!==H||x!==H.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=H,x=H.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new Li(new lo(2,2),new Ki({name:"BackgroundMaterial",uniforms:so(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.toneMapped=Le.getTransfer(H.colorSpace)!==je,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(p!==H||x!==H.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=H,x=H.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function y(L,w){L.getRGB(mu,Zx(o)),s.buffers.color.setClear(mu.r,mu.g,mu.b,w,d)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,w=1){h.set(L),g=w,y(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,y(h,g)},render:A,addToRenderList:S,dispose:U}}function k2(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=x(null);let f=c,d=!1;function h(C,V,nt,lt,_t){let ft=!1;const G=p(lt,nt,V);f!==G&&(f=G,m(f.object)),ft=M(C,lt,nt,_t),ft&&T(C,lt,nt,_t),_t!==null&&e.update(_t,o.ELEMENT_ARRAY_BUFFER),(ft||d)&&(d=!1,w(C,V,nt,lt),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(_t).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,V,nt){const lt=nt.wireframe===!0;let _t=s[C.id];_t===void 0&&(_t={},s[C.id]=_t);let ft=_t[V.id];ft===void 0&&(ft={},_t[V.id]=ft);let G=ft[lt];return G===void 0&&(G=x(g()),ft[lt]=G),G}function x(C){const V=[],nt=[],lt=[];for(let _t=0;_t<a;_t++)V[_t]=0,nt[_t]=0,lt[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:nt,attributeDivisors:lt,object:C,attributes:{},index:null}}function M(C,V,nt,lt){const _t=f.attributes,ft=V.attributes;let G=0;const rt=nt.getAttributes();for(const j in rt)if(rt[j].location>=0){const dt=_t[j];let it=ft[j];if(it===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),dt===void 0||dt.attribute!==it||it&&dt.data!==it.data)return!0;G++}return f.attributesNum!==G||f.index!==lt}function T(C,V,nt,lt){const _t={},ft=V.attributes;let G=0;const rt=nt.getAttributes();for(const j in rt)if(rt[j].location>=0){let dt=ft[j];dt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor));const it={};it.attribute=dt,dt&&dt.data&&(it.data=dt.data),_t[j]=it,G++}f.attributes=_t,f.attributesNum=G,f.index=lt}function A(){const C=f.newAttributes;for(let V=0,nt=C.length;V<nt;V++)C[V]=0}function S(C){y(C,0)}function y(C,V){const nt=f.newAttributes,lt=f.enabledAttributes,_t=f.attributeDivisors;nt[C]=1,lt[C]===0&&(o.enableVertexAttribArray(C),lt[C]=1),_t[C]!==V&&(o.vertexAttribDivisor(C,V),_t[C]=V)}function U(){const C=f.newAttributes,V=f.enabledAttributes;for(let nt=0,lt=V.length;nt<lt;nt++)V[nt]!==C[nt]&&(o.disableVertexAttribArray(nt),V[nt]=0)}function L(C,V,nt,lt,_t,ft,G){G===!0?o.vertexAttribIPointer(C,V,nt,_t,ft):o.vertexAttribPointer(C,V,nt,lt,_t,ft)}function w(C,V,nt,lt){A();const _t=lt.attributes,ft=nt.getAttributes(),G=V.defaultAttributeValues;for(const rt in ft){const j=ft[rt];if(j.location>=0){let tt=_t[rt];if(tt===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){const dt=tt.normalized,it=tt.itemSize,Pt=e.get(tt);if(Pt===void 0)continue;const It=Pt.buffer,O=Pt.type,ct=Pt.bytesPerElement,K=O===o.INT||O===o.UNSIGNED_INT||tt.gpuType===Vp;if(tt.isInterleavedBufferAttribute){const st=tt.data,Tt=st.stride,St=tt.offset;if(st.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)y(j.location+bt,st.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let bt=0;bt<j.locationSize;bt++)S(j.location+bt);o.bindBuffer(o.ARRAY_BUFFER,It);for(let bt=0;bt<j.locationSize;bt++)L(j.location+bt,it/j.locationSize,O,dt,Tt*ct,(St+it/j.locationSize*bt)*ct,K)}else{if(tt.isInstancedBufferAttribute){for(let st=0;st<j.locationSize;st++)y(j.location+st,tt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<j.locationSize;st++)S(j.location+st);o.bindBuffer(o.ARRAY_BUFFER,It);for(let st=0;st<j.locationSize;st++)L(j.location+st,it/j.locationSize,O,dt,it*ct,it/j.locationSize*st*ct,K)}}else if(G!==void 0){const dt=G[rt];if(dt!==void 0)switch(dt.length){case 2:o.vertexAttrib2fv(j.location,dt);break;case 3:o.vertexAttrib3fv(j.location,dt);break;case 4:o.vertexAttrib4fv(j.location,dt);break;default:o.vertexAttrib1fv(j.location,dt)}}}}U()}function H(){q();for(const C in s){const V=s[C];for(const nt in V){const lt=V[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete V[nt]}delete s[C]}}function P(C){if(s[C.id]===void 0)return;const V=s[C.id];for(const nt in V){const lt=V[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete V[nt]}delete s[C.id]}function B(C){for(const V in s){const nt=s[V];if(nt[C.id]===void 0)continue;const lt=nt[C.id];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete nt[C.id]}}function q(){D(),d=!0,f!==c&&(f=c,m(f.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:q,resetDefaultState:D,dispose:H,releaseStatesOfGeometry:P,releaseStatesOfProgram:B,initAttributes:A,enableAttribute:S,disableUnusedAttributes:U}}function X2(o,e,a){let s;function c(m){s=m}function f(m,v){o.drawArrays(s,m,v),a.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),a.update(v,s,p))}function h(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let M=0;for(let T=0;T<p;T++)M+=v[T];a.update(M,s,1)}function g(m,v,p,x){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)d(m[T],v[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,v,0,x,0,p);let T=0;for(let A=0;A<p;A++)T+=v[A]*x[A];a.update(T,s,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function q2(o,e,a,s){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(B){return!(B!==Ni&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const q=B===Sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Sa&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==xa&&!q)}function g(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=T>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:H,maxSamples:P}}function j2(o){const e=this;let a=null,s=0,c=!1,f=!1;const d=new Hr,h=new ge,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||c;return c=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const T=p.clippingPlanes,A=p.clipIntersection,S=p.clipShadows,y=o.get(p);if(!c||T===null||T.length===0||f&&!S)f?v(null):m();else{const U=f?0:s,L=U*4;let w=y.clippingState||null;g.value=w,w=v(T,x,L,M);for(let H=0;H!==L;++H)w[H]=a[H];y.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function m(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,x,M,T){const A=p!==null?p.length:0;let S=null;if(A!==0){if(S=g.value,T!==!0||S===null){const y=M+A*4,U=x.matrixWorldInverse;h.getNormalMatrix(U),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,w=M;L!==A;++L,w+=4)d.copy(p[L]).applyMatrix4(U,h),d.normal.toArray(S,w),S[w+3]=d.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function Y2(o){let e=new WeakMap;function a(d,h){return h===ap?d.mapping=io:h===rp&&(d.mapping=ao),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ap||h===rp)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new YT(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const $s=4,kv=[.125,.215,.35,.446,.526,.582],Xr=20,Bh=new ab,Xv=new Ye;let Fh=null,Hh=0,Gh=0,Vh=!1;const Gr=(1+Math.sqrt(5))/2,Js=1/Gr,qv=[new ut(-Gr,Js,0),new ut(Gr,Js,0),new ut(-Js,0,Gr),new ut(Js,0,Gr),new ut(0,Gr,-Js),new ut(0,Gr,Js),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],W2=new ut;class jv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,s=.1,c=100,f={}){const{size:d=256,position:h=W2}=f;Fh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,c,g,h),a>0&&this._blur(g,0,0,a),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fh,Hh,Gh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,gu(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===io||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Sl,format:Ni,colorSpace:ro,depthBuffer:!1},c=Yv(e,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yv(e,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z2(f)),this._blurMaterial=K2(f,e,a)}return c}_compileMaterial(e){const a=new Li(this._lodPlanes[0],e);this._renderer.compile(a,Bh)}_sceneToCubeUV(e,a,s,c,f){const g=new wi(90,1,a,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(Xv),p.toneMapping=lr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(c),p.clearDepth(),p.setRenderTarget(null));const A=new jx({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),S=new Li(new bl,A);let y=!1;const U=e.background;U?U.isColor&&(A.color.copy(U),e.background=null,y=!0):(A.color.copy(Xv),y=!0);for(let L=0;L<6;L++){const w=L%3;w===0?(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[L],f.y,f.z)):w===1?(g.up.set(0,0,m[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[L],f.z)):(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[L]));const H=this._cubeSize;gu(c,w*H,L>2?H:0,H,H),p.setRenderTarget(c),y&&p.render(S,g),p.render(e,g)}S.geometry.dispose(),S.material.dispose(),p.toneMapping=M,p.autoClear=x,e.background=U}_textureToCubeUV(e,a){const s=this._renderer,c=e.mapping===io||e.mapping===ao;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wv());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new Li(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;gu(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(d,Bh)}_applyPMREM(e){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=qv[(c-f-1)%qv.length];this._blur(e,f-1,f,d,h)}a.autoClear=s}_blur(e,a,s,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,a,s,c,"latitudinal",f),this._halfBlur(d,e,s,s,c,"longitudinal",f)}_halfBlur(e,a,s,c,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Li(this._lodPlanes[c],m),x=m.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),A=f/T,S=isFinite(f)?1+Math.floor(v*A):Xr;S>Xr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Xr}`);const y=[];let U=0;for(let B=0;B<Xr;++B){const q=B/A,D=Math.exp(-q*q/2);y.push(D),B===0?U+=D:B<S&&(U+=2*D)}for(let B=0;B<y.length;B++)y[B]=y[B]/U;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:L}=this;x.dTheta.value=T,x.mipInt.value=L-s;const w=this._sizeLods[c],H=3*w*(c>L-$s?c-L+$s:0),P=4*(this._cubeSize-w);gu(a,H,P,3*w,2*w),g.setRenderTarget(a),g.render(p,Bh)}}function Z2(o){const e=[],a=[],s=[];let c=o;const f=o-$s+1+kv.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);a.push(h);let g=1/h;d>o-$s?g=kv[d-o+$s-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),v=-m,p=1+m,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,T=6,A=3,S=2,y=1,U=new Float32Array(A*T*M),L=new Float32Array(S*T*M),w=new Float32Array(y*T*M);for(let P=0;P<M;P++){const B=P%3*2/3-1,q=P>2?0:-1,D=[B,q,0,B+2/3,q,0,B+2/3,q+1,0,B,q,0,B+2/3,q+1,0,B,q+1,0];U.set(D,A*T*P),L.set(x,S*T*P);const C=[P,P,P,P,P,P];w.set(C,y*T*P)}const H=new Qr;H.setAttribute("position",new Zi(U,A)),H.setAttribute("uv",new Zi(L,S)),H.setAttribute("faceIndex",new Zi(w,y)),e.push(H),c>$s&&c--}return{lodPlanes:e,sizeLods:a,sigmas:s}}function Yv(o,e,a){const s=new Kr(o,e,a);return s.texture.mapping=Cu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function gu(o,e,a,s,c){o.viewport.set(e,a,s,c),o.scissor.set(e,a,s,c)}function K2(o,e,a){const s=new Float32Array(Xr),c=new ut(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Wv(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Zv(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function Jp(){return`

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
	`}function Q2(o){let e=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===ap||g===rp,v=g===io||g===ao;if(m||v){let p=e.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new jv(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return m&&M&&M.height>0||v&&M&&c(M)?(a===null&&(a=new jv(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function c(h){let g=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function J2(o){const e={};function a(s){if(e[s]!==void 0)return e[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return e[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&vl("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function $2(o,e,a,s){const c={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",d),delete c[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return c[x.id]===!0||(x.addEventListener("dispose",d),c[x.id]=!0,a.memory.geometries++),x}function g(p){const x=p.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function m(p){const x=[],M=p.index,T=p.attributes.position;let A=0;if(M!==null){const U=M.array;A=M.version;for(let L=0,w=U.length;L<w;L+=3){const H=U[L+0],P=U[L+1],B=U[L+2];x.push(H,P,P,B,B,H)}}else if(T!==void 0){const U=T.array;A=T.version;for(let L=0,w=U.length/3-1;L<w;L+=3){const H=L+0,P=L+1,B=L+2;x.push(H,P,P,B,B,H)}}else return;const S=new(Vx(x)?Wx:Yx)(x,1);S.version=A;const y=f.get(p);y&&e.remove(y),f.set(p,S)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:v}}function tR(o,e,a){let s;function c(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function g(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function m(x,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,x*d,T),a.update(M,s,T))}function v(x,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=M[y];a.update(S,s,1)}function p(x,M,T,A){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)m(x[y]/d,M[y],A[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,A,0,T);let y=0;for(let U=0;U<T;U++)y+=M[U]*A[U];a.update(y,s,1)}}this.setMode=c,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function eR(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:c,update:s}}function nR(o,e,a){const s=new WeakMap,c=new tn;function f(d,h,g){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let D=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();const M=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let L=0;M===!0&&(L=1),T===!0&&(L=2),A===!0&&(L=3);let w=h.attributes.position.count*L,H=1;w>e.maxTextureSize&&(H=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const P=new Float32Array(w*H*4*p),B=new kx(P,w,H,p);B.type=xa,B.needsUpdate=!0;const q=L*4;for(let C=0;C<p;C++){const V=S[C],nt=y[C],lt=U[C],_t=w*H*4*C;for(let ft=0;ft<V.count;ft++){const G=ft*q;M===!0&&(c.fromBufferAttribute(V,ft),P[_t+G+0]=c.x,P[_t+G+1]=c.y,P[_t+G+2]=c.z,P[_t+G+3]=0),T===!0&&(c.fromBufferAttribute(nt,ft),P[_t+G+4]=c.x,P[_t+G+5]=c.y,P[_t+G+6]=c.z,P[_t+G+7]=0),A===!0&&(c.fromBufferAttribute(lt,ft),P[_t+G+8]=c.x,P[_t+G+9]=c.y,P[_t+G+10]=c.z,P[_t+G+11]=lt.itemSize===4?c.w:1)}}x={count:p,texture:B,size:new He(w,H)},s.set(h,x),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let M=0;for(let A=0;A<m.length;A++)M+=m[A];const T=h.morphTargetsRelative?1:1-M;g.getUniforms().setValue(o,"morphTargetBaseInfluence",T),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function iR(o,e,a,s){let c=new WeakMap;function f(g){const m=s.render.frame,v=g.geometry,p=e.get(g,v);if(c.get(p)!==m&&(e.update(p),c.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),c.get(g)!==m&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),c.set(g,m))),g.isSkinnedMesh){const x=g.skeleton;c.get(x)!==m&&(x.update(),c.set(x,m))}return p}function d(){c=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const iy=new zn,Kv=new $x(1,1),ay=new kx,ry=new wT,sy=new Kx,Qv=[],Jv=[],$v=new Float32Array(16),tx=new Float32Array(9),ex=new Float32Array(4);function co(o,e,a){const s=o[0];if(s<=0||s>0)return o;const c=e*a;let f=Qv[c];if(f===void 0&&(f=new Float32Array(c),Qv[c]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=a,o[d].toArray(f,h)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==e[a])return!1;return!0}function xn(o,e){for(let a=0,s=e.length;a<s;a++)o[a]=e[a]}function Uu(o,e){let a=Jv[e];a===void 0&&(a=new Int32Array(e),Jv[e]=a);for(let s=0;s!==e;++s)a[s]=o.allocateTextureUnit();return a}function aR(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function rR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(vn(a,e))return;o.uniform2fv(this.addr,e),xn(a,e)}}function sR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(vn(a,e))return;o.uniform3fv(this.addr,e),xn(a,e)}}function oR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(vn(a,e))return;o.uniform4fv(this.addr,e),xn(a,e)}}function lR(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(vn(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(a,e)}else{if(vn(a,s))return;ex.set(s),o.uniformMatrix2fv(this.addr,!1,ex),xn(a,s)}}function cR(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(vn(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(a,e)}else{if(vn(a,s))return;tx.set(s),o.uniformMatrix3fv(this.addr,!1,tx),xn(a,s)}}function uR(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(vn(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(a,e)}else{if(vn(a,s))return;$v.set(s),o.uniformMatrix4fv(this.addr,!1,$v),xn(a,s)}}function fR(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function dR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(vn(a,e))return;o.uniform2iv(this.addr,e),xn(a,e)}}function hR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(vn(a,e))return;o.uniform3iv(this.addr,e),xn(a,e)}}function pR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(vn(a,e))return;o.uniform4iv(this.addr,e),xn(a,e)}}function mR(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function gR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(vn(a,e))return;o.uniform2uiv(this.addr,e),xn(a,e)}}function _R(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(vn(a,e))return;o.uniform3uiv(this.addr,e),xn(a,e)}}function vR(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(vn(a,e))return;o.uniform4uiv(this.addr,e),xn(a,e)}}function xR(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(Kv.compareFunction=Gx,f=Kv):f=iy,a.setTexture2D(e||f,c)}function yR(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(e||ry,c)}function SR(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(e||sy,c)}function MR(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(e||ay,c)}function ER(o){switch(o){case 5126:return aR;case 35664:return rR;case 35665:return sR;case 35666:return oR;case 35674:return lR;case 35675:return cR;case 35676:return uR;case 5124:case 35670:return fR;case 35667:case 35671:return dR;case 35668:case 35672:return hR;case 35669:case 35673:return pR;case 5125:return mR;case 36294:return gR;case 36295:return _R;case 36296:return vR;case 35678:case 36198:case 36298:case 36306:case 35682:return xR;case 35679:case 36299:case 36307:return yR;case 35680:case 36300:case 36308:case 36293:return SR;case 36289:case 36303:case 36311:case 36292:return MR}}function TR(o,e){o.uniform1fv(this.addr,e)}function bR(o,e){const a=co(e,this.size,2);o.uniform2fv(this.addr,a)}function AR(o,e){const a=co(e,this.size,3);o.uniform3fv(this.addr,a)}function RR(o,e){const a=co(e,this.size,4);o.uniform4fv(this.addr,a)}function CR(o,e){const a=co(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function wR(o,e){const a=co(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function DR(o,e){const a=co(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function UR(o,e){o.uniform1iv(this.addr,e)}function NR(o,e){o.uniform2iv(this.addr,e)}function LR(o,e){o.uniform3iv(this.addr,e)}function OR(o,e){o.uniform4iv(this.addr,e)}function zR(o,e){o.uniform1uiv(this.addr,e)}function PR(o,e){o.uniform2uiv(this.addr,e)}function IR(o,e){o.uniform3uiv(this.addr,e)}function BR(o,e){o.uniform4uiv(this.addr,e)}function FR(o,e,a){const s=this.cache,c=e.length,f=Uu(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)a.setTexture2D(e[d]||iy,f[d])}function HR(o,e,a){const s=this.cache,c=e.length,f=Uu(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)a.setTexture3D(e[d]||ry,f[d])}function GR(o,e,a){const s=this.cache,c=e.length,f=Uu(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)a.setTextureCube(e[d]||sy,f[d])}function VR(o,e,a){const s=this.cache,c=e.length,f=Uu(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)a.setTexture2DArray(e[d]||ay,f[d])}function kR(o){switch(o){case 5126:return TR;case 35664:return bR;case 35665:return AR;case 35666:return RR;case 35674:return CR;case 35675:return wR;case 35676:return DR;case 5124:case 35670:return UR;case 35667:case 35671:return NR;case 35668:case 35672:return LR;case 35669:case 35673:return OR;case 5125:return zR;case 36294:return PR;case 36295:return IR;case 36296:return BR;case 35678:case 36198:case 36298:case 36306:case 35682:return FR;case 35679:case 36299:case 36307:return HR;case 35680:case 36300:case 36308:case 36293:return GR;case 36289:case 36303:case 36311:case 36292:return VR}}class XR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.setValue=ER(a.type)}}class qR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=kR(a.type)}}class jR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,s){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,a[h.id],s)}}}const kh=/(\w+)(\])?(\[|\.)?/g;function nx(o,e){o.seq.push(e),o.map[e.id]=e}function YR(o,e,a){const s=o.name,c=s.length;for(kh.lastIndex=0;;){const f=kh.exec(s),d=kh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===c){nx(a,m===void 0?new XR(h,o,e):new qR(h,o,e));break}else{let p=a.map[h];p===void 0&&(p=new jR(h),nx(a,p)),a=p}}}class Mu{constructor(e,a){this.seq=[],this.map={};const s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(a,c),d=e.getUniformLocation(a,f.name);YR(f,d,this)}}setValue(e,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(e,s,c)}setOptional(e,a,s){const c=a[s];c!==void 0&&this.setValue(e,s,c)}static upload(e,a,s,c){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,c)}}static seqWithValue(e,a){const s=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in a&&s.push(d)}return s}}function ix(o,e,a){const s=o.createShader(e);return o.shaderSource(s,a),o.compileShader(s),s}const WR=37297;let ZR=0;function KR(o,e){const a=o.split(`
`),s=[],c=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let d=c;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const ax=new ge;function QR(o){Le._getMatrix(ax,Le.workingColorSpace,o);const e=`mat3( ${ax.elements.map(a=>a.toFixed(4))} )`;switch(Le.getTransfer(o)){case bu:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function rx(o,e,a){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+KR(o.getShaderSource(e),h)}else return f}function JR(o,e){const a=QR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function $R(o,e){let a;switch(e){case nT:a="Linear";break;case iT:a="Reinhard";break;case aT:a="Cineon";break;case rT:a="ACESFilmic";break;case oT:a="AgX";break;case lT:a="Neutral";break;case sT:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const _u=new ut;function tC(){Le.getLuminanceCoefficients(_u);const o=_u.x.toFixed(4),e=_u.y.toFixed(4),a=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function nC(o){const e=[];for(const a in o){const s=o[a];s!==!1&&e.push("#define "+a+" "+s)}return e.join(`
`)}function iC(o,e){const a={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return a}function ll(o){return o!==""}function sx(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ox(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(aC,sC)}const rC=new Map;function sC(o,e){let a=_e[e];if(a===void 0){const s=rC.get(e);if(s!==void 0)a=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Pp(a)}const oC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lx(o){return o.replace(oC,lC)}function lC(o,e,a,s){let c="";for(let f=parseInt(e);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function cx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function cC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ux?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===z1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===va&&(e="SHADOWMAP_TYPE_VSM"),e}function uC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case io:case ao:e="ENVMAP_TYPE_CUBE";break;case Cu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===ao&&(e="ENVMAP_MODE_REFRACTION"),e}function dC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Nx:e="ENVMAP_BLENDING_MULTIPLY";break;case tT:e="ENVMAP_BLENDING_MIX";break;case eT:e="ENVMAP_BLENDING_ADD";break}return e}function hC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function pC(o,e,a,s){const c=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=cC(a),m=uC(a),v=fC(a),p=dC(a),x=hC(a),M=eC(a),T=nC(f),A=c.createProgram();let S,y,U=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(ll).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(ll).join(`
`),y.length>0&&(y+=`
`)):(S=[cx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),y=[cx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==lr?"#define TONE_MAPPING":"",a.toneMapping!==lr?_e.tonemapping_pars_fragment:"",a.toneMapping!==lr?$R("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,JR("linearToOutputTexel",a.outputColorSpace),tC(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ll).join(`
`)),d=Pp(d),d=sx(d,a),d=ox(d,a),h=Pp(h),h=sx(h,a),h=ox(h,a),d=lx(d),h=lx(h),a.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",a.glslVersion===Tv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Tv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=U+S+d,w=U+y+h,H=ix(c,c.VERTEX_SHADER,L),P=ix(c,c.FRAGMENT_SHADER,w);c.attachShader(A,H),c.attachShader(A,P),a.index0AttributeName!==void 0?c.bindAttribLocation(A,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function B(V){if(o.debug.checkShaderErrors){const nt=c.getProgramInfoLog(A)||"",lt=c.getShaderInfoLog(H)||"",_t=c.getShaderInfoLog(P)||"",ft=nt.trim(),G=lt.trim(),rt=_t.trim();let j=!0,tt=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(j=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,H,P);else{const dt=rx(c,H,"vertex"),it=rx(c,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ft+`
`+dt+`
`+it)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(G===""||rt==="")&&(tt=!1);tt&&(V.diagnostics={runnable:j,programLog:ft,vertexShader:{log:G,prefix:S},fragmentShader:{log:rt,prefix:y}})}c.deleteShader(H),c.deleteShader(P),q=new Mu(c,A),D=iC(c,A)}let q;this.getUniforms=function(){return q===void 0&&B(this),q};let D;this.getAttributes=function(){return D===void 0&&B(this),D};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=c.getProgramParameter(A,WR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=ZR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=H,this.fragmentShader=P,this}let mC=0;class gC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,s=e.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let s=a.get(e);return s===void 0&&(s=new Set,a.set(e,s)),s}_getShaderStage(e){const a=this.shaderCache;let s=a.get(e);return s===void 0&&(s=new _C(e),a.set(e,s)),s}}class _C{constructor(e){this.id=mC++,this.code=e,this.usedTimes=0}}function vC(o,e,a,s,c,f,d){const h=new Xx,g=new gC,m=new Set,v=[],p=c.logarithmicDepthBuffer,x=c.vertexTextures;let M=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function S(D,C,V,nt,lt){const _t=nt.fog,ft=lt.geometry,G=D.isMeshStandardMaterial?nt.environment:null,rt=(D.isMeshStandardMaterial?a:e).get(D.envMap||G),j=rt&&rt.mapping===Cu?rt.image.height:null,tt=T[D.type];D.precision!==null&&(M=c.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const dt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,it=dt!==void 0?dt.length:0;let Pt=0;ft.morphAttributes.position!==void 0&&(Pt=1),ft.morphAttributes.normal!==void 0&&(Pt=2),ft.morphAttributes.color!==void 0&&(Pt=3);let It,O,ct,K;if(tt){const be=ji[tt];It=be.vertexShader,O=be.fragmentShader}else It=D.vertexShader,O=D.fragmentShader,g.update(D),ct=g.getVertexShaderID(D),K=g.getFragmentShaderID(D);const st=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),St=lt.isInstancedMesh===!0,bt=lt.isBatchedMesh===!0,Et=!!D.map,jt=!!D.matcap,I=!!rt,Me=!!D.aoMap,le=!!D.lightMap,te=!!D.bumpMap,Lt=!!D.normalMap,$t=!!D.displacementMap,Vt=!!D.emissiveMap,ce=!!D.metalnessMap,Ie=!!D.roughnessMap,Qt=D.anisotropy>0,N=D.clearcoat>0,E=D.dispersion>0,J=D.iridescence>0,mt=D.sheen>0,yt=D.transmission>0,gt=Qt&&!!D.anisotropyMap,Bt=N&&!!D.clearcoatMap,Dt=N&&!!D.clearcoatNormalMap,Wt=N&&!!D.clearcoatRoughnessMap,ee=J&&!!D.iridescenceMap,Rt=J&&!!D.iridescenceThicknessMap,Ut=mt&&!!D.sheenColorMap,ne=mt&&!!D.sheenRoughnessMap,Xt=!!D.specularMap,Ft=!!D.specularColorMap,he=!!D.specularIntensityMap,X=yt&&!!D.transmissionMap,wt=yt&&!!D.thicknessMap,Ot=!!D.gradientMap,Yt=!!D.alphaMap,At=D.alphaTest>0,Mt=!!D.alphaHash,Jt=!!D.extensions;let de=lr;D.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(de=o.toneMapping);const Xe={shaderID:tt,shaderType:D.type,shaderName:D.name,vertexShader:It,fragmentShader:O,defines:D.defines,customVertexShaderID:ct,customFragmentShaderID:K,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:bt,batchingColor:bt&&lt._colorsTexture!==null,instancing:St,instancingColor:St&&lt.instanceColor!==null,instancingMorph:St&&lt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ro,alphaToCoverage:!!D.alphaToCoverage,map:Et,matcap:jt,envMap:I,envMapMode:I&&rt.mapping,envMapCubeUVHeight:j,aoMap:Me,lightMap:le,bumpMap:te,normalMap:Lt,displacementMap:x&&$t,emissiveMap:Vt,normalMapObjectSpace:Lt&&D.normalMapType===hT,normalMapTangentSpace:Lt&&D.normalMapType===dT,metalnessMap:ce,roughnessMap:Ie,anisotropy:Qt,anisotropyMap:gt,clearcoat:N,clearcoatMap:Bt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Wt,dispersion:E,iridescence:J,iridescenceMap:ee,iridescenceThicknessMap:Rt,sheen:mt,sheenColorMap:Ut,sheenRoughnessMap:ne,specularMap:Xt,specularColorMap:Ft,specularIntensityMap:he,transmission:yt,transmissionMap:X,thicknessMap:wt,gradientMap:Ot,opaque:D.transparent===!1&&D.blending===to&&D.alphaToCoverage===!1,alphaMap:Yt,alphaTest:At,alphaHash:Mt,combine:D.combine,mapUv:Et&&A(D.map.channel),aoMapUv:Me&&A(D.aoMap.channel),lightMapUv:le&&A(D.lightMap.channel),bumpMapUv:te&&A(D.bumpMap.channel),normalMapUv:Lt&&A(D.normalMap.channel),displacementMapUv:$t&&A(D.displacementMap.channel),emissiveMapUv:Vt&&A(D.emissiveMap.channel),metalnessMapUv:ce&&A(D.metalnessMap.channel),roughnessMapUv:Ie&&A(D.roughnessMap.channel),anisotropyMapUv:gt&&A(D.anisotropyMap.channel),clearcoatMapUv:Bt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:ne&&A(D.sheenRoughnessMap.channel),specularMapUv:Xt&&A(D.specularMap.channel),specularColorMapUv:Ft&&A(D.specularColorMap.channel),specularIntensityMapUv:he&&A(D.specularIntensityMap.channel),transmissionMapUv:X&&A(D.transmissionMap.channel),thicknessMapUv:wt&&A(D.thicknessMap.channel),alphaMapUv:Yt&&A(D.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Lt||Qt),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ft.attributes.uv&&(Et||Yt),fog:!!_t,useFog:D.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:lt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Pt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:de,decodeVideoTexture:Et&&D.map.isVideoTexture===!0&&Le.getTransfer(D.map.colorSpace)===je,decodeVideoTextureEmissive:Vt&&D.emissiveMap.isVideoTexture===!0&&Le.getTransfer(D.emissiveMap.colorSpace)===je,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Yi,flipSided:D.side===Wn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Jt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&D.extensions.multiDraw===!0||bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function y(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)C.push(V),C.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(U(C,D),L(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function U(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function L(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function w(D){const C=T[D.type];let V;if(C){const nt=ji[C];V=kT.clone(nt.uniforms)}else V=D.uniforms;return V}function H(D,C){let V;for(let nt=0,lt=v.length;nt<lt;nt++){const _t=v[nt];if(_t.cacheKey===C){V=_t,++V.usedTimes;break}}return V===void 0&&(V=new pC(o,C,D,f),v.push(V)),V}function P(D){if(--D.usedTimes===0){const C=v.indexOf(D);v[C]=v[v.length-1],v.pop(),D.destroy()}}function B(D){g.remove(D)}function q(){g.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:w,acquireProgram:H,releaseProgram:P,releaseShaderCache:B,programs:v,dispose:q}}function xC(){let o=new WeakMap;function e(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function c(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:a,remove:s,update:c,dispose:f}}function yC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ux(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function fx(){const o=[];let e=0;const a=[],s=[],c=[];function f(){e=0,a.length=0,s.length=0,c.length=0}function d(p,x,M,T,A,S){let y=o[e];return y===void 0?(y={id:p.id,object:p,geometry:x,material:M,groupOrder:T,renderOrder:p.renderOrder,z:A,group:S},o[e]=y):(y.id=p.id,y.object=p,y.geometry=x,y.material=M,y.groupOrder=T,y.renderOrder=p.renderOrder,y.z=A,y.group=S),e++,y}function h(p,x,M,T,A,S){const y=d(p,x,M,T,A,S);M.transmission>0?s.push(y):M.transparent===!0?c.push(y):a.push(y)}function g(p,x,M,T,A,S){const y=d(p,x,M,T,A,S);M.transmission>0?s.unshift(y):M.transparent===!0?c.unshift(y):a.unshift(y)}function m(p,x){a.length>1&&a.sort(p||yC),s.length>1&&s.sort(x||ux),c.length>1&&c.sort(x||ux)}function v(){for(let p=e,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:h,unshift:g,finish:v,sort:m}}function SC(){let o=new WeakMap;function e(s,c){const f=o.get(s);let d;return f===void 0?(d=new fx,o.set(s,[d])):c>=f.length?(d=new fx,f.push(d)):d=f[c],d}function a(){o=new WeakMap}return{get:e,dispose:a}}function MC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new ut,color:new Ye};break;case"SpotLight":a={position:new ut,direction:new ut,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":a={color:new Ye,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[e.id]=a,a}}}function EC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let TC=0;function bC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function AC(o){const e=new MC,a=EC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ut);const c=new ut,f=new _n,d=new _n;function h(m){let v=0,p=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,A=0,S=0,y=0,U=0,L=0,w=0,H=0,P=0,B=0;m.sort(bC);for(let D=0,C=m.length;D<C;D++){const V=m[D],nt=V.color,lt=V.intensity,_t=V.distance,ft=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=nt.r*lt,p+=nt.g*lt,x+=nt.b*lt;else if(V.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(V.sh.coefficients[G],lt);B++}else if(V.isDirectionalLight){const G=e.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const rt=V.shadow,j=a.get(V);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,s.directionalShadow[M]=j,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=V.shadow.matrix,U++}s.directional[M]=G,M++}else if(V.isSpotLight){const G=e.get(V);G.position.setFromMatrixPosition(V.matrixWorld),G.color.copy(nt).multiplyScalar(lt),G.distance=_t,G.coneCos=Math.cos(V.angle),G.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),G.decay=V.decay,s.spot[A]=G;const rt=V.shadow;if(V.map&&(s.spotLightMap[H]=V.map,H++,rt.updateMatrices(V),V.castShadow&&P++),s.spotLightMatrix[A]=rt.matrix,V.castShadow){const j=a.get(V);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,s.spotShadow[A]=j,s.spotShadowMap[A]=ft,w++}A++}else if(V.isRectAreaLight){const G=e.get(V);G.color.copy(nt).multiplyScalar(lt),G.halfWidth.set(V.width*.5,0,0),G.halfHeight.set(0,V.height*.5,0),s.rectArea[S]=G,S++}else if(V.isPointLight){const G=e.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),G.distance=V.distance,G.decay=V.decay,V.castShadow){const rt=V.shadow,j=a.get(V);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,j.shadowCameraNear=rt.camera.near,j.shadowCameraFar=rt.camera.far,s.pointShadow[T]=j,s.pointShadowMap[T]=ft,s.pointShadowMatrix[T]=V.shadow.matrix,L++}s.point[T]=G,T++}else if(V.isHemisphereLight){const G=e.get(V);G.skyColor.copy(V.color).multiplyScalar(lt),G.groundColor.copy(V.groundColor).multiplyScalar(lt),s.hemi[y]=G,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const q=s.hash;(q.directionalLength!==M||q.pointLength!==T||q.spotLength!==A||q.rectAreaLength!==S||q.hemiLength!==y||q.numDirectionalShadows!==U||q.numPointShadows!==L||q.numSpotShadows!==w||q.numSpotMaps!==H||q.numLightProbes!==B)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+H-P,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=B,q.directionalLength=M,q.pointLength=T,q.spotLength=A,q.rectAreaLength=S,q.hemiLength=y,q.numDirectionalShadows=U,q.numPointShadows=L,q.numSpotShadows=w,q.numSpotMaps=H,q.numLightProbes=B,s.version=TC++)}function g(m,v){let p=0,x=0,M=0,T=0,A=0;const S=v.matrixWorldInverse;for(let y=0,U=m.length;y<U;y++){const L=m[y];if(L.isDirectionalLight){const w=s.directional[p];w.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(S),p++}else if(L.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const w=s.rectArea[T];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(S),d.identity(),f.copy(L.matrixWorld),f.premultiply(S),d.extractRotation(f),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),T++}else if(L.isPointLight){const w=s.point[x];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(S),x++}else if(L.isHemisphereLight){const w=s.hemi[A];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(S),A++}}}return{setup:h,setupView:g,state:s}}function dx(o){const e=new AC(o),a=[],s=[];function c(v){m.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){e.setup(a)}function g(v){e.setupView(a,v)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function RC(o){let e=new WeakMap;function a(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new dx(o),e.set(c,[h])):f>=d.length?(h=new dx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:a,dispose:s}}const CC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wC=`uniform sampler2D shadow_pass;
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
}`;function DC(o,e,a){let s=new Jx;const c=new He,f=new He,d=new tn,h=new $T({depthPacking:fT}),g=new tb,m={},v=a.maxTextureSize,p={[cr]:Wn,[Wn]:cr,[Yi]:Yi},x=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:CC,fragmentShader:wC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new Qr;T.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Li(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ux;let y=this.type;this.render=function(P,B,q){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(or),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const lt=y!==va&&this.type===va,_t=y===va&&this.type!==va;for(let ft=0,G=P.length;ft<G;ft++){const rt=P[ft],j=rt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;c.copy(j.mapSize);const tt=j.getFrameExtents();if(c.multiply(tt),f.copy(j.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/tt.x),c.x=f.x*tt.x,j.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/tt.y),c.y=f.y*tt.y,j.mapSize.y=f.y)),j.map===null||lt===!0||_t===!0){const it=this.type!==va?{minFilter:si,magFilter:si}:{};j.map!==null&&j.map.dispose(),j.map=new Kr(c.x,c.y,it),j.map.texture.name=rt.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const dt=j.getViewportCount();for(let it=0;it<dt;it++){const Pt=j.getViewport(it);d.set(f.x*Pt.x,f.y*Pt.y,f.x*Pt.z,f.y*Pt.w),nt.viewport(d),j.updateMatrices(rt,it),s=j.getFrustum(),w(B,q,j.camera,rt,this.type)}j.isPointLightShadow!==!0&&this.type===va&&U(j,q),j.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,C,V)};function U(P,B){const q=e.update(A);x.defines.VSM_SAMPLES!==P.blurSamples&&(x.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Kr(c.x,c.y)),x.uniforms.shadow_pass.value=P.map.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(B,null,q,x,A,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(B,null,q,M,A,null)}function L(P,B,q,D){let C=null;const V=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)C=V;else if(C=q.isPointLight===!0?g:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const nt=C.uuid,lt=B.uuid;let _t=m[nt];_t===void 0&&(_t={},m[nt]=_t);let ft=_t[lt];ft===void 0&&(ft=C.clone(),_t[lt]=ft,B.addEventListener("dispose",H)),C=ft}if(C.visible=B.visible,C.wireframe=B.wireframe,D===va?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:p[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const nt=o.properties.get(C);nt.light=q}return C}function w(P,B,q,D,C){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===va)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);const lt=e.update(P),_t=P.material;if(Array.isArray(_t)){const ft=lt.groups;for(let G=0,rt=ft.length;G<rt;G++){const j=ft[G],tt=_t[j.materialIndex];if(tt&&tt.visible){const dt=L(P,tt,D,C);P.onBeforeShadow(o,P,B,q,lt,dt,j),o.renderBufferDirect(q,null,lt,dt,P,j),P.onAfterShadow(o,P,B,q,lt,dt,j)}}}else if(_t.visible){const ft=L(P,_t,D,C);P.onBeforeShadow(o,P,B,q,lt,ft,null),o.renderBufferDirect(q,null,lt,ft,P,null),P.onAfterShadow(o,P,B,q,lt,ft,null)}}const nt=P.children;for(let lt=0,_t=nt.length;lt<_t;lt++)w(nt[lt],B,q,D,C)}function H(P){P.target.removeEventListener("dispose",H);for(const q in m){const D=m[q],C=P.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const UC={[Qh]:Jh,[$h]:np,[tp]:ip,[no]:ep,[Jh]:Qh,[np]:$h,[ip]:tp,[ep]:no};function NC(o,e){function a(){let X=!1;const wt=new tn;let Ot=null;const Yt=new tn(0,0,0,0);return{setMask:function(At){Ot!==At&&!X&&(o.colorMask(At,At,At,At),Ot=At)},setLocked:function(At){X=At},setClear:function(At,Mt,Jt,de,Xe){Xe===!0&&(At*=de,Mt*=de,Jt*=de),wt.set(At,Mt,Jt,de),Yt.equals(wt)===!1&&(o.clearColor(At,Mt,Jt,de),Yt.copy(wt))},reset:function(){X=!1,Ot=null,Yt.set(-1,0,0,0)}}}function s(){let X=!1,wt=!1,Ot=null,Yt=null,At=null;return{setReversed:function(Mt){if(wt!==Mt){const Jt=e.get("EXT_clip_control");Mt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),wt=Mt;const de=At;At=null,this.setClear(de)}},getReversed:function(){return wt},setTest:function(Mt){Mt?st(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Mt){Ot!==Mt&&!X&&(o.depthMask(Mt),Ot=Mt)},setFunc:function(Mt){if(wt&&(Mt=UC[Mt]),Yt!==Mt){switch(Mt){case Qh:o.depthFunc(o.NEVER);break;case Jh:o.depthFunc(o.ALWAYS);break;case $h:o.depthFunc(o.LESS);break;case no:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=Mt}},setLocked:function(Mt){X=Mt},setClear:function(Mt){At!==Mt&&(wt&&(Mt=1-Mt),o.clearDepth(Mt),At=Mt)},reset:function(){X=!1,Ot=null,Yt=null,At=null,wt=!1}}}function c(){let X=!1,wt=null,Ot=null,Yt=null,At=null,Mt=null,Jt=null,de=null,Xe=null;return{setTest:function(be){X||(be?st(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(be){wt!==be&&!X&&(o.stencilMask(be),wt=be)},setFunc:function(be,en,pn){(Ot!==be||Yt!==en||At!==pn)&&(o.stencilFunc(be,en,pn),Ot=be,Yt=en,At=pn)},setOp:function(be,en,pn){(Mt!==be||Jt!==en||de!==pn)&&(o.stencilOp(be,en,pn),Mt=be,Jt=en,de=pn)},setLocked:function(be){X=be},setClear:function(be){Xe!==be&&(o.clearStencil(be),Xe=be)},reset:function(){X=!1,wt=null,Ot=null,Yt=null,At=null,Mt=null,Jt=null,de=null,Xe=null}}}const f=new a,d=new s,h=new c,g=new WeakMap,m=new WeakMap;let v={},p={},x=new WeakMap,M=[],T=null,A=!1,S=null,y=null,U=null,L=null,w=null,H=null,P=null,B=new Ye(0,0,0),q=0,D=!1,C=null,V=null,nt=null,lt=null,_t=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,rt=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=rt>=1):j.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=rt>=2);let tt=null,dt={};const it=o.getParameter(o.SCISSOR_BOX),Pt=o.getParameter(o.VIEWPORT),It=new tn().fromArray(it),O=new tn().fromArray(Pt);function ct(X,wt,Ot,Yt){const At=new Uint8Array(4),Mt=o.createTexture();o.bindTexture(X,Mt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Jt=0;Jt<Ot;Jt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(wt+Jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Mt}const K={};K[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),K[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),K[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),st(o.DEPTH_TEST),d.setFunc(no),te(!1),Lt(vv),st(o.CULL_FACE),Me(or);function st(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Tt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function St(X,wt){return p[X]!==wt?(o.bindFramebuffer(X,wt),p[X]=wt,X===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),X===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function bt(X,wt){let Ot=M,Yt=!1;if(X){Ot=x.get(wt),Ot===void 0&&(Ot=[],x.set(wt,Ot));const At=X.textures;if(Ot.length!==At.length||Ot[0]!==o.COLOR_ATTACHMENT0){for(let Mt=0,Jt=At.length;Mt<Jt;Mt++)Ot[Mt]=o.COLOR_ATTACHMENT0+Mt;Ot.length=At.length,Yt=!0}}else Ot[0]!==o.BACK&&(Ot[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(Ot)}function Et(X){return T!==X?(o.useProgram(X),T=X,!0):!1}const jt={[kr]:o.FUNC_ADD,[I1]:o.FUNC_SUBTRACT,[B1]:o.FUNC_REVERSE_SUBTRACT};jt[F1]=o.MIN,jt[H1]=o.MAX;const I={[G1]:o.ZERO,[V1]:o.ONE,[k1]:o.SRC_COLOR,[Zh]:o.SRC_ALPHA,[Z1]:o.SRC_ALPHA_SATURATE,[Y1]:o.DST_COLOR,[q1]:o.DST_ALPHA,[X1]:o.ONE_MINUS_SRC_COLOR,[Kh]:o.ONE_MINUS_SRC_ALPHA,[W1]:o.ONE_MINUS_DST_COLOR,[j1]:o.ONE_MINUS_DST_ALPHA,[K1]:o.CONSTANT_COLOR,[Q1]:o.ONE_MINUS_CONSTANT_COLOR,[J1]:o.CONSTANT_ALPHA,[$1]:o.ONE_MINUS_CONSTANT_ALPHA};function Me(X,wt,Ot,Yt,At,Mt,Jt,de,Xe,be){if(X===or){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(st(o.BLEND),A=!0),X!==P1){if(X!==S||be!==D){if((y!==kr||w!==kr)&&(o.blendEquation(o.FUNC_ADD),y=kr,w=kr),be)switch(X){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xv:o.blendFunc(o.ONE,o.ONE);break;case yv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Sv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case yv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,L=null,H=null,P=null,B.set(0,0,0),q=0,S=X,D=be}return}At=At||wt,Mt=Mt||Ot,Jt=Jt||Yt,(wt!==y||At!==w)&&(o.blendEquationSeparate(jt[wt],jt[At]),y=wt,w=At),(Ot!==U||Yt!==L||Mt!==H||Jt!==P)&&(o.blendFuncSeparate(I[Ot],I[Yt],I[Mt],I[Jt]),U=Ot,L=Yt,H=Mt,P=Jt),(de.equals(B)===!1||Xe!==q)&&(o.blendColor(de.r,de.g,de.b,Xe),B.copy(de),q=Xe),S=X,D=!1}function le(X,wt){X.side===Yi?Tt(o.CULL_FACE):st(o.CULL_FACE);let Ot=X.side===Wn;wt&&(Ot=!Ot),te(Ot),X.blending===to&&X.transparent===!1?Me(or):Me(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),f.setMask(X.colorWrite);const Yt=X.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Vt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Lt(X){X!==L1?(st(o.CULL_FACE),X!==V&&(X===vv?o.cullFace(o.BACK):X===O1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),V=X}function $t(X){X!==nt&&(G&&o.lineWidth(X),nt=X)}function Vt(X,wt,Ot){X?(st(o.POLYGON_OFFSET_FILL),(lt!==wt||_t!==Ot)&&(o.polygonOffset(wt,Ot),lt=wt,_t=Ot)):Tt(o.POLYGON_OFFSET_FILL)}function ce(X){X?st(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function Ie(X){X===void 0&&(X=o.TEXTURE0+ft-1),tt!==X&&(o.activeTexture(X),tt=X)}function Qt(X,wt,Ot){Ot===void 0&&(tt===null?Ot=o.TEXTURE0+ft-1:Ot=tt);let Yt=dt[Ot];Yt===void 0&&(Yt={type:void 0,texture:void 0},dt[Ot]=Yt),(Yt.type!==X||Yt.texture!==wt)&&(tt!==Ot&&(o.activeTexture(Ot),tt=Ot),o.bindTexture(X,wt||K[X]),Yt.type=X,Yt.texture=wt)}function N(){const X=dt[tt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Rt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(X){It.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),It.copy(X))}function ne(X){O.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),O.copy(X))}function Xt(X,wt){let Ot=m.get(wt);Ot===void 0&&(Ot=new WeakMap,m.set(wt,Ot));let Yt=Ot.get(X);Yt===void 0&&(Yt=o.getUniformBlockIndex(wt,X.name),Ot.set(X,Yt))}function Ft(X,wt){const Yt=m.get(wt).get(X);g.get(wt)!==Yt&&(o.uniformBlockBinding(wt,Yt,X.__bindingPointIndex),g.set(wt,Yt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},tt=null,dt={},p={},x=new WeakMap,M=[],T=null,A=!1,S=null,y=null,U=null,L=null,w=null,H=null,P=null,B=new Ye(0,0,0),q=0,D=!1,C=null,V=null,nt=null,lt=null,_t=null,It.set(0,0,o.canvas.width,o.canvas.height),O.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:st,disable:Tt,bindFramebuffer:St,drawBuffers:bt,useProgram:Et,setBlending:Me,setMaterial:le,setFlipSided:te,setCullFace:Lt,setLineWidth:$t,setPolygonOffset:Vt,setScissorTest:ce,activeTexture:Ie,bindTexture:Qt,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:ee,texImage3D:Rt,updateUBOMapping:Xt,uniformBlockBinding:Ft,texStorage2D:Dt,texStorage3D:Wt,texSubImage2D:mt,texSubImage3D:yt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Bt,scissor:Ut,viewport:ne,reset:he}}function LC(o,e,a,s,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,E){return M?new OffscreenCanvas(N,E):_l("canvas")}function A(N,E,J){let mt=1;const yt=Qt(N);if((yt.width>J||yt.height>J)&&(mt=J/Math.max(yt.width,yt.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(mt*yt.width),Bt=Math.floor(mt*yt.height);p===void 0&&(p=T(gt,Bt));const Dt=E?T(gt,Bt):p;return Dt.width=gt,Dt.height=Bt,Dt.getContext("2d").drawImage(N,0,0,gt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+Bt+")."),Dt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,E,J,mt,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=E;if(E===o.RED&&(J===o.FLOAT&&(gt=o.R32F),J===o.HALF_FLOAT&&(gt=o.R16F),J===o.UNSIGNED_BYTE&&(gt=o.R8)),E===o.RED_INTEGER&&(J===o.UNSIGNED_BYTE&&(gt=o.R8UI),J===o.UNSIGNED_SHORT&&(gt=o.R16UI),J===o.UNSIGNED_INT&&(gt=o.R32UI),J===o.BYTE&&(gt=o.R8I),J===o.SHORT&&(gt=o.R16I),J===o.INT&&(gt=o.R32I)),E===o.RG&&(J===o.FLOAT&&(gt=o.RG32F),J===o.HALF_FLOAT&&(gt=o.RG16F),J===o.UNSIGNED_BYTE&&(gt=o.RG8)),E===o.RG_INTEGER&&(J===o.UNSIGNED_BYTE&&(gt=o.RG8UI),J===o.UNSIGNED_SHORT&&(gt=o.RG16UI),J===o.UNSIGNED_INT&&(gt=o.RG32UI),J===o.BYTE&&(gt=o.RG8I),J===o.SHORT&&(gt=o.RG16I),J===o.INT&&(gt=o.RG32I)),E===o.RGB_INTEGER&&(J===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),J===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),J===o.UNSIGNED_INT&&(gt=o.RGB32UI),J===o.BYTE&&(gt=o.RGB8I),J===o.SHORT&&(gt=o.RGB16I),J===o.INT&&(gt=o.RGB32I)),E===o.RGBA_INTEGER&&(J===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),J===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),J===o.UNSIGNED_INT&&(gt=o.RGBA32UI),J===o.BYTE&&(gt=o.RGBA8I),J===o.SHORT&&(gt=o.RGBA16I),J===o.INT&&(gt=o.RGBA32I)),E===o.RGB&&(J===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),J===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),E===o.RGBA){const Bt=yt?bu:Le.getTransfer(mt);J===o.FLOAT&&(gt=o.RGBA32F),J===o.HALF_FLOAT&&(gt=o.RGBA16F),J===o.UNSIGNED_BYTE&&(gt=Bt===je?o.SRGB8_ALPHA8:o.RGBA8),J===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),J===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function w(N,E){let J;return N?E===null||E===Zr||E===pl?J=o.DEPTH24_STENCIL8:E===xa?J=o.DEPTH32F_STENCIL8:E===hl&&(J=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zr||E===pl?J=o.DEPTH_COMPONENT24:E===xa?J=o.DEPTH_COMPONENT32F:E===hl&&(J=o.DEPTH_COMPONENT16),J}function H(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==Ui?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function P(N){const E=N.target;E.removeEventListener("dispose",P),q(E),E.isVideoTexture&&v.delete(E)}function B(N){const E=N.target;E.removeEventListener("dispose",B),C(E)}function q(N){const E=s.get(N);if(E.__webglInit===void 0)return;const J=N.source,mt=x.get(J);if(mt){const yt=mt[E.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(N),Object.keys(mt).length===0&&x.delete(J)}s.remove(N)}function D(N){const E=s.get(N);o.deleteTexture(E.__webglTexture);const J=N.source,mt=x.get(J);delete mt[E.__cacheKey],d.memory.textures--}function C(N){const E=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let yt=0;yt<E.__webglFramebuffer[mt].length;yt++)o.deleteFramebuffer(E.__webglFramebuffer[mt][yt]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const J=N.textures;for(let mt=0,yt=J.length;mt<yt;mt++){const gt=s.get(J[mt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove(J[mt])}s.remove(N)}let V=0;function nt(){V=0}function lt(){const N=V;return N>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+c.maxTextures),V+=1,N}function _t(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function ft(N,E){const J=s.get(N);if(N.isVideoTexture&&ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,N,E);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,J.__webglTexture,o.TEXTURE0+E)}function G(N,E){const J=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){K(J,N,E);return}a.bindTexture(o.TEXTURE_2D_ARRAY,J.__webglTexture,o.TEXTURE0+E)}function rt(N,E){const J=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){K(J,N,E);return}a.bindTexture(o.TEXTURE_3D,J.__webglTexture,o.TEXTURE0+E)}function j(N,E){const J=s.get(N);if(N.version>0&&J.__version!==N.version){st(J,N,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture,o.TEXTURE0+E)}const tt={[dl]:o.REPEAT,[qr]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},dt={[si]:o.NEAREST,[cT]:o.NEAREST_MIPMAP_NEAREST,[Kc]:o.NEAREST_MIPMAP_LINEAR,[Ui]:o.LINEAR,[dh]:o.LINEAR_MIPMAP_NEAREST,[jr]:o.LINEAR_MIPMAP_LINEAR},it={[pT]:o.NEVER,[yT]:o.ALWAYS,[mT]:o.LESS,[Gx]:o.LEQUAL,[gT]:o.EQUAL,[xT]:o.GEQUAL,[_T]:o.GREATER,[vT]:o.NOTEQUAL};function Pt(N,E){if(E.type===xa&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ui||E.magFilter===dh||E.magFilter===Kc||E.magFilter===jr||E.minFilter===Ui||E.minFilter===dh||E.minFilter===Kc||E.minFilter===jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,tt[E.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,tt[E.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,tt[E.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,dt[E.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==Kc&&E.minFilter!==jr||E.type===xa&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function It(N,E){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",P));const mt=E.source;let yt=x.get(mt);yt===void 0&&(yt={},x.set(mt,yt));const gt=_t(E);if(gt!==N.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,J=!0),yt[gt].usedTimes++;const Bt=yt[N.__cacheKey];Bt!==void 0&&(yt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&D(E)),N.__cacheKey=gt,N.__webglTexture=yt[gt].texture}return J}function O(N,E,J){return Math.floor(Math.floor(N/J)/E)}function ct(N,E,J,mt){const gt=N.updateRanges;if(gt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,J,mt,E.data);else{gt.sort((Rt,Ut)=>Rt.start-Ut.start);let Bt=0;for(let Rt=1;Rt<gt.length;Rt++){const Ut=gt[Bt],ne=gt[Rt],Xt=Ut.start+Ut.count,Ft=O(ne.start,E.width,4),he=O(Ut.start,E.width,4);ne.start<=Xt+1&&Ft===he&&O(ne.start+ne.count-1,E.width,4)===Ft?Ut.count=Math.max(Ut.count,ne.start+ne.count-Ut.start):(++Bt,gt[Bt]=ne)}gt.length=Bt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Wt=o.getParameter(o.UNPACK_SKIP_PIXELS),ee=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){const ne=gt[Rt],Xt=Math.floor(ne.start/4),Ft=Math.ceil(ne.count/4),he=Xt%E.width,X=Math.floor(Xt/E.width),wt=Ft,Ot=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),a.texSubImage2D(o.TEXTURE_2D,0,he,X,wt,Ot,J,mt,E.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ee)}}function K(N,E,J){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const yt=It(N,E),gt=E.source;a.bindTexture(mt,N.__webglTexture,o.TEXTURE0+J);const Bt=s.get(gt);if(gt.version!==Bt.__version||yt===!0){a.activeTexture(o.TEXTURE0+J);const Dt=Le.getPrimaries(Le.workingColorSpace),Wt=E.colorSpace===ar?null:Le.getPrimaries(E.colorSpace),ee=E.colorSpace===ar||Dt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Rt=A(E.image,!1,c.maxTextureSize);Rt=Ie(E,Rt);const Ut=f.convert(E.format,E.colorSpace),ne=f.convert(E.type);let Xt=L(E.internalFormat,Ut,ne,E.colorSpace,E.isVideoTexture);Pt(mt,E);let Ft;const he=E.mipmaps,X=E.isVideoTexture!==!0,wt=Bt.__version===void 0||yt===!0,Ot=gt.dataReady,Yt=H(E,Rt);if(E.isDepthTexture)Xt=w(E.format===gl,E.type),wt&&(X?a.texStorage2D(o.TEXTURE_2D,1,Xt,Rt.width,Rt.height):a.texImage2D(o.TEXTURE_2D,0,Xt,Rt.width,Rt.height,0,Ut,ne,null));else if(E.isDataTexture)if(he.length>0){X&&wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Xt,he[0].width,he[0].height);for(let At=0,Mt=he.length;At<Mt;At++)Ft=he[At],X?Ot&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Ut,ne,Ft.data):a.texImage2D(o.TEXTURE_2D,At,Xt,Ft.width,Ft.height,0,Ut,ne,Ft.data);E.generateMipmaps=!1}else X?(wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Xt,Rt.width,Rt.height),Ot&&ct(E,Rt,Ut,ne)):a.texImage2D(o.TEXTURE_2D,0,Xt,Rt.width,Rt.height,0,Ut,ne,Rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Xt,he[0].width,he[0].height,Rt.depth);for(let At=0,Mt=he.length;At<Mt;At++)if(Ft=he[At],E.format!==Ni)if(Ut!==null)if(X){if(Ot)if(E.layerUpdates.size>0){const Jt=Vv(Ft.width,Ft.height,E.format,E.type);for(const de of E.layerUpdates){const Xe=Ft.data.subarray(de*Jt/Ft.data.BYTES_PER_ELEMENT,(de+1)*Jt/Ft.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,de,Ft.width,Ft.height,1,Ut,Xe)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,Rt.depth,Ut,Ft.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,Xt,Ft.width,Ft.height,Rt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ot&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Ft.width,Ft.height,Rt.depth,Ut,ne,Ft.data):a.texImage3D(o.TEXTURE_2D_ARRAY,At,Xt,Ft.width,Ft.height,Rt.depth,0,Ut,ne,Ft.data)}else{X&&wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Xt,he[0].width,he[0].height);for(let At=0,Mt=he.length;At<Mt;At++)Ft=he[At],E.format!==Ni?Ut!==null?X?Ot&&a.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Ut,Ft.data):a.compressedTexImage2D(o.TEXTURE_2D,At,Xt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ot&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,Ft.width,Ft.height,Ut,ne,Ft.data):a.texImage2D(o.TEXTURE_2D,At,Xt,Ft.width,Ft.height,0,Ut,ne,Ft.data)}else if(E.isDataArrayTexture)if(X){if(wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Xt,Rt.width,Rt.height,Rt.depth),Ot)if(E.layerUpdates.size>0){const At=Vv(Rt.width,Rt.height,E.format,E.type);for(const Mt of E.layerUpdates){const Jt=Rt.data.subarray(Mt*At/Rt.data.BYTES_PER_ELEMENT,(Mt+1)*At/Rt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,Rt.width,Rt.height,1,Ut,ne,Jt)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ut,ne,Rt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Xt,Rt.width,Rt.height,Rt.depth,0,Ut,ne,Rt.data);else if(E.isData3DTexture)X?(wt&&a.texStorage3D(o.TEXTURE_3D,Yt,Xt,Rt.width,Rt.height,Rt.depth),Ot&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ut,ne,Rt.data)):a.texImage3D(o.TEXTURE_3D,0,Xt,Rt.width,Rt.height,Rt.depth,0,Ut,ne,Rt.data);else if(E.isFramebufferTexture){if(wt)if(X)a.texStorage2D(o.TEXTURE_2D,Yt,Xt,Rt.width,Rt.height);else{let At=Rt.width,Mt=Rt.height;for(let Jt=0;Jt<Yt;Jt++)a.texImage2D(o.TEXTURE_2D,Jt,Xt,At,Mt,0,Ut,ne,null),At>>=1,Mt>>=1}}else if(he.length>0){if(X&&wt){const At=Qt(he[0]);a.texStorage2D(o.TEXTURE_2D,Yt,Xt,At.width,At.height)}for(let At=0,Mt=he.length;At<Mt;At++)Ft=he[At],X?Ot&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,Ut,ne,Ft):a.texImage2D(o.TEXTURE_2D,At,Xt,Ut,ne,Ft);E.generateMipmaps=!1}else if(X){if(wt){const At=Qt(Rt);a.texStorage2D(o.TEXTURE_2D,Yt,Xt,At.width,At.height)}Ot&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ut,ne,Rt)}else a.texImage2D(o.TEXTURE_2D,0,Xt,Ut,ne,Rt);S(E)&&y(mt),Bt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function st(N,E,J){if(E.image.length!==6)return;const mt=It(N,E),yt=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+J);const gt=s.get(yt);if(yt.version!==gt.__version||mt===!0){a.activeTexture(o.TEXTURE0+J);const Bt=Le.getPrimaries(Le.workingColorSpace),Dt=E.colorSpace===ar?null:Le.getPrimaries(E.colorSpace),Wt=E.colorSpace===ar||Bt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const ee=E.isCompressedTexture||E.image[0].isCompressedTexture,Rt=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let Mt=0;Mt<6;Mt++)!ee&&!Rt?Ut[Mt]=A(E.image[Mt],!0,c.maxCubemapSize):Ut[Mt]=Rt?E.image[Mt].image:E.image[Mt],Ut[Mt]=Ie(E,Ut[Mt]);const ne=Ut[0],Xt=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),he=L(E.internalFormat,Xt,Ft,E.colorSpace),X=E.isVideoTexture!==!0,wt=gt.__version===void 0||mt===!0,Ot=yt.dataReady;let Yt=H(E,ne);Pt(o.TEXTURE_CUBE_MAP,E);let At;if(ee){X&&wt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,ne.width,ne.height);for(let Mt=0;Mt<6;Mt++){At=Ut[Mt].mipmaps;for(let Jt=0;Jt<At.length;Jt++){const de=At[Jt];E.format!==Ni?Xt!==null?X?Ot&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,de.width,de.height,Xt,de.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,he,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,0,0,de.width,de.height,Xt,Ft,de.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt,he,de.width,de.height,0,Xt,Ft,de.data)}}}else{if(At=E.mipmaps,X&&wt){At.length>0&&Yt++;const Mt=Qt(Ut[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Rt){X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ut[Mt].width,Ut[Mt].height,Xt,Ft,Ut[Mt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Ut[Mt].width,Ut[Mt].height,0,Xt,Ft,Ut[Mt].data);for(let Jt=0;Jt<At.length;Jt++){const Xe=At[Jt].image[Mt].image;X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,Xe.width,Xe.height,Xt,Ft,Xe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,he,Xe.width,Xe.height,0,Xt,Ft,Xe.data)}}else{X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Xt,Ft,Ut[Mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Xt,Ft,Ut[Mt]);for(let Jt=0;Jt<At.length;Jt++){const de=At[Jt];X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,0,0,Xt,Ft,de.image[Mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Jt+1,he,Xt,Ft,de.image[Mt])}}}S(E)&&y(o.TEXTURE_CUBE_MAP),gt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Tt(N,E,J,mt,yt,gt){const Bt=f.convert(J.format,J.colorSpace),Dt=f.convert(J.type),Wt=L(J.internalFormat,Bt,Dt,J.colorSpace),ee=s.get(E),Rt=s.get(J);if(Rt.__renderTarget=E,!ee.__hasExternalTextures){const Ut=Math.max(1,E.width>>gt),ne=Math.max(1,E.height>>gt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,gt,Wt,Ut,ne,E.depth,0,Bt,Dt,null):a.texImage2D(yt,gt,Wt,Ut,ne,0,Bt,Dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Vt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,yt,Rt.__webglTexture,0,$t(E)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,yt,Rt.__webglTexture,gt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function St(N,E,J){if(o.bindRenderbuffer(o.RENDERBUFFER,N),E.depthBuffer){const mt=E.depthTexture,yt=mt&&mt.isDepthTexture?mt.type:null,gt=w(E.stencilBuffer,yt),Bt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=$t(E);Vt(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,gt,E.width,E.height):J?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,gt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,gt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,N)}else{const mt=E.textures;for(let yt=0;yt<mt.length;yt++){const gt=mt[yt],Bt=f.convert(gt.format,gt.colorSpace),Dt=f.convert(gt.type),Wt=L(gt.internalFormat,Bt,Dt,gt.colorSpace),ee=$t(E);J&&Vt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Wt,E.width,E.height):Vt(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Wt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ft(E.depthTexture,0);const yt=mt.__webglTexture,gt=$t(E);if(E.depthTexture.format===ml)Vt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(E.depthTexture.format===gl)Vt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Et(N){const E=s.get(N),J=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const yt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",yt)};mt.addEventListener("dispose",yt),E.__depthDisposeCallback=yt}E.__boundDepthTexture=mt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const mt=N.texture.mipmaps;mt&&mt.length>0?bt(E.__webglFramebuffer[0],N):bt(E.__webglFramebuffer,N)}else if(J){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),St(E.__webglDepthbuffer[mt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}else{const mt=N.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),St(E.__webglDepthbuffer,N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(N,E,J){const mt=s.get(N);E!==void 0&&Tt(mt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),J!==void 0&&Et(N)}function I(N){const E=N.texture,J=s.get(N),mt=s.get(E);N.addEventListener("dispose",B);const yt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,Bt=yt.length>1;if(Bt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,d.memory.textures++),gt){J.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<E.mipmaps.length;Wt++)J.__webglFramebuffer[Dt][Wt]=o.createFramebuffer()}else J.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)J.__webglFramebuffer[Dt]=o.createFramebuffer()}else J.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let Dt=0,Wt=yt.length;Dt<Wt;Dt++){const ee=s.get(yt[Dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Vt(N)===!1){J.__webglMultisampledFramebuffer=o.createFramebuffer(),J.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Dt=0;Dt<yt.length;Dt++){const Wt=yt[Dt];J.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,J.__webglColorRenderbuffer[Dt]);const ee=f.convert(Wt.format,Wt.colorSpace),Rt=f.convert(Wt.type),Ut=L(Wt.internalFormat,ee,Rt,Wt.colorSpace,N.isXRRenderTarget===!0),ne=$t(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Ut,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,J.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=o.createRenderbuffer(),St(J.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Pt(o.TEXTURE_CUBE_MAP,E);for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)Tt(J.__webglFramebuffer[Dt][Wt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else Tt(J.__webglFramebuffer[Dt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);S(E)&&y(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Bt){for(let Dt=0,Wt=yt.length;Dt<Wt;Dt++){const ee=yt[Dt],Rt=s.get(ee);let Ut=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ut,Rt.__webglTexture),Pt(Ut,ee),Tt(J.__webglFramebuffer,N,ee,o.COLOR_ATTACHMENT0+Dt,Ut,0),S(ee)&&y(Ut)}a.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Dt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Dt,mt.__webglTexture),Pt(Dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)Tt(J.__webglFramebuffer[Wt],N,E,o.COLOR_ATTACHMENT0,Dt,Wt);else Tt(J.__webglFramebuffer,N,E,o.COLOR_ATTACHMENT0,Dt,0);S(E)&&y(Dt),a.unbindTexture()}N.depthBuffer&&Et(N)}function Me(N){const E=N.textures;for(let J=0,mt=E.length;J<mt;J++){const yt=E[J];if(S(yt)){const gt=U(N),Bt=s.get(yt).__webglTexture;a.bindTexture(gt,Bt),y(gt),a.unbindTexture()}}}const le=[],te=[];function Lt(N){if(N.samples>0){if(Vt(N)===!1){const E=N.textures,J=N.width,mt=N.height;let yt=o.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(N),Dt=E.length>1;if(Dt)for(let ee=0;ee<E.length;ee++)a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Wt=N.texture.mipmaps;Wt&&Wt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ee=0;ee<E.length;ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[ee]);const Rt=s.get(E[ee]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,J,mt,0,0,J,mt,yt,o.NEAREST),g===!0&&(le.length=0,te.length=0,le.push(o.COLOR_ATTACHMENT0+ee),N.depthBuffer&&N.resolveDepthBuffer===!1&&(le.push(gt),te.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,te)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,le))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let ee=0;ee<E.length;ee++){a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[ee]);const Rt=s.get(E[ee]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,Rt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const E=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function $t(N){return Math.min(c.maxSamples,N.samples)}function Vt(N){const E=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ce(N){const E=d.render.frame;v.get(N)!==E&&(v.set(N,E),N.update())}function Ie(N,E){const J=N.colorSpace,mt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==ro&&J!==ar&&(Le.getTransfer(J)===je?(mt!==Ni||yt!==Sa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=nt,this.setTexture2D=ft,this.setTexture2DArray=G,this.setTexture3D=rt,this.setTextureCube=j,this.rebindTextures=jt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Vt}function OC(o,e){function a(s,c=ar){let f;const d=Le.getTransfer(c);if(s===Sa)return o.UNSIGNED_BYTE;if(s===kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Xp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Px)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Ix)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Ox)return o.BYTE;if(s===zx)return o.SHORT;if(s===hl)return o.UNSIGNED_SHORT;if(s===Vp)return o.INT;if(s===Zr)return o.UNSIGNED_INT;if(s===xa)return o.FLOAT;if(s===Sl)return o.HALF_FLOAT;if(s===Bx)return o.ALPHA;if(s===Fx)return o.RGB;if(s===Ni)return o.RGBA;if(s===ml)return o.DEPTH_COMPONENT;if(s===gl)return o.DEPTH_STENCIL;if(s===qp)return o.RED;if(s===jp)return o.RED_INTEGER;if(s===Hx)return o.RG;if(s===Yp)return o.RG_INTEGER;if(s===Wp)return o.RGBA_INTEGER;if(s===vu||s===xu||s===yu||s===Su)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===vu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Su)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===vu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Su)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===op||s===lp||s===cp||s===up)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fp||s===dp||s===hp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===fp||s===dp)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===hp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===pp||s===mp||s===gp||s===_p||s===vp||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===pp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_p)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===bp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cp||s===wp||s===Dp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Cp)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Up||s===Np||s===Lp||s===Op)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Up)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Np)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Op)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const zC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PC=`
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

}`;class IC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){const s=new ty(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,s=new Ki({vertexShader:zC,fragmentShader:PC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Li(new lo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BC extends oo{constructor(e,a){super();const s=this;let c=null,f=1,d=null,h="local-floor",g=1,m=null,v=null,p=null,x=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",S=new IC,y={},U=a.getContextAttributes();let L=null,w=null;const H=[],P=[],B=new He;let q=null;const D=new wi;D.viewport=new tn;const C=new wi;C.viewport=new tn;const V=[D,C],nt=new rb;let lt=null,_t=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=H[K];return st===void 0&&(st=new zh,H[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=H[K];return st===void 0&&(st=new zh,H[K]=st),st.getGripSpace()},this.getHand=function(K){let st=H[K];return st===void 0&&(st=new zh,H[K]=st),st.getHandSpace()};function ft(K){const st=P.indexOf(K.inputSource);if(st===-1)return;const Tt=H[st];Tt!==void 0&&(Tt.update(K.inputSource,K.frame,m||d),Tt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){c.removeEventListener("select",ft),c.removeEventListener("selectstart",ft),c.removeEventListener("selectend",ft),c.removeEventListener("squeeze",ft),c.removeEventListener("squeezestart",ft),c.removeEventListener("squeezeend",ft),c.removeEventListener("end",G),c.removeEventListener("inputsourceschange",rt);for(let K=0;K<H.length;K++){const st=P[K];st!==null&&(P[K]=null,H[K].disconnect(st))}lt=null,_t=null,S.reset();for(const K in y)delete y[K];e.setRenderTarget(L),M=null,x=null,p=null,c=null,w=null,ct.stop(),s.isPresenting=!1,e.setPixelRatio(q),e.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){f=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(c,a)),p},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(K){if(c=K,c!==null){if(L=e.getRenderTarget(),c.addEventListener("select",ft),c.addEventListener("selectstart",ft),c.addEventListener("selectend",ft),c.addEventListener("squeeze",ft),c.addEventListener("squeezestart",ft),c.addEventListener("squeezeend",ft),c.addEventListener("end",G),c.addEventListener("inputsourceschange",rt),U.xrCompatible!==!0&&await a.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(B),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,St=null,bt=null;U.depth&&(bt=U.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Tt=U.stencil?gl:ml,St=U.stencil?pl:Zr);const Et={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(Et),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),w=new Kr(x.textureWidth,x.textureHeight,{format:Ni,type:Sa,depthTexture:new $x(x.textureWidth,x.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Tt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,Tt),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),w=new Kr(M.framebufferWidth,M.framebufferHeight,{format:Ni,type:Sa,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await c.requestReferenceSpace(h),ct.setContext(c),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function rt(K){for(let st=0;st<K.removed.length;st++){const Tt=K.removed[st],St=P.indexOf(Tt);St>=0&&(P[St]=null,H[St].disconnect(Tt))}for(let st=0;st<K.added.length;st++){const Tt=K.added[st];let St=P.indexOf(Tt);if(St===-1){for(let Et=0;Et<H.length;Et++)if(Et>=P.length){P.push(Tt),St=Et;break}else if(P[Et]===null){P[Et]=Tt,St=Et;break}if(St===-1)break}const bt=H[St];bt&&bt.connect(Tt)}}const j=new ut,tt=new ut;function dt(K,st,Tt){j.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(Tt.matrixWorld);const St=j.distanceTo(tt),bt=st.projectionMatrix.elements,Et=Tt.projectionMatrix.elements,jt=bt[14]/(bt[10]-1),I=bt[14]/(bt[10]+1),Me=(bt[9]+1)/bt[5],le=(bt[9]-1)/bt[5],te=(bt[8]-1)/bt[0],Lt=(Et[8]+1)/Et[0],$t=jt*te,Vt=jt*Lt,ce=St/(-te+Lt),Ie=ce*-te;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ie),K.translateZ(ce),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Qt=jt+ce,N=I+ce,E=$t-Ie,J=Vt+(St-Ie),mt=Me*I/N*Qt,yt=le*I/N*Qt;K.projectionMatrix.makePerspective(E,J,mt,yt,Qt,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function it(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(c===null)return;let st=K.near,Tt=K.far;S.texture!==null&&(S.depthNear>0&&(st=S.depthNear),S.depthFar>0&&(Tt=S.depthFar)),nt.near=C.near=D.near=st,nt.far=C.far=D.far=Tt,(lt!==nt.near||_t!==nt.far)&&(c.updateRenderState({depthNear:nt.near,depthFar:nt.far}),lt=nt.near,_t=nt.far),nt.layers.mask=K.layers.mask|6,D.layers.mask=nt.layers.mask&3,C.layers.mask=nt.layers.mask&5;const St=K.parent,bt=nt.cameras;it(nt,St);for(let Et=0;Et<bt.length;Et++)it(bt[Et],St);bt.length===2?dt(nt,D,C):nt.projectionMatrix.copy(D.projectionMatrix),Pt(K,nt,St)};function Pt(K,st,Tt){Tt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=zp*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(x===null&&M===null))return g},this.setFoveation=function(K){g=K,x!==null&&(x.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(nt)},this.getCameraTexture=function(K){return y[K]};let It=null;function O(K,st){if(v=st.getViewerPose(m||d),T=st,v!==null){const Tt=v.views;M!==null&&(e.setRenderTargetFramebuffer(w,M.framebuffer),e.setRenderTarget(w));let St=!1;Tt.length!==nt.cameras.length&&(nt.cameras.length=0,St=!0);for(let I=0;I<Tt.length;I++){const Me=Tt[I];let le=null;if(M!==null)le=M.getViewport(Me);else{const Lt=p.getViewSubImage(x,Me);le=Lt.viewport,I===0&&(e.setRenderTargetTextures(w,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(w))}let te=V[I];te===void 0&&(te=new wi,te.layers.enable(I),te.viewport=new tn,V[I]=te),te.matrix.fromArray(Me.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Me.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(le.x,le.y,le.width,le.height),I===0&&(nt.matrix.copy(te.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),St===!0&&nt.cameras.push(te)}const bt=c.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&A){p=s.getBinding();const I=p.getDepthInformation(Tt[0]);I&&I.isValid&&I.texture&&S.init(I,c.renderState)}if(bt&&bt.includes("camera-access")&&A){e.state.unbindTexture(),p=s.getBinding();for(let I=0;I<Tt.length;I++){const Me=Tt[I].camera;if(Me){let le=y[Me];le||(le=new ty,y[Me]=le);const te=p.getCameraImage(Me);le.sourceTexture=te}}}}for(let Tt=0;Tt<H.length;Tt++){const St=P[Tt],bt=H[Tt];St!==null&&bt!==void 0&&bt.update(St,st,m||d)}It&&It(K,st),st.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:st}),T=null}const ct=new ny;ct.setAnimationLoop(O),this.setAnimationLoop=function(K){It=K},this.dispose=function(){}}}const Fr=new Ma,FC=new _n;function HC(o,e){function a(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Zx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,U,L,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),p(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,w)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),A(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?g(S,y,U,L):y.isSpriteMaterial?m(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,a(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Wn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,a(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Wn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,a(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,a(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,a(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const U=e.get(y),L=U.envMap,w=U.envMapRotation;L&&(S.envMap.value=L,Fr.copy(w),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),S.envMapRotation.value.setFromMatrix4(FC.makeRotationFromEuler(Fr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,a(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,a(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function g(S,y,U,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*U,S.scale.value=L*.5,y.map&&(S.map.value=y.map,a(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function p(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,a(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,a(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,U){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,a(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,a(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,a(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,a(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,a(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,a(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,a(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,a(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,a(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,a(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,a(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,a(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function A(S,y){const U=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function GC(o,e,a,s){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(U,L){const w=L.program;s.uniformBlockBinding(U,w)}function m(U,L){let w=c[U.id];w===void 0&&(T(U),w=v(U),c[U.id]=w,U.addEventListener("dispose",S));const H=L.program;s.updateUBOMapping(U,H);const P=e.render.frame;f[U.id]!==P&&(x(U),f[U.id]=P)}function v(U){const L=p();U.__bindingPointIndex=L;const w=o.createBuffer(),H=U.__size,P=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,H,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function p(){for(let U=0;U<h;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const L=c[U.id],w=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let P=0,B=w.length;P<B;P++){const q=Array.isArray(w[P])?w[P]:[w[P]];for(let D=0,C=q.length;D<C;D++){const V=q[D];if(M(V,P,D,H)===!0){const nt=V.__offset,lt=Array.isArray(V.value)?V.value:[V.value];let _t=0;for(let ft=0;ft<lt.length;ft++){const G=lt[ft],rt=A(G);typeof G=="number"||typeof G=="boolean"?(V.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,nt+_t,V.__data)):G.isMatrix3?(V.__data[0]=G.elements[0],V.__data[1]=G.elements[1],V.__data[2]=G.elements[2],V.__data[3]=0,V.__data[4]=G.elements[3],V.__data[5]=G.elements[4],V.__data[6]=G.elements[5],V.__data[7]=0,V.__data[8]=G.elements[6],V.__data[9]=G.elements[7],V.__data[10]=G.elements[8],V.__data[11]=0):(G.toArray(V.__data,_t),_t+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,L,w,H){const P=U.value,B=L+"_"+w;if(H[B]===void 0)return typeof P=="number"||typeof P=="boolean"?H[B]=P:H[B]=P.clone(),!0;{const q=H[B];if(typeof P=="number"||typeof P=="boolean"){if(q!==P)return H[B]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function T(U){const L=U.uniforms;let w=0;const H=16;for(let B=0,q=L.length;B<q;B++){const D=Array.isArray(L[B])?L[B]:[L[B]];for(let C=0,V=D.length;C<V;C++){const nt=D[C],lt=Array.isArray(nt.value)?nt.value:[nt.value];for(let _t=0,ft=lt.length;_t<ft;_t++){const G=lt[_t],rt=A(G),j=w%H,tt=j%rt.boundary,dt=j+tt;w+=tt,dt!==0&&H-dt<rt.storage&&(w+=H-dt),nt.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=w,w+=rt.storage}}}const P=w%H;return P>0&&(w+=H-P),U.__size=w,U.__cache={},this}function A(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function S(U){const L=U.target;L.removeEventListener("dispose",S);const w=d.indexOf(L.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(c[L.id]),delete c[L.id],delete f[L.id]}function y(){for(const U in c)o.deleteBuffer(c[U]);d=[],c={},f={}}return{bind:g,update:m,dispose:y}}class VC{constructor(e={}){const{canvas:a=MT(),context:s=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const T=new Uint32Array(4),A=new Int32Array(4);let S=null,y=null;const U=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let H=!1;this._outputColorSpace=xi;let P=0,B=0,q=null,D=-1,C=null;const V=new tn,nt=new tn;let lt=null;const _t=new Ye(0);let ft=0,G=a.width,rt=a.height,j=1,tt=null,dt=null;const it=new tn(0,0,G,rt),Pt=new tn(0,0,G,rt);let It=!1;const O=new Jx;let ct=!1,K=!1;const st=new _n,Tt=new ut,St=new tn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function jt(){return q===null?j:1}let I=s;function Me(R,Q){return a.getContext(R,Q)}try{const R={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Gp}`),a.addEventListener("webglcontextlost",Ot,!1),a.addEventListener("webglcontextrestored",Yt,!1),a.addEventListener("webglcontextcreationerror",At,!1),I===null){const Q="webgl2";if(I=Me(Q,R),I===null)throw Me(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let le,te,Lt,$t,Vt,ce,Ie,Qt,N,E,J,mt,yt,gt,Bt,Dt,Wt,ee,Rt,Ut,ne,Xt,Ft,he;function X(){le=new J2(I),le.init(),Xt=new OC(I,le),te=new q2(I,le,e,Xt),Lt=new NC(I,le),te.reversedDepthBuffer&&x&&Lt.buffers.depth.setReversed(!0),$t=new eR(I),Vt=new xC,ce=new LC(I,le,Lt,Vt,te,Xt,$t),Ie=new Y2(w),Qt=new Q2(w),N=new ob(I),Ft=new k2(I,N),E=new $2(I,N,$t,Ft),J=new iR(I,E,N,$t),Rt=new nR(I,te,ce),Dt=new j2(Vt),mt=new vC(w,Ie,Qt,le,te,Ft,Dt),yt=new HC(w,Vt),gt=new SC,Bt=new RC(le),ee=new V2(w,Ie,Qt,Lt,J,M,g),Wt=new DC(w,J,te),he=new GC(I,$t,te,Lt),Ut=new X2(I,le,$t),ne=new tR(I,le,$t),$t.programs=mt.programs,w.capabilities=te,w.extensions=le,w.properties=Vt,w.renderLists=gt,w.shadowMap=Wt,w.state=Lt,w.info=$t}X();const wt=new BC(w,I);this.xr=wt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(G,rt,!1))},this.getSize=function(R){return R.set(G,rt)},this.setSize=function(R,Q,ht=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,rt=Q,a.width=Math.floor(R*j),a.height=Math.floor(Q*j),ht===!0&&(a.style.width=R+"px",a.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(G*j,rt*j).floor()},this.setDrawingBufferSize=function(R,Q,ht){G=R,rt=Q,j=ht,a.width=Math.floor(R*ht),a.height=Math.floor(Q*ht),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,Q,ht,pt){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,Q,ht,pt),Lt.viewport(V.copy(it).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,Q,ht,pt){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,Q,ht,pt),Lt.scissor(nt.copy(Pt).multiplyScalar(j).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){Lt.setScissorTest(It=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,ht=!0){let pt=0;if(R){let $=!1;if(q!==null){const Ct=q.texture.format;$=Ct===Wp||Ct===Yp||Ct===jp}if($){const Ct=q.texture.type,Ht=Ct===Sa||Ct===Zr||Ct===hl||Ct===pl||Ct===kp||Ct===Xp,kt=ee.getClearColor(),Nt=ee.getClearAlpha(),Zt=kt.r,oe=kt.g,re=kt.b;Ht?(T[0]=Zt,T[1]=oe,T[2]=re,T[3]=Nt,I.clearBufferuiv(I.COLOR,0,T)):(A[0]=Zt,A[1]=oe,A[2]=re,A[3]=Nt,I.clearBufferiv(I.COLOR,0,A))}else pt|=I.COLOR_BUFFER_BIT}Q&&(pt|=I.DEPTH_BUFFER_BIT),ht&&(pt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Ot,!1),a.removeEventListener("webglcontextrestored",Yt,!1),a.removeEventListener("webglcontextcreationerror",At,!1),ee.dispose(),gt.dispose(),Bt.dispose(),Vt.dispose(),Ie.dispose(),Qt.dispose(),J.dispose(),Ft.dispose(),he.dispose(),mt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pn),wt.removeEventListener("sessionend",Dn),Qi.stop()};function Ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const R=$t.autoReset,Q=Wt.enabled,ht=Wt.autoUpdate,pt=Wt.needsUpdate,$=Wt.type;X(),$t.autoReset=R,Wt.enabled=Q,Wt.autoUpdate=ht,Wt.needsUpdate=pt,Wt.type=$}function At(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Mt(R){const Q=R.target;Q.removeEventListener("dispose",Mt),Jt(Q)}function Jt(R){de(R),Vt.remove(R)}function de(R){const Q=Vt.get(R).programs;Q!==void 0&&(Q.forEach(function(ht){mt.releaseProgram(ht)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ht,pt,$,Ct){Q===null&&(Q=bt);const Ht=$.isMesh&&$.matrixWorld.determinant()<0,kt=Rl(R,Q,ht,pt,$);Lt.setMaterial(pt,Ht);let Nt=ht.index,Zt=1;if(pt.wireframe===!0){if(Nt=E.getWireframeAttribute(ht),Nt===void 0)return;Zt=2}const oe=ht.drawRange,re=ht.attributes.position;let Se=oe.start*Zt,Be=(oe.start+oe.count)*Zt;Ct!==null&&(Se=Math.max(Se,Ct.start*Zt),Be=Math.min(Be,(Ct.start+Ct.count)*Zt)),Nt!==null?(Se=Math.max(Se,0),Be=Math.min(Be,Nt.count)):re!=null&&(Se=Math.max(Se,0),Be=Math.min(Be,re.count));const Je=Be-Se;if(Je<0||Je===1/0)return;Ft.setup($,pt,kt,ht,Nt);let Oe,De=Ut;if(Nt!==null&&(Oe=N.get(Nt),De=ne,De.setIndex(Oe)),$.isMesh)pt.wireframe===!0?(Lt.setLineWidth(pt.wireframeLinewidth*jt()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if($.isLine){let se=pt.linewidth;se===void 0&&(se=1),Lt.setLineWidth(se*jt()),$.isLineSegments?De.setMode(I.LINES):$.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else $.isPoints?De.setMode(I.POINTS):$.isSprite&&De.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)vl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const se=$._multiDrawStarts,ze=$._multiDrawCounts,xe=$._multiDrawCount,mn=Nt?N.get(Nt).bytesPerElement:1,Zn=Vt.get(pt).currentProgram.getUniforms();for(let Ue=0;Ue<xe;Ue++)Zn.setValue(I,"_gl_DrawID",Ue),De.render(se[Ue]/mn,ze[Ue])}else if($.isInstancedMesh)De.renderInstances(Se,Je,$.count);else if(ht.isInstancedBufferGeometry){const se=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ze=Math.min(ht.instanceCount,se);De.renderInstances(Se,Je,ze)}else De.render(Se,Je)};function Xe(R,Q,ht){R.transparent===!0&&R.side===Yi&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,li(R,Q,ht),R.side=cr,R.needsUpdate=!0,li(R,Q,ht),R.side=Yi):li(R,Q,ht)}this.compile=function(R,Q,ht=null){ht===null&&(ht=R),y=Bt.get(ht),y.init(Q),L.push(y),ht.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==ht&&R.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const pt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ct=$.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){const kt=Ct[Ht];Xe(kt,ht,$),pt.add(kt)}else Xe(Ct,ht,$),pt.add(Ct)}),y=L.pop(),pt},this.compileAsync=function(R,Q,ht=null){const pt=this.compile(R,Q,ht);return new Promise($=>{function Ct(){if(pt.forEach(function(Ht){Vt.get(Ht).currentProgram.isReady()&&pt.delete(Ht)}),pt.size===0){$(R);return}setTimeout(Ct,10)}le.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let be=null;function en(R){be&&be(R)}function pn(){Qi.stop()}function Dn(){Qi.start()}const Qi=new ny;Qi.setAnimationLoop(en),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){be=R,wt.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},wt.addEventListener("sessionstart",pn),wt.addEventListener("sessionend",Dn),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Q),Q=wt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Q,q),y=Bt.get(R,L.length),y.init(Q),L.push(y),st.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O.setFromProjectionMatrix(st,Wi,Q.reversedDepth),K=this.localClippingEnabled,ct=Dt.init(this.clippingPlanes,K),S=gt.get(R,U.length),S.init(),U.push(S),wt.enabled===!0&&wt.isPresenting===!0){const Ct=w.xr.getDepthSensingMesh();Ct!==null&&uo(Ct,Q,-1/0,w.sortObjects)}uo(R,Q,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(tt,dt),Et=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Et&&ee.addToRenderList(S,R),this.info.render.frame++,ct===!0&&Dt.beginShadows();const ht=y.state.shadowsArray;Wt.render(ht,R,Q),ct===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=S.opaque,$=S.transmissive;if(y.setupLights(),Q.isArrayCamera){const Ct=Q.cameras;if($.length>0)for(let Ht=0,kt=Ct.length;Ht<kt;Ht++){const Nt=Ct[Ht];ur(pt,$,R,Nt)}Et&&ee.render(R);for(let Ht=0,kt=Ct.length;Ht<kt;Ht++){const Nt=Ct[Ht];Al(S,R,Nt,Nt.viewport)}}else $.length>0&&ur(pt,$,R,Q),Et&&ee.render(R),Al(S,R,Q);q!==null&&B===0&&(ce.updateMultisampleRenderTarget(q),ce.updateRenderTargetMipmap(q)),R.isScene===!0&&R.onAfterRender(w,R,Q),Ft.resetDefaultState(),D=-1,C=null,L.pop(),L.length>0?(y=L[L.length-1],ct===!0&&Dt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function uo(R,Q,ht,pt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||O.intersectsSprite(R)){pt&&St.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);const Ht=J.update(R),kt=R.material;kt.visible&&S.push(R,Ht,kt,ht,St.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||O.intersectsObject(R))){const Ht=J.update(R),kt=R.material;if(pt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),St.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),St.copy(Ht.boundingSphere.center)),St.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(kt)){const Nt=Ht.groups;for(let Zt=0,oe=Nt.length;Zt<oe;Zt++){const re=Nt[Zt],Se=kt[re.materialIndex];Se&&Se.visible&&S.push(R,Ht,Se,ht,St.z,re)}}else kt.visible&&S.push(R,Ht,kt,ht,St.z,null)}}const Ct=R.children;for(let Ht=0,kt=Ct.length;Ht<kt;Ht++)uo(Ct[Ht],Q,ht,pt)}function Al(R,Q,ht,pt){const $=R.opaque,Ct=R.transmissive,Ht=R.transparent;y.setupLightsView(ht),ct===!0&&Dt.setGlobalState(w.clippingPlanes,ht),pt&&Lt.viewport(V.copy(pt)),$.length>0&&Ji($,Q,ht),Ct.length>0&&Ji(Ct,Q,ht),Ht.length>0&&Ji(Ht,Q,ht),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ur(R,Q,ht,pt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[pt.id]===void 0&&(y.state.transmissionRenderTarget[pt.id]=new Kr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Sl:Sa,minFilter:jr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Ct=y.state.transmissionRenderTarget[pt.id],Ht=pt.viewport||V;Ct.setSize(Ht.z*w.transmissionResolutionScale,Ht.w*w.transmissionResolutionScale);const kt=w.getRenderTarget(),Nt=w.getActiveCubeFace(),Zt=w.getActiveMipmapLevel();w.setRenderTarget(Ct),w.getClearColor(_t),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Et&&ee.render(ht);const oe=w.toneMapping;w.toneMapping=lr;const re=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),y.setupLightsView(pt),ct===!0&&Dt.setGlobalState(w.clippingPlanes,pt),Ji(R,ht,pt),ce.updateMultisampleRenderTarget(Ct),ce.updateRenderTargetMipmap(Ct),le.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Be=0,Je=Q.length;Be<Je;Be++){const Oe=Q[Be],De=Oe.object,se=Oe.geometry,ze=Oe.material,xe=Oe.group;if(ze.side===Yi&&De.layers.test(pt.layers)){const mn=ze.side;ze.side=Wn,ze.needsUpdate=!0,fr(De,ht,pt,se,ze,xe),ze.side=mn,ze.needsUpdate=!0,Se=!0}}Se===!0&&(ce.updateMultisampleRenderTarget(Ct),ce.updateRenderTargetMipmap(Ct))}w.setRenderTarget(kt,Nt,Zt),w.setClearColor(_t,ft),re!==void 0&&(pt.viewport=re),w.toneMapping=oe}function Ji(R,Q,ht){const pt=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,Ct=R.length;$<Ct;$++){const Ht=R[$],kt=Ht.object,Nt=Ht.geometry,Zt=Ht.group;let oe=Ht.material;oe.allowOverride===!0&&pt!==null&&(oe=pt),kt.layers.test(ht.layers)&&fr(kt,Q,ht,Nt,oe,Zt)}}function fr(R,Q,ht,pt,$,Ct){R.onBeforeRender(w,Q,ht,pt,$,Ct),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(w,Q,ht,pt,R,Ct),$.transparent===!0&&$.side===Yi&&$.forceSinglePass===!1?($.side=Wn,$.needsUpdate=!0,w.renderBufferDirect(ht,Q,pt,$,R,Ct),$.side=cr,$.needsUpdate=!0,w.renderBufferDirect(ht,Q,pt,$,R,Ct),$.side=Yi):w.renderBufferDirect(ht,Q,pt,$,R,Ct),R.onAfterRender(w,Q,ht,pt,$,Ct)}function li(R,Q,ht){Q.isScene!==!0&&(Q=bt);const pt=Vt.get(R),$=y.state.lights,Ct=y.state.shadowsArray,Ht=$.state.version,kt=mt.getParameters(R,$.state,Ct,Q,ht),Nt=mt.getProgramCacheKey(kt);let Zt=pt.programs;pt.environment=R.isMeshStandardMaterial?Q.environment:null,pt.fog=Q.fog,pt.envMap=(R.isMeshStandardMaterial?Qt:Ie).get(R.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",Mt),Zt=new Map,pt.programs=Zt);let oe=Zt.get(Nt);if(oe!==void 0){if(pt.currentProgram===oe&&pt.lightsStateVersion===Ht)return Ea(R,kt),oe}else kt.uniforms=mt.getUniforms(R),R.onBeforeCompile(kt,w),oe=mt.acquireProgram(kt,Nt),Zt.set(Nt,oe),pt.uniforms=kt.uniforms;const re=pt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(re.clippingPlanes=Dt.uniform),Ea(R,kt),pt.needsLights=Cl(R),pt.lightsStateVersion=Ht,pt.needsLights&&(re.ambientLightColor.value=$.state.ambient,re.lightProbe.value=$.state.probe,re.directionalLights.value=$.state.directional,re.directionalLightShadows.value=$.state.directionalShadow,re.spotLights.value=$.state.spot,re.spotLightShadows.value=$.state.spotShadow,re.rectAreaLights.value=$.state.rectArea,re.ltc_1.value=$.state.rectAreaLTC1,re.ltc_2.value=$.state.rectAreaLTC2,re.pointLights.value=$.state.point,re.pointLightShadows.value=$.state.pointShadow,re.hemisphereLights.value=$.state.hemi,re.directionalShadowMap.value=$.state.directionalShadowMap,re.directionalShadowMatrix.value=$.state.directionalShadowMatrix,re.spotShadowMap.value=$.state.spotShadowMap,re.spotLightMatrix.value=$.state.spotLightMatrix,re.spotLightMap.value=$.state.spotLightMap,re.pointShadowMap.value=$.state.pointShadowMap,re.pointShadowMatrix.value=$.state.pointShadowMatrix),pt.currentProgram=oe,pt.uniformsList=null,oe}function dr(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=Mu.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Ea(R,Q){const ht=Vt.get(R);ht.outputColorSpace=Q.outputColorSpace,ht.batching=Q.batching,ht.batchingColor=Q.batchingColor,ht.instancing=Q.instancing,ht.instancingColor=Q.instancingColor,ht.instancingMorph=Q.instancingMorph,ht.skinning=Q.skinning,ht.morphTargets=Q.morphTargets,ht.morphNormals=Q.morphNormals,ht.morphColors=Q.morphColors,ht.morphTargetsCount=Q.morphTargetsCount,ht.numClippingPlanes=Q.numClippingPlanes,ht.numIntersection=Q.numClipIntersection,ht.vertexAlphas=Q.vertexAlphas,ht.vertexTangents=Q.vertexTangents,ht.toneMapping=Q.toneMapping}function Rl(R,Q,ht,pt,$){Q.isScene!==!0&&(Q=bt),ce.resetTextureUnits();const Ct=Q.fog,Ht=pt.isMeshStandardMaterial?Q.environment:null,kt=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ro,Nt=(pt.isMeshStandardMaterial?Qt:Ie).get(pt.envMap||Ht),Zt=pt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,oe=!!ht.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),re=!!ht.morphAttributes.position,Se=!!ht.morphAttributes.normal,Be=!!ht.morphAttributes.color;let Je=lr;pt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Je=w.toneMapping);const Oe=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,De=Oe!==void 0?Oe.length:0,se=Vt.get(pt),ze=y.state.lights;if(ct===!0&&(K===!0||R!==C)){const an=R===C&&pt.id===D;Dt.setState(pt,R,an)}let xe=!1;pt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==ze.state.version||se.outputColorSpace!==kt||$.isBatchedMesh&&se.batching===!1||!$.isBatchedMesh&&se.batching===!0||$.isBatchedMesh&&se.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&se.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&se.instancing===!1||!$.isInstancedMesh&&se.instancing===!0||$.isSkinnedMesh&&se.skinning===!1||!$.isSkinnedMesh&&se.skinning===!0||$.isInstancedMesh&&se.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&se.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&se.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&se.instancingMorph===!1&&$.morphTexture!==null||se.envMap!==Nt||pt.fog===!0&&se.fog!==Ct||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Dt.numPlanes||se.numIntersection!==Dt.numIntersection)||se.vertexAlphas!==Zt||se.vertexTangents!==oe||se.morphTargets!==re||se.morphNormals!==Se||se.morphColors!==Be||se.toneMapping!==Je||se.morphTargetsCount!==De)&&(xe=!0):(xe=!0,se.__version=pt.version);let mn=se.currentProgram;xe===!0&&(mn=li(pt,Q,$));let Zn=!1,Ue=!1,Ta=!1;const Ze=mn.getUniforms(),Pn=se.uniforms;if(Lt.useProgram(mn.program)&&(Zn=!0,Ue=!0,Ta=!0),pt.id!==D&&(D=pt.id,Ue=!0),Zn||C!==R){Lt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ze.setValue(I,"projectionMatrix",R.projectionMatrix),Ze.setValue(I,"viewMatrix",R.matrixWorldInverse);const Un=Ze.map.cameraPosition;Un!==void 0&&Un.setValue(I,Tt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&Ze.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Ze.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,Ue=!0,Ta=!0)}if($.isSkinnedMesh){Ze.setOptional(I,$,"bindMatrix"),Ze.setOptional(I,$,"bindMatrixInverse");const an=$.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(I,"boneTexture",an.boneTexture,ce))}$.isBatchedMesh&&(Ze.setOptional(I,$,"batchingTexture"),Ze.setValue(I,"batchingTexture",$._matricesTexture,ce),Ze.setOptional(I,$,"batchingIdTexture"),Ze.setValue(I,"batchingIdTexture",$._indirectTexture,ce),Ze.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(I,"batchingColorTexture",$._colorsTexture,ce));const ln=ht.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Rt.update($,ht,mn),(Ue||se.receiveShadow!==$.receiveShadow)&&(se.receiveShadow=$.receiveShadow,Ze.setValue(I,"receiveShadow",$.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Pn.envMap.value=Nt,Pn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&Q.environment!==null&&(Pn.envMapIntensity.value=Q.environmentIntensity),Ue&&(Ze.setValue(I,"toneMappingExposure",w.toneMappingExposure),se.needsLights&&Nu(Pn,Ta),Ct&&pt.fog===!0&&yt.refreshFogUniforms(Pn,Ct),yt.refreshMaterialUniforms(Pn,pt,j,rt,y.state.transmissionRenderTarget[R.id]),Mu.upload(I,dr(se),Pn,ce)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Mu.upload(I,dr(se),Pn,ce),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Ze.setValue(I,"center",$.center),Ze.setValue(I,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(I,"normalMatrix",$.normalMatrix),Ze.setValue(I,"modelMatrix",$.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const an=pt.uniformsGroups;for(let Un=0,Jr=an.length;Un<Jr;Un++){const Oi=an[Un];he.update(Oi,mn),he.bind(Oi,mn)}}return mn}function Nu(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Cl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,Q,ht){const pt=Vt.get(R);pt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),Vt.get(R.texture).__webglTexture=Q,Vt.get(R.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:ht,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){const ht=Vt.get(R);ht.__webglFramebuffer=Q,ht.__useDefaultFramebuffer=Q===void 0};const fo=I.createFramebuffer();this.setRenderTarget=function(R,Q=0,ht=0){q=R,P=Q,B=ht;let pt=!0,$=null,Ct=!1,Ht=!1;if(R){const Nt=Vt.get(R);if(Nt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(I.FRAMEBUFFER,null),pt=!1;else if(Nt.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Nt.__hasExternalTextures)ce.rebindTextures(R,Vt.get(R.texture).__webglTexture,Vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const re=R.depthTexture;if(Nt.__boundDepthTexture!==re){if(re!==null&&Vt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}const Zt=R.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);const oe=Vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[Q])?$=oe[Q][ht]:$=oe[Q],Ct=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?$=Vt.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?$=oe[ht]:$=oe,V.copy(R.viewport),nt.copy(R.scissor),lt=R.scissorTest}else V.copy(it).multiplyScalar(j).floor(),nt.copy(Pt).multiplyScalar(j).floor(),lt=It;if(ht!==0&&($=fo),Lt.bindFramebuffer(I.FRAMEBUFFER,$)&&pt&&Lt.drawBuffers(R,$),Lt.viewport(V),Lt.scissor(nt),Lt.setScissorTest(lt),Ct){const Nt=Vt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Nt.__webglTexture,ht)}else if(Ht){const Nt=Q;for(let Zt=0;Zt<R.textures.length;Zt++){const oe=Vt.get(R.textures[Zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Zt,oe.__webglTexture,ht,Nt)}}else if(R!==null&&ht!==0){const Nt=Vt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,ht)}D=-1},this.readRenderTargetPixels=function(R,Q,ht,pt,$,Ct,Ht,kt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht]),Nt){Lt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const Zt=R.textures[kt],oe=Zt.format,re=Zt.type;if(!te.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-pt&&ht>=0&&ht<=R.height-$&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(Q,ht,pt,$,Xt.convert(oe),Xt.convert(re),Ct))}finally{const Zt=q!==null?Vt.get(q).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ht,pt,$,Ct,Ht,kt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht]),Nt)if(Q>=0&&Q<=R.width-pt&&ht>=0&&ht<=R.height-$){Lt.bindFramebuffer(I.FRAMEBUFFER,Nt);const Zt=R.textures[kt],oe=Zt.format,re=Zt.type;if(!te.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.bufferData(I.PIXEL_PACK_BUFFER,Ct.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(Q,ht,pt,$,Xt.convert(oe),Xt.convert(re),0);const Be=q!==null?Vt.get(q).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Be);const Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ET(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ct),I.deleteBuffer(Se),I.deleteSync(Je),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,ht=0){const pt=Math.pow(2,-ht),$=Math.floor(R.image.width*pt),Ct=Math.floor(R.image.height*pt),Ht=Q!==null?Q.x:0,kt=Q!==null?Q.y:0;ce.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ht,0,0,Ht,kt,$,Ct),Lt.unbindTexture()};const hr=I.createFramebuffer(),Lu=I.createFramebuffer();this.copyTextureToTexture=function(R,Q,ht=null,pt=null,$=0,Ct=null){Ct===null&&($!==0?(vl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=$,$=0):Ct=0);let Ht,kt,Nt,Zt,oe,re,Se,Be,Je;const Oe=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(ht!==null)Ht=ht.max.x-ht.min.x,kt=ht.max.y-ht.min.y,Nt=ht.isBox3?ht.max.z-ht.min.z:1,Zt=ht.min.x,oe=ht.min.y,re=ht.isBox3?ht.min.z:0;else{const ln=Math.pow(2,-$);Ht=Math.floor(Oe.width*ln),kt=Math.floor(Oe.height*ln),R.isDataArrayTexture?Nt=Oe.depth:R.isData3DTexture?Nt=Math.floor(Oe.depth*ln):Nt=1,Zt=0,oe=0,re=0}pt!==null?(Se=pt.x,Be=pt.y,Je=pt.z):(Se=0,Be=0,Je=0);const De=Xt.convert(Q.format),se=Xt.convert(Q.type);let ze;Q.isData3DTexture?(ce.setTexture3D(Q,0),ze=I.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ce.setTexture2DArray(Q,0),ze=I.TEXTURE_2D_ARRAY):(ce.setTexture2D(Q,0),ze=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Q.unpackAlignment);const xe=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ue=I.getParameter(I.UNPACK_SKIP_ROWS),Ta=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,re);const Ze=R.isDataArrayTexture||R.isData3DTexture,Pn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const ln=Vt.get(R),an=Vt.get(Q),Un=Vt.get(ln.__renderTarget),Jr=Vt.get(an.__renderTarget);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let Oi=0;Oi<Nt;Oi++)Ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.get(R).__webglTexture,$,re+Oi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.get(Q).__webglTexture,Ct,Je+Oi)),I.blitFramebuffer(Zt,oe,Ht,kt,Se,Be,Ht,kt,I.DEPTH_BUFFER_BIT,I.NEAREST);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Vt.has(R)){const ln=Vt.get(R),an=Vt.get(Q);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,hr),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lu);for(let Un=0;Un<Nt;Un++)Ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,$,re+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,$),Pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,Ct,Je+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,Ct),$!==0?I.blitFramebuffer(Zt,oe,Ht,kt,Se,Be,Ht,kt,I.COLOR_BUFFER_BIT,I.NEAREST):Pn?I.copyTexSubImage3D(ze,Ct,Se,Be,Je+Un,Zt,oe,Ht,kt):I.copyTexSubImage2D(ze,Ct,Se,Be,Zt,oe,Ht,kt);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(ze,Ct,Se,Be,Je,Ht,kt,Nt,De,se,Oe.data):Q.isCompressedArrayTexture?I.compressedTexSubImage3D(ze,Ct,Se,Be,Je,Ht,kt,Nt,De,Oe.data):I.texSubImage3D(ze,Ct,Se,Be,Je,Ht,kt,Nt,De,se,Oe):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ct,Se,Be,Ht,kt,De,se,Oe.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ct,Se,Be,Oe.width,Oe.height,De,Oe.data):I.texSubImage2D(I.TEXTURE_2D,Ct,Se,Be,Ht,kt,De,se,Oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ta),Ct===0&&Q.generateMipmaps&&I.generateMipmap(ze),Lt.unbindTexture()},this.initRenderTarget=function(R){Vt.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){P=0,B=0,q=null,Lt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),a.unpackColorSpace=Le._getUnpackColorSpace()}}const Ip=6371.0088;function xl(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function hx(o,e=1){const a=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(a)+(Math.log(s)-Math.log(a))*xl((2400-o)/1750))}function kC(o,e,a,s,c=1){const f=xl((.65-c)/.48),d=M=>{let T=hx(o[M].length,s);if(!f)return T;for(let A=1;A<=4;A++){const S=Math.exp((7-5.25*f)*A);for(const y of[o[M-A],o[M+A]])y&&(T=Math.min(T,hx(y.length,s)*S))}return T},h=d(e),g=e+(a<.5?-1:1);if(!o[g])return h;const m=d(g),v=Math.min(Math.sqrt(h*m),Math.min(h,m)*(1.23+.8*f)),p=Math.abs(a-.5)*2,x=xl((p-.19)/.81)*(1-f)+f*p*p;return h*Math.pow(v/h,x)}function px(o,e){const a=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+a)}const oy=[{key:"kii",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",left:120.11,top:23.99,width:.94,height:1.35}];function mx(o,e){return oy.find(a=>e>=a.left-.6&&e<=a.left+a.width+.6&&o<=a.top+.6&&o>=a.top-a.height-.6)}const gx=180/Math.PI,_x="./terrain/";async function XC(o){const e=["kii","alishan"].includes(o),a=new Image;a.src=_x+o+".png",await a.decode();const s=a.naturalWidth,c=a.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=c;const d=f.getContext("2d");d.drawImage(a,0,0);const h=d.getImageData(0,0,s,c).data,g=new Uint8Array(s*c);for(let x=0;x<g.length;x++)g[x]=h[4*x];f.width=f.height=1;const m=new ZT(g,s,c,qp);m.magFilter=m.minFilter=Ui,o==="world"&&(m.wrapS=dl),m.needsUpdate=!0;const v=new tn(-180,90,360,180);!e&&o!=="world"&&v.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;return e&&(p=await new ey().loadAsync(_x+o+".jpg"),p.flipY=!1),{samples:g,width:s,height:c,map:m,bounds:v,photo:p}}function Xh(o,e,a,s=0){const{width:c,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-a)/d.w,v=d.z===360?1:xl(Math.min(g,1-g,m,1-m)*12);if(!v)return s;const p=g*c-.5,x=Math.max(0,Math.min(f-1,m*f-.5)),M=Math.floor(p),T=Math.floor(x),A=(M+c)%c,S=(M+1)%c,y=T*c,U=Math.min(T+1,f-1)*c,L=p-M,w=x-T,H=(h[y+A]*(1-L)+h[y+S]*L)*(1-w)+(h[U+A]*(1-L)+h[U+S]*L)*w;return s+(H*H/7290-s)*v}const ly=`
uniform sampler2D worldDEM, tileDEM, regionDEM;
uniform vec4 tileBox,regionBox;
uniform vec3 east,north,front;
uniform vec2 extent;
uniform float tilt,strength,datum,depthScale,perspective;
varying vec3 ground, terrainNormal;
varying vec2 ll;
const float deg=57.295779513;
vec2 coords(vec2 loc,vec4 bounds){
  return vec2(mod(loc.x-bounds.x+720.,360.),bounds.y-loc.y)/bounds.zw;
}
float fade(vec2 uv){
  return smoothstep(0.,1./12.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
}
float meters(sampler2D dem,vec2 uv){
  float value=texture2D(dem,uv).r*(255./2.7);
  return value*value*.001;
}
`,qC=ly+`
float heightKm(vec2 coord){
  vec2 t=coords(coord,tileBox),r=coords(coord,regionBox);
  float alt=meters(worldDEM,vec2(coord.x/360.+.5,.5-coord.y/180.));
  if(tileBox.z<360.) alt=mix(alt,meters(tileDEM,t),fade(t));
  if(regionBox.z<360.) alt=mix(alt,meters(regionDEM,r),fade(r));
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
  ll.x=center+mod(ll.x-center+540.,360.)-180.;
}`,jC=ly+`
uniform sampler2D earth,detail;
uniform float blend;
void main(){
  vec2 uv=vec2(ll.x/360.+.5,ll.y/180.+.5);
  vec3 tex=texture2D(earth,uv).rgb;
  float water=smoothstep(.015,.13,tex.b-tex.r);
  vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
  col=mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
  vec2 r=coords(ll,regionBox);
  float regional=regionBox.z<360.?fade(r):0.;
  vec3 closer=texture2D(detail,clamp(r,0.,1.)).rgb;
  col=mix(col,pow(closer,vec3(.83))*vec3(1.12,1.14,1.06),regional*blend);
  vec3 normal=normalize(terrainNormal);
  float slope=dot(normal,normalize(vec3(-.65,.56,.69)));
  float illum=clamp(.48+.94*slope,.38,1.43);
  vec3 lit=col*illum+vec3(.018,.043,.08)*(1.-max(slope,0.));
  lit=mix(lit,vec3(.52,.69,.85),smoothstep(-.4,1.6,ground.y/extent.y)*.22);
  gl_FragColor=vec4(mix(col,lit,blend),1.);
}`;function YC(o){const e=new Map,a=new Map,s=new Qx,c=new Du,f=new lo(2,2,320,320),d={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},detail:{value:o},tileBox:{value:new tn},regionBox:{value:new tn},east:{value:new ut},north:{value:new ut},front:{value:new ut},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},h=new Ki({uniforms:d,vertexShader:qC,fragmentShader:jC,side:Yi}),g=new Li(f,h);g.frustumCulled=!1,s.add(g);let m=!1;function v(T){T.map.dispose(),T.photo?.dispose()}function p(T){if(!e.has(T)){if(!a.has(T)){const A=XC(T).then(S=>{if(m){v(S);return}if(T==="kii"||T==="alishan"){const y=oy.find(U=>U.key===T);S.bounds.set(y.left,y.top,y.width,y.height)}if(e.set(T,S),e.size>11){const y=[...e.keys()].find(U=>/^\d+$/.test(U));v(e.get(y)),e.delete(y)}}).catch(()=>{console.warn("Terrain layer unavailable",T)}).finally(()=>a.delete(T));a.set(T,A)}return a.get(T)}}async function x(T,A){const S=new Set,y=new Set;for(let L=0;L<A.length;L++)if(!(A[L]>900))for(const{place:[,,w,H]}of T.slice(L,L+2)){const P=mx(w,H);P&&y.add(P.key),S.size<8&&S.add(px(w,H))}if(!S.size)return;const U=["world",...y,...S];for(let L=0;L<U.length;L+=2)await Promise.all(U.slice(L,L+2).map(p))}function M(T,A,S,y,U,L,w,H){const P=e.get("world"),B=Math.min(U.x,U.y),q=Math.max(U.x,U.y),D=B*2*Ip;if(!P||D>=1650)return null;const C=e.get(px(L,w))||P,V=e.get(mx(L,w)?.key||"")||P,nt=(O,ct)=>{let K=Xh(P,O,ct);return C!==P&&(K=Xh(C,O,ct,K)),V!==P&&(K=Xh(V,O,ct,K)),K},lt=xl(Math.log(1650/D)/Math.log(1650/145)),_t=H?lt*.74:0,ft=H?lt*Math.min(7,1.26+D*.027)/Ip:0,G=D/1300,rt=(2*nt(w,L)+nt(w+G,L)+nt(w-G,L)+nt(w,L+G)+nt(w,L-G))/6,j=H?lt/(q*5.5):0,tt=d;tt.east.value.copy(S),tt.north.value.copy(y),tt.front.value.copy(A),tt.extent.value.copy(U),tt.worldDEM.value=P.map,tt.tileDEM.value=C.map,tt.regionDEM.value=V.map,tt.tileBox.value.copy(C.bounds),tt.regionBox.value.copy(V.bounds),tt.detail.value=V.photo||o,tt.strength.value=ft,tt.tilt.value=_t,tt.datum.value=rt,tt.perspective.value=j,tt.depthScale.value=5*q,tt.blend.value=lt,T.render(s,c);const dt=Math.cos(_t),it=Math.sin(_t),Pt=O=>nt(Math.atan2(O.x,O.z)*gx,Math.asin(Math.max(-1,Math.min(1,O.y/O.length())))*gx);return{height:Pt,project:(O,ct,K,st)=>{const Tt=O.length(),bt=((st??Pt(O))-rt)*ft+Math.max(0,Tt-1)*lt,Et=1/Math.max(.35,1-(-K*it+bt*dt)*j);return{x:ct*Et,y:(K*dt+bt*it)*Et}}}}return{prepare:x,render:M,dispose(){m=!0,e.forEach(v),e.clear(),f.dispose(),h.dispose()}}}const cy={ratio:"16:9",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},WC=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,Vr={lon:0,lat:0,zoom:1},rr=Math.PI/180,Yr=(o,e=0,a=1)=>Math.min(a,Math.max(e,o));function qh(o){return o=Yr(o),o*o*(3-2*o)}function yl(o,e){const a=Math.cos(o*rr);return new ut(a*Math.sin(e*rr),Math.sin(o*rr),a*Math.cos(e*rr))}const ZC=o=>yl(o[2],o[3]);function sr(o,e,a){const s=new ut().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new ut(1,0,0):new ut(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*Yr(a))}function KC(o){const e=o.map(h=>ZC(h.place));let a=e.reduce((h,g)=>h.add(g),new ut).normalize();a.length()<.5&&(a=e[0]||yl(24,-22)),e.length>1&&a.dot(e[0])<.18&&(a=sr(e[0],e[1],.5));const s=Math.max(0,...e.map(h=>a.angleTo(h))),c=e.length>1&&s<.22&&s>0,f=c?Math.min(1450,.51/s):1;if(e.length>1&&!c){const h=sr(e[0],e[1],.5),g=sr(a,h,.51),m=yl(Math.asin(Yr(g.y,-1,1))/rr*.61,Math.atan2(g.x,g.z)/rr);m.dot(e[0])>.2&&m.dot(e[1])>.2&&(a=m)}const d=o.slice(1).map((h,g)=>{const m=e[g],v=e[g+1],p=Hp(o[g].place,h.place),x=h.mode==="Flight"?Math.min(.2,p/36e3):0,M=A=>sr(m,v,A).multiplyScalar(1+x*Math.sin(Math.PI*A)),T=Array.from({length:97},(A,S)=>M(S/96));return{a:m,b:v,length:p,path:M,samples:T,dest:h,weight:1+.48*Math.min(1,Math.sqrt(p/8800))}});return{legs:d,points:e,center:a,overviewZoom:f,stops:o,total:Cx(o),weights:d.reduce((h,g)=>h+g.weight,0)}}const QC={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      float clouds=textureGrad(cloud,uv,dx,dy).r;
      col=mix(col,vec3(.94,.98,1.),clouds*.48);
      float diffuse=smoothstep(-.47,.95,dot(n,light));
      col*=.29+.8*diffuse;
      col+=vec3(.018,.056,.13)*(1.-diffuse);
      float rim=pow(1.-n.z,2.9);
      col+=vec3(.095,.42,.82)*rim*(.48+.68*sun)+vec3(.64,.83,1.)*pow(1.-n.z,15.);
      gl_FragColor=vec4(col,1.);
    }`};function JC(o,e,a,s,c){o.save(),o.translate(e,a),o.rotate(s),o.scale(c/60,c/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ir(o,e,a,s,c,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+c+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=c*.36,o.shadowOffsetY=c*.08,o.fillText(e,a,s,f),o.restore()}function $C(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const t3=$C();async function e3(){const o=new VC({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=x=>new ey().loadAsync("./"+x),[a,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);a.wrapS=s.wrapS=dl,a.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const c=YC(a),f={earth:{value:a},cloud:{value:s},east:{value:new ut},north:{value:new ut},front:{value:new ut},extent:{value:new He}},d=new Qx,h=new Du,g=new lo(2,2),m=new Ki({...QC,uniforms:f}),v=new Li(g,m);v.frustumCulled=!1,d.add(v);function p(x,M,T,A,S=!1,y=Vr){const U=x.getContext("2d",{alpha:!1}),L=x.width,w=x.height,H=L/2,P=w/2,{center:B,stops:q,legs:D,points:C}=M,V=T.seconds-(T.summary?.5:0),nt=Math.min(1.25,V*.13),lt=V-nt,_t=qh((A-lt)/nt);let ft=Yr(A/lt)*M.weights,G=0;for(;G<D.length-1&&ft>D[G].weight;)ft-=D[G++].weight;const rt=D[G],j=rt?Yr(ft/rt.weight):0,tt=S?.46:qh(j)*.7+j*.3;let dt=B.clone(),it=M.overviewZoom;if(rt&&!S){const Qt=sr(rt.a,rt.b,tt),N=Math.sin(Math.PI*j)**2,E=sr(rt.a,rt.b,.5),J=qh(A/Math.min(1,lt*.16))*(1-_t),mt=kC(D,G,j,T.detail,lt/M.weights);it=M.overviewZoom*Math.pow(mt/M.overviewZoom,J);const yt=(1-J)*Math.min(1,M.overviewZoom/it);dt=sr(sr(Qt,E,.48*N),B,yt)}const Pt=Math.atan2(dt.x,dt.z)/rr+y.lon,It=Yr(Math.asin(Yr(dt.y,-1,1))/rr+y.lat,-89.98,89.98),O=f.front.value.copy(yl(It,Pt)),ct=f.east.value.copy(yl(0,Pt+90)),K=f.north.value.crossVectors(O,ct).normalize(),Tt=S&&T.ratio==="16:9"?Math.min(L*.89,w*.835):Math.min(L,w),St=Tt/600,bt=Tt*(L<w?.434:.459)*it*y.zoom;if(f.extent.value.set(H/bt,P/bt),(o.domElement.width!==L||o.domElement.height!==w)&&o.setSize(L,w,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");x.dataset.zoom=String(it);const Et=c.render(o,O,ct,K,f.extent.value,It,Pt,T.terrain);Et||o.render(d,h);const jt=(Qt,N)=>{const E=Qt.dot(ct),J=Qt.dot(K),mt=Qt.dot(O);if(Et&&mt>0&&Math.abs(E)<4*f.extent.value.x&&Math.abs(J)<4*f.extent.value.y){const yt=Et.project(Qt,E,J,N);return{x:H+bt*yt.x,y:P-bt*yt.y,z:mt}}return{x:H+bt*E,y:P-bt*J,z:mt}};if(U.drawImage(o.domElement,0,0,L,w),U.save(),it<3)for(const[Qt,N,E,J]of t3){const mt=Qt*L,yt=N*w;if((mt-H)**2+(yt-P)**2<bt*bt*1.01)continue;U.fillStyle=J>.6?"#d4ecff":"#a0c9ff",U.globalAlpha=.16+J*.62;const gt=St*(.35+E*1.2);U.fillRect(mt,yt,gt,gt)}U.restore();const I=A>=V&&T.summary&&!S,Me=S||A>=lt,le=T.color,te=Et?C.map(Et.height):[],Lt=(Qt,N,E)=>jt(Qt,Et&&D[N].dest.mode==="Flight"?te[N]*(1-E)+te[N+1]*E:void 0),$t=rt?Lt(rt.path(tt),G,tt):null;U.lineJoin="round",U.lineCap="round";for(let Qt=0;Qt<D.length;Qt++){const N=D[Qt];if(!Me&&Qt>G)break;U.save(),U.globalAlpha=Me||Qt===G?1:.74,U.beginPath();let E=!1;const J=!Me&&Qt===G?Math.floor(tt*96):96;if(it>10&&Math.min(O.angleTo(N.a),O.angleTo(N.b))>N.length/Ip+5*Math.max(f.extent.value.x,f.extent.value.y)){U.restore();continue}for(let mt=0;mt<=J;mt++){const yt=Lt(N.samples[mt],Qt,mt/96);if(yt.z<0){E=!1;continue}E?U.lineTo(yt.x,yt.y):U.moveTo(yt.x,yt.y),E=!0}J<96&&$t&&E&&$t.z>0&&U.lineTo($t.x,$t.y),N.dest.mode==="Hike"&&U.setLineDash([3*St,5*St]),U.strokeStyle="rgba(6,10,25,.6)",U.lineWidth=4.8*St,U.stroke(),U.strokeStyle=le,U.shadowColor=le,U.shadowBlur=6*St,U.lineWidth=3.1*St,U.stroke(),U.restore()}const Vt=C.map(Qt=>jt(Qt)),ce=[],Ie=Array.from(C.keys()).reverse();Me||Ie.sort((Qt,N)=>Math.abs(Qt-G-1)-Math.abs(N-G-1));for(const Qt of Ie){const{x:N,y:E,z:J}=Vt[Qt];if(J<0||!Me&&Qt>G+1||N<0||E<0||N>L||E>w||(U.save(),U.shadowBlur=6*St,U.shadowColor="#04112c",U.beginPath(),U.arc(N,E,6*St,0,Math.PI*2),U.fillStyle=le,U.fill(),U.lineWidth=2.6*St,U.strokeStyle="#fff",U.stroke(),U.restore(),!T.labels||I||!Me&&Qt<G||ce.length>=10))continue;const mt=fh(q[Qt].place),yt=(L<w?23:18)*St;U.font="700 "+yt+"px Inter, sans-serif";const gt=Math.min(U.measureText(mt).width/2,L*.18)+9*St,Bt=yt*.87,Dt=N<H?-1:1,Wt=[[Dt*(gt+7*St),0],[0,-Bt-12*St],[0,Bt+12*St],[-Dt*(gt+7*St),0]];for(const[ee,Rt]of Wt){const Ut=N+ee,ne=E+Rt;if(!(Ut<gt+St*5||Ut>L-gt-St*5||ne<Bt||ne>w-Bt)&&!ce.some(Xt=>Math.abs(Ut-Xt.x)<gt+Xt.dx&&Math.abs(ne-Xt.y)<Bt+Xt.dy)&&!Vt.some(Xt=>Xt.z>=0&&Math.abs(Ut-Xt.x)<gt+4*St&&Math.abs(ne-Xt.y)<Bt)){ce.push({x:Ut,y:ne,dx:gt,dy:Bt}),U.save(),U.fillStyle="rgba(6,16,35,.84)",U.beginPath(),U.roundRect(Ut-gt,ne-Bt,2*gt,2*Bt,8*St),U.fill(),U.restore(),ir(U,mt,Ut,ne,yt,2*gt-14*St);break}}}if($t&&rt&&$t.z>0&&(!Me||S)){const Qt=Lt(rt.path(Math.min(1,tt+.005)),G,Math.min(1,tt+.005)),N=Lt(rt.path(Math.max(0,tt-.005)),G,Math.max(0,tt-.005)),E=Math.atan2(Qt.y-N.y,Qt.x-N.x);rt.dest.mode==="Flight"?JC(U,$t.x,$t.y,E,St*53):ir(U,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[rt.dest.mode],$t.x,$t.y,St*40,St*60)}if(rt&&!S&&T.caption&&!Me){const Qt=U.createLinearGradient(0,0,0,w);Qt.addColorStop(0,"#0108197d"),Qt.addColorStop(.19,"#01081900"),Qt.addColorStop(.7,"#01081900"),Qt.addColorStop(1,"#010819a6"),U.fillStyle=Qt,U.fillRect(0,0,L,w);const N=Rx(rt.dest.date,!0);N&&ir(U,N.toUpperCase(),H,w*.072,St*16,L*.8),ir(U,fh(q[G].place)+"  →  "+fh(rt.dest.place),H,w*.86,St*26,L*.9),ir(U,rt.dest.mode+"   ·   "+Yh(rt.length*tt)+" km",H,w*.916,St*17,L*.86)}I&&(U.fillStyle="rgba(4,12,29,.50)",U.fillRect(0,0,L,w),ir(U,T.title||"My journey",H,P-45*St,St*47,L*.86),ir(U,Yh(M.total)+" km",H,P+17*St,St*31,L*.85),ir(U,q.length+" stops    ·    "+D.length+" legs",H,P+62*St,St*20,L*.8))}return{draw:p,prepare(x){return c.prepare(x.stops,x.legs.map(M=>M.length))},dispose(){c.dispose(),g.dispose(),m.dispose(),a.dispose(),s.dispose(),o.dispose()}}}function n3({stops:o,config:e,setConfig:a,onReady:s,blocked:c}){const f=ae.useRef(null),d=ae.useRef(null),[h,g]=ae.useState(),[m,v]=ae.useState(""),[[p,x],M]=ae.useState([0,0]),[T,A]=ae.useState(!1),[S,y]=ae.useState(!1),[U,L]=ae.useState(0),[w,H]=ae.useState(!0),[P,B]=ae.useState(Vr),[q,D]=ae.useState(""),[C,V]=ae.useState(),nt=ae.useRef(null),lt=ae.useMemo(()=>KC(o),[o]),_t=WC(e),{seconds:ft}=e,G=!!h&&o.length>=2&&!c&&C===lt;ae.useEffect(()=>{if(!h)return;let it=!0;return h.prepare(lt).then(()=>{it&&V(lt)}),()=>{it=!1}},[h,lt]),ae.useEffect(()=>{let it=!0,Pt;return e3().then(It=>{it?(g(It),s(It),Pt=It):It.dispose()}).catch(()=>v("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{it=!1,Pt?.dispose()}},[]),ae.useEffect(()=>{const it=d.current,Pt=new ResizeObserver(()=>{const{width:It,height:O}=it.getBoundingClientRect(),ct=It<620?96:126,K=Math.min(It-16,(O-ct)*_t),st=Math.max(80,Math.round(K));M(w&&_t>1?[Math.round(It),Math.round(O)]:[st,Math.round(st/_t)])});return Pt.observe(it),()=>Pt.disconnect()},[_t,w]),ae.useEffect(()=>{y(!1),H(!0),B(Vr),L(0)},[lt,ft]),ae.useEffect(()=>{c&&(y(!1),D(""))},[c]),ae.useEffect(()=>{if(!h||!f.current||!p||c)return;const it=f.current,Pt=Math.min(2,devicePixelRatio,1920/p,1920/x),It=Math.round(p*Pt),O=Math.round(x*Pt);(it.width!==It||it.height!==O)&&(it.width=It,it.height=O);try{h.draw(it,lt,e,U,w,P)}catch(ct){v(ct.message)}},[h,lt,p,x,e,U,w,P,c,C]),ae.useEffect(()=>{if(!S)return;let it=0;const Pt=performance.now()-U*1e3,It=O=>{const ct=Math.min(ft,(O-Pt)/1e3);L(ct),ct>=ft?y(!1):it=requestAnimationFrame(It)};return it=requestAnimationFrame(It),()=>cancelAnimationFrame(it)},[S,ft]);function rt(){G&&(S||(U>=ft&&L(0),H(!1),B(Vr)),y(!S))}ae.useEffect(()=>{function it(It){It.key==="Escape"&&(q?D(""):A(!1)),It.code==="Space"&&It.target===document.body&&G&&!document.querySelector("dialog[open]")&&(It.preventDefault(),rt())}const Pt=It=>{It.target.closest(".tools")||D("")};return document.addEventListener("keydown",it),document.addEventListener("pointerdown",Pt),()=>{document.removeEventListener("keydown",it),document.removeEventListener("pointerdown",Pt)}});const j=it=>"0:"+String(Math.floor(it)).padStart(2,"0");function tt(it){D(q===it?"":it)}function dt(it){a({...e,...it}),D("")}return F.jsxs("section",{ref:d,className:"stage "+(T?"expanded":""),"aria-label":"Video preview",children:[F.jsxs("div",{className:"tools",children:[F.jsxs("div",{className:"pop",children:[F.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":q==="ratio",onClick:()=>tt("ratio"),children:[_t===1?F.jsx(M1,{}):_t>1?F.jsx(o1,{}):F.jsx(c1,{}),e.ratio,F.jsx(jh,{})]}),q==="ratio"&&F.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((it,Pt)=>F.jsxs("button",{onClick:()=>dt({ratio:it}),children:[["Landscape","Portrait","Square"][Pt]," ",it," ",e.ratio===it&&F.jsx(ul,{})]},it))})]}),F.jsxs("div",{className:"pop",children:[F.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":q==="duration",onClick:()=>tt("duration"),children:[F.jsx(LE,{}),ft,"s",F.jsx(jh,{})]}),q==="duration"&&F.jsx("div",{className:"dropdown",children:[5,10,15,20,30].map(it=>F.jsxs("button",{onClick:()=>dt({seconds:it}),children:[it," seconds ",ft===it&&F.jsx(ul,{})]},it))})]}),F.jsxs("div",{className:"pop last",children:[F.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":q==="style",onClick:()=>tt("style"),children:[F.jsx(v1,{}),F.jsx("span",{children:"Customize"})]}),q==="style"&&F.jsxs("div",{className:"dropdown right settings",children:[F.jsx("b",{children:"Route color"}),F.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((it,Pt)=>F.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][Pt],onClick:()=>a({...e,color:it}),style:{background:it},children:it===e.color&&F.jsx(ul,{})},it))}),F.jsxs("label",{children:["Local zoom",F.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:it=>a({...e,detail:Number(it.target.value)}),children:[F.jsx("option",{value:"0.65",children:"Wide"}),F.jsx("option",{value:"1",children:"Close"}),F.jsx("option",{value:"1.35",children:"Extra close"})]})]}),F.jsxs("label",{children:["3D terrain",F.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>a({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((it,Pt)=>F.jsxs("label",{children:[["Place labels","Travel details","End card"][Pt],F.jsx("input",{type:"checkbox",checked:e[it],onChange:()=>a({...e,[it]:!e[it]})})]},it)),e.summary&&F.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:it=>a({...e,title:it.target.value})}),F.jsx("button",{className:"done",onClick:()=>D(""),children:"Done"})]})]})]}),F.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:_t<1?"portrait":w&&_t>1?"poster":"",style:{width:p,height:x},onPointerDown:it=>{!G&&o.length>0||(y(!1),nt.current=[it.clientX,it.clientY],it.currentTarget.setPointerCapture(it.pointerId))},onLostPointerCapture:()=>nt.current=null,onPointerMove:it=>{if(!nt.current)return;const[Pt,It]=nt.current;nt.current=[it.clientX,it.clientY];const O=140/Math.min(p,x)/Number(it.currentTarget.dataset.zoom||1);B(ct=>({...ct,lon:ct.lon-(it.clientX-Pt)*O,lat:Math.min(145,Math.max(-145,ct.lat+(it.clientY-It)*O))}))}}),h&&C!==lt&&!c&&F.jsxs("div",{className:"terrain-status",children:[F.jsx(gv,{className:"spin"}),"Loading terrain"]}),(!h||m)&&F.jsx("div",{className:"loading",children:m||F.jsxs(F.Fragment,{children:[F.jsx(gv,{className:"spin"}),"Loading globe"]})}),(P!==Vr||!w&&!S)&&F.jsxs("button",{className:"glass reset",onClick:()=>{B(Vr),H(!0),y(!1),L(0)},children:[F.jsx(bx,{}),"Reset view"]}),F.jsxs("div",{className:"player",children:[F.jsx("button",{className:"play",onClick:rt,"aria-label":S?"Pause":"Play",disabled:!G,children:S?F.jsx(t1,{fill:"currentColor"}):F.jsx(a1,{fill:"currentColor"})}),F.jsxs("div",{className:"timer",children:[j(U)," ",F.jsx("span",{children:"/"})," ",F.jsx("span",{children:j(ft)})]}),F.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:ft,step:1/30,value:U,disabled:!G,style:{background:"linear-gradient(90deg,white "+U/ft*100+"%,#ffffff40 0)"},onChange:it=>{y(!1),B(Vr),H(!1),L(+it.target.value)}}),F.jsx("button",{className:"icon","aria-label":T?"Exit full screen":"Full screen",onClick:()=>A(!T),children:T?F.jsx(JE,{}):F.jsx(KE,{})})]})]})}const vx=[n1,T1,EE,VE,g1,xE,_E],uy="wayfare.editor.1";function i3(){try{const o=JSON.parse(localStorage.getItem(uy)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=fl)return o}catch{}return{stops:Ru,config:cy}}const xx=i3();function fy({p:o}){const[e,a]=ae.useState(!1);return o[1]&&!e?F.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>a(!0)}):F.jsx(Ex,{className:"pin"})}function cl({title:o,children:e,close:a}){const s=ae.useRef(null);return ae.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),F.jsx("dialog",{ref:s,onCancel:c=>{c.preventDefault(),a()},onClick:c=>{c.target===s.current&&a()},"aria-label":o,children:F.jsxs("div",{className:"modal",children:[F.jsxs("div",{className:"between",children:[F.jsx("h2",{children:o}),F.jsx("button",{className:"icon","aria-label":"Close",onClick:a,children:F.jsx(Ax,{})})]}),e]})})}function a3({stop:o,choose:e,ready:a}){const[s,c]=ae.useState(""),[f,d]=ae.useState(o?.date||""),[h,g]=ae.useState(0),m=s?Dx(s):[...o?[o.place]:[],...Ru.map(p=>p.place).filter(p=>p[0]!==o?.place[0])],v=p=>e({place:p,date:f,mode:o?.mode||"Flight"});return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"search",children:[F.jsx(d1,{}),F.jsx("input",{"data-focus":!0,placeholder:"City or airport code",autoComplete:"off",value:s,"aria-label":"Search places",onChange:p=>{c(p.target.value),g(0)},onKeyDown:p=>{if(p.key==="Enter"&&m[h]&&v(m[h]),p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();const x=Math.max(0,Math.min(m.length-1,h+(p.key==="ArrowDown"?1:-1)));g(x),document.getElementById("hit"+x)?.scrollIntoView({block:"nearest"})}}})]}),F.jsxs("label",{className:"datefield",children:["Arrival date (optional)",F.jsx("input",{type:"date",value:f,onChange:p=>d(p.target.value)})]}),F.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),F.jsxs("div",{className:"results",children:[m.map((p,x)=>F.jsxs("button",{id:"hit"+x,className:h===x?"picked":"",onClick:()=>v(p),children:[F.jsx(fy,{p},p[1]),F.jsxs("div",{children:[F.jsxs("strong",{children:[p[0]," ",p[5]&&" · "+p[5]]}),F.jsxs("span",{children:[p[6]?p[6]+", ":p[4]?p[4]+", ":"",Fp(p[1])]})]}),F.jsx(Tx,{})]},x+p[0])),!m.length&&F.jsx("p",{children:a==="loading"?"Loading cities…":a==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Try another spelling, or enter coordinates below."})]}),F.jsxs("p",{className:"hint",children:["For any other location, type its name and coordinates, for example ",F.jsx("b",{children:"Mt Fuji @ 35.36,138.73"}),"."]})]})}function r3({renderer:o,stops:e,config:a,close:s}){const[c,f]=ae.useState(1080),[d,h]=ae.useState(-1),[g,m]=ae.useState(""),[v,p]=ae.useState(),x=ae.useRef(null),M=ae.useRef("");ae.useEffect(()=>()=>{x.current?.abort(),URL.revokeObjectURL(M.current)},[]);async function T(){m(""),h(0);const y=new AbortController;x.current=y;try{await document.fonts.ready;const{renderMovie:U}=await ZM(async()=>{const{renderMovie:H}=await import("./export-DMGSJui1.js");return{renderMovie:H}},[],import.meta.url),{blob:L,type:w}=await U(o,e,a,c,y.signal,h);if(y.signal.aborted)return;M.current=URL.createObjectURL(L),p({url:M.current,type:w,size:L.size})}catch(U){y.signal.aborted||(m(U.message||"Export failed. Try 720p."),h(-1))}}const A=a.ratio==="16:9",S=c===1080?1920:1280;return F.jsxs(cl,{title:v?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[F.jsxs("p",{children:[A?S:c," × ",a.ratio==="9:16"?S:c,"  ·  ",a.seconds," ","seconds  ·  30 fps"]}),v?F.jsxs(F.Fragment,{children:[F.jsx("video",{controls:!0,playsInline:!0,src:v.url}),F.jsxs("a",{className:"primary wide",download:"wayfare-"+c+"p."+v.type,href:v.url,children:[F.jsx(Mx,{})," Download ",v.type.toUpperCase()," · ",(v.size/1e6).toFixed(1)," MB"]})]}):d<0?F.jsxs(F.Fragment,{children:[F.jsx("div",{className:"choice",children:[1080,720].map(y=>F.jsxs("button",{onClick:()=>f(y),className:c===y?"on":"",children:[y,"p ",y===1080?"Full HD":"HD"]},y))}),F.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&F.jsx("p",{className:"error",role:"alert",children:g}),F.jsxs("button",{className:"primary wide",onClick:T,children:["Create video ",F.jsx(Sx,{})]})]}):F.jsxs(F.Fragment,{children:[F.jsx("progress",{value:d,max:"1"}),F.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),F.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function s3(){const[o,e]=ae.useState(xx.stops),[a,s]=ae.useState({...cy,...xx.config}),[c,f]=ae.useState(),[d,h]=ae.useState("loading"),[g,m]=ae.useState(""),[v,p]=ae.useState(""),[x,M]=ae.useState(0),[T,A]=ae.useState(!1),[S,y]=ae.useState(""),[U,L]=ae.useState(""),[w,H]=ae.useState(""),P=ae.useRef(-1),B=ae.useRef(null),[q,D]=ae.useState(!0);ae.useEffect(()=>{U1().then(()=>h("ok")).catch(()=>h("failed"))},[]),ae.useEffect(()=>{try{localStorage.setItem(uy,JSON.stringify({stops:o,config:a}))}catch{D(!1)}},[o,a]),ae.useEffect(()=>{function tt(it){it.target.closest("[data-popup]")||p("")}const dt=it=>{it.key==="Escape"&&p("")};return document.addEventListener("pointerdown",tt),document.addEventListener("keydown",dt),()=>{document.removeEventListener("pointerdown",tt),document.removeEventListener("keydown",dt)}},[]);function C(tt=""){p(""),H(""),m(tt)}function V(tt){p(v===tt?"":tt)}function nt(tt){e(tt),p(""),A(!1),L(""),y(""),C()}function lt(tt){M(tt),C("search")}function _t(tt,dt){const it=o.slice();it[tt]=dt,e(it),p("")}function ft(tt,dt){if(tt<0||dt<0||dt>=o.length||tt===dt)return;const it=[...o];it.splice(dt,0,...it.splice(tt,1)),e(it),p("")}async function G(tt){try{await navigator.clipboard.writeText(tt),H("Copied"),setTimeout(()=>H(""),2200)}catch{document.querySelector("dialog textarea")?.select(),H("Selected — use Copy")}}const rt=F.jsxs("button",{className:"ai",onClick:()=>C("ai"),children:[F.jsx("span",{className:"magic",children:F.jsx(y1,{})}),F.jsxs("span",{children:[F.jsx("strong",{children:"Get AI prompt"}),F.jsx("small",{children:"Turn travel notes into an itinerary"})]}),F.jsx(RE,{})]}),j=()=>C();return F.jsxs(F.Fragment,{children:[F.jsxs("header",{children:[F.jsxs("div",{className:"brand",children:[F.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),F.jsxs("div",{className:"actions",children:[F.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>C("help"),children:[F.jsx(wE,{}),F.jsx("span",{children:"How it works"})]}),F.jsxs("button",{className:"primary export",disabled:!c||o.length<2,onClick:()=>C("export"),children:[F.jsx(Mx,{}),"Export video"]})]})]}),F.jsxs("main",{children:[F.jsxs("aside",{children:[F.jsxs("div",{className:"head",children:[F.jsxs("div",{className:"between",children:[F.jsx("h1",{children:"Your itinerary"}),F.jsxs("div",{className:"pop","data-popup":!0,children:[F.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>V("options"),children:F.jsx(BE,{})}),v==="options"&&F.jsxs("div",{className:"dropdown right",children:[F.jsxs("button",{onClick:()=>C("text"),disabled:!o.length,children:[F.jsx(HE,{}),"View as text"]}),F.jsxs("button",{onClick:()=>C("reset"),children:[F.jsx(bx,{}),"Restore example"]}),F.jsxs("button",{onClick:()=>C("clear"),disabled:!o.length,children:[F.jsx(A1,{}),"Clear itinerary"]})]})]})]}),F.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",F.jsx("i",{}),Yh(Cx(o))," km"]}),F.jsxs("div",{className:"choice",children:[F.jsxs("button",{className:T?"":"on",onClick:()=>A(!1),children:[F.jsx(jE,{}),"Manual"]}),F.jsxs("button",{className:T?"on":"",onClick:()=>A(!0),children:[F.jsx(UE,{}),"Paste itinerary"]})]})]}),F.jsx("div",{className:"scroll",ref:B,children:T?F.jsxs("div",{className:"paste",children:[F.jsx("h3",{children:"Paste your route"}),F.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",F.jsx("button",{className:"inline",onClick:()=>C("ai"),children:"AI prompt"}),"."]}),F.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+Wh,value:S,onChange:tt=>{y(tt.target.value),L("")}}),F.jsxs("div",{className:"between",children:[F.jsx("button",{className:"link",onClick:()=>{y(Wh),L("")},children:"Use example"}),F.jsx("button",{className:"link",onClick:()=>{y(Zc(o)),L("")},children:"Use current stops"})]}),U&&F.jsx("p",{className:"error",role:"alert",children:U}),F.jsxs("button",{className:"primary wide",disabled:!S.trim()||d==="loading",onClick:()=>{try{nt(N1(S))}catch(tt){L(tt.message)}},children:["Replace itinerary ",F.jsx(Sx,{})]}),F.jsx("p",{className:"hint",children:"Check the matched places after import. Add a country code to distinguish cities with the same name."})]}):F.jsxs(F.Fragment,{children:[!o.length&&F.jsxs("div",{className:"empty",children:[F.jsx(Ex,{}),F.jsx("h3",{children:"Where are you starting?"}),F.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),F.jsx("div",{className:"route",children:o.map((tt,dt)=>{const it=tt.place,Pt=vx[Eu.indexOf(tt.mode)];return F.jsxs("div",{className:"stop",onDragOver:It=>It.preventDefault(),onDrop:It=>{It.preventDefault(),ft(P.current,dt),P.current=-1},children:[dt>0&&F.jsx("div",{className:"leg",children:F.jsxs("div",{className:"pop","data-popup":!0,children:[F.jsxs("button",{className:"travel","aria-label":"Travel to "+it[0],onClick:()=>V("leg"+dt),children:[F.jsx(Pt,{}),tt.mode,F.jsx(jh,{})]}),v==="leg"+dt&&F.jsx("div",{className:"dropdown methods "+(dt>=3?"up":""),children:Eu.map((It,O)=>{const ct=vx[O];return F.jsxs("button",{onClick:()=>_t(dt,{...tt,mode:It}),children:[F.jsx(ct,{}),It,It===tt.mode&&F.jsx(ul,{})]},It)})})]})}),F.jsxs("div",{className:"entry",children:[F.jsxs("div",{className:"pop handle","data-popup":!0,children:[F.jsx("button",{draggable:!0,"aria-label":"Move "+it[0],title:"Drag or move stop",onClick:()=>V("move"+dt),onDragStart:It=>{P.current=dt,It.dataTransfer.setData("text/plain",String(dt))},onDragEnd:()=>P.current=-1,children:F.jsx(XE,{})}),v==="move"+dt&&F.jsxs("div",{className:"dropdown "+(dt>=3?"up":""),children:[F.jsxs("button",{disabled:!dt,onClick:()=>ft(dt,dt-1),children:[F.jsx(mE,{}),"Move up"]}),F.jsxs("button",{disabled:dt===o.length-1,onClick:()=>ft(dt,dt+1),children:[F.jsx(dE,{}),"Move down"]})]})]}),F.jsxs("button",{className:"place",onClick:()=>lt(dt),children:[F.jsx(fy,{p:it},it[1]),F.jsxs("div",{children:[F.jsxs("strong",{children:[it[0],it[5]?" · "+it[5]:""]}),F.jsx("span",{children:Fp(it[1])})]})]}),F.jsxs("label",{className:"date",title:"Edit arrival date",children:[F.jsx(SE,{}),Rx(tt.date)||"Date",F.jsx("input",{type:"date",value:tt.date,"aria-label":it[0]+" date",onClick:It=>{try{It.currentTarget.showPicker()}catch{}},onChange:It=>_t(dt,{...tt,date:It.target.value})})]}),F.jsx("button",{className:"icon remove","aria-label":"Remove "+it[0],onClick:()=>e(o.filter((It,O)=>dt!==O)),children:F.jsx(Ax,{})})]})]},dt)})}),F.jsxs("button",{className:"add",disabled:o.length>=fl,onClick:()=>lt(o.length),children:[F.jsx(Tx,{}),o.length>=fl?"120 stop limit":"Add stop"]})]})}),F.jsxs("div",{className:"foot",children:[rt,!q&&F.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),F.jsx(n3,{stops:o,config:a,setConfig:s,onReady:f,blocked:g==="export"})]}),g==="search"&&F.jsx(cl,{title:x===o.length?"Add stop":"Edit stop",close:j,children:F.jsx(a3,{ready:d,stop:o[x],choose:tt=>{const dt=x===o.length;_t(x,tt),j(),dt&&requestAnimationFrame(()=>B.current?.scrollTo({top:B.current.scrollHeight,behavior:"smooth"}))}})}),(g==="ai"||g==="text")&&F.jsxs(cl,{title:g==="ai"?"Get AI prompt":"Your itinerary as text",close:j,children:[F.jsx("p",{children:g==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),F.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:tt=>tt.currentTarget.select(),value:g==="ai"?_v:Zc(o)}),F.jsxs("div",{className:"buttons",children:[F.jsx("button",{className:"secondary",onClick:()=>{g==="text"&&y(Zc(o)),A(!0),j(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),F.jsxs("button",{className:"primary",onClick:()=>G(g==="ai"?_v:Zc(o)),children:[w?F.jsx(ul,{}):F.jsx(zE,{}),w||(g==="ai"?"Copy prompt":"Copy text")]})]})]}),g==="help"&&F.jsxs(cl,{title:"How it works",close:j,children:[F.jsx("h3",{children:"1. Build your route"}),F.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them."}),F.jsx("h3",{children:"2. Preview your journey"}),F.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),F.jsx("h3",{children:"3. Download your video"}),F.jsx("p",{children:"Choose a format and duration, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),F.jsxs("p",{className:"privacy",children:[F.jsx(p1,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),F.jsxs("small",{children:["Imagery by NASA Earth Observatory and modified Copernicus Sentinel data (2026). Terrain from NOAA ETOPO and Mapzen."," ",F.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",F.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),F.jsx("button",{className:"primary wide",onClick:j,children:"Got it"})]}),(g==="clear"||g==="reset")&&F.jsxs(cl,{title:g==="clear"?"Clear itinerary?":"Restore example?",close:j,children:[F.jsx("p",{children:"This will replace all stops and any text you have pasted."}),F.jsxs("div",{className:"buttons",children:[F.jsx("button",{className:"secondary",onClick:j,children:"Cancel"}),F.jsx("button",{className:"primary",onClick:()=>nt(g==="clear"?[]:Ru),children:g==="clear"?"Clear itinerary":"Restore example"})]})]}),g==="export"&&c&&F.jsx(r3,{renderer:c,config:a,stops:o,close:j})]})}rE.createRoot(document.getElementById("root")).render(F.jsx(s3,{}));export{WC as a,KC as i};
