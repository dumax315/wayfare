(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();const m1="modulepreload",g1=function(o,e){return new URL(o,e).href},y_={},v1=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(v){return Promise.all(v.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");l=m(i.map(v=>{if(v=g1(v,s),v in y_)return;y_[v]=!0;const p=v.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let b=d.length-1;b>=0;b--){const R=d[b];if(R.href===v&&(!p||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${y}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":m1,p||(S.as="script"),S.crossOrigin="",S.href=v,g&&S.setAttribute("nonce",g),document.head.appendChild(S),p)return new Promise((b,R)=>{S.addEventListener("load",b),S.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${v}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return l.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var vh={exports:{}},rl={};var S_;function _1(){if(S_)return rl;S_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return rl.Fragment=e,rl.jsx=i,rl.jsxs=i,rl}var M_;function x1(){return M_||(M_=1,vh.exports=_1()),vh.exports}var P=x1(),_h={exports:{}},de={};var E_;function y1(){if(E_)return de;E_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=S&&L[S]||L["@@iterator"],typeof L=="function"?L:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function N(L,Y,X){this.props=L,this.context=Y,this.refs=x,this.updater=X||R}N.prototype.isReactComponent={},N.prototype.setState=function(L,Y){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Y,"setState")},N.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function w(){}w.prototype=N.prototype;function A(L,Y,X){this.props=L,this.context=Y,this.refs=x,this.updater=X||R}var z=A.prototype=new w;z.constructor=A,M(z,N.prototype),z.isPureReactComponent=!0;var I=Array.isArray;function B(){}var q={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(L,Y,X){var Z=X.ref;return{$$typeof:o,type:L,key:Y,ref:Z!==void 0?Z:null,props:X}}function G(L,Y){return C(L.type,Y,L.props)}function it(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function ut(L){var Y={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(X){return Y[X]})}var ot=/\/+/g;function at(L,Y){return typeof L=="object"&&L!==null&&L.key!=null?ut(""+L.key):Y.toString(36)}function V(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(B,B):(L.status="pending",L.then(function(Y){L.status==="pending"&&(L.status="fulfilled",L.value=Y)},function(Y){L.status==="pending"&&(L.status="rejected",L.reason=Y)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function ct(L,Y,X,Z,Mt){var Nt=typeof L;(Nt==="undefined"||Nt==="boolean")&&(L=null);var Ct=!1;if(L===null)Ct=!0;else switch(Nt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(L.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=L._init,ct(Ct(L._payload),Y,X,Z,Mt)}}if(Ct)return Mt=Mt(L),Ct=Z===""?"."+at(L,0):Z,I(Mt)?(X="",Ct!=null&&(X=Ct.replace(ot,"$&/")+"/"),ct(Mt,Y,X,"",function(H){return H})):Mt!=null&&(it(Mt)&&(Mt=G(Mt,X+(Mt.key==null||L&&L.key===Mt.key?"":(""+Mt.key).replace(ot,"$&/")+"/")+Ct)),Y.push(Mt)),1;Ct=0;var xt=Z===""?".":Z+":";if(I(L))for(var Ft=0;Ft<L.length;Ft++)Z=L[Ft],Nt=xt+at(Z,Ft),Ct+=ct(Z,Y,X,Nt,Mt);else if(Ft=b(L),typeof Ft=="function")for(L=Ft.call(L),Ft=0;!(Z=L.next()).done;)Z=Z.value,Nt=xt+at(Z,Ft++),Ct+=ct(Z,Y,X,Nt,Mt);else if(Nt==="object"){if(typeof L.then=="function")return ct(V(L),Y,X,Z,Mt);throw Y=String(L),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function W(L,Y,X){if(L==null)return L;var Z=[],Mt=0;return ct(L,Z,"","",function(Nt){return Y.call(X,Nt,Mt++)}),Z}function _t(L){if(L._status===-1){var Y=L._result,X=Y();X.then(function(Z){(L._status===0||L._status===-1)&&(L._status=1,L._result=Z,X.status===void 0&&(X.status="fulfilled",X.value=Z))},function(Z){(L._status===0||L._status===-1)&&(L._status=2,L._result=Z,X.status===void 0&&(X.status="rejected",X.reason=Z))}),L._status===-1&&(L._status=0,L._result=X)}if(L._status===1)return L._result.default;throw L._result}var St=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function ft(L){var Y=q.T,X={};X.types=Y!==null?Y.types:null,q.T=X;try{var Z=L(),Mt=q.S;Mt!==null&&Mt(X,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(B,St)}catch(Nt){St(Nt)}finally{Y!==null&&X.types!==null&&(Y.types=X.types),q.T=Y}}function Ut(L){var Y=q.T;if(Y!==null){var X=Y.types;X===null?Y.types=[L]:X.indexOf(L)===-1&&X.push(L)}else ft(Ut.bind(null,L))}var Et={map:W,forEach:function(L,Y,X){W(L,function(){Y.apply(this,arguments)},X)},count:function(L){var Y=0;return W(L,function(){Y++}),Y},toArray:function(L){return W(L,function(Y){return Y})||[]},only:function(L){if(!it(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return de.Activity=p,de.Children=Et,de.Component=N,de.Fragment=i,de.Profiler=l,de.PureComponent=A,de.StrictMode=s,de.Suspense=g,de.ViewTransition=y,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,de.__COMPILER_RUNTIME={__proto__:null,c:function(L){return q.H.useMemoCache(L)}},de.addTransitionType=Ut,de.cache=function(L){return function(){return L.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(L,Y,X){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Z=M({},L.props),Mt=L.key;if(Y!=null)for(Nt in Y.key!==void 0&&(Mt=""+Y.key),Y)!U.call(Y,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&Y.ref===void 0||(Z[Nt]=Y[Nt]);var Nt=arguments.length-2;if(Nt===1)Z.children=X;else if(1<Nt){for(var Ct=Array(Nt),xt=0;xt<Nt;xt++)Ct[xt]=arguments[xt+2];Z.children=Ct}return C(L.type,Mt,Z)},de.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:f,_context:L},L},de.createElement=function(L,Y,X){var Z,Mt={},Nt=null;if(Y!=null)for(Z in Y.key!==void 0&&(Nt=""+Y.key),Y)U.call(Y,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(Mt[Z]=Y[Z]);var Ct=arguments.length-2;if(Ct===1)Mt.children=X;else if(1<Ct){for(var xt=Array(Ct),Ft=0;Ft<Ct;Ft++)xt[Ft]=arguments[Ft+2];Mt.children=xt}if(L&&L.defaultProps)for(Z in Ct=L.defaultProps,Ct)Mt[Z]===void 0&&(Mt[Z]=Ct[Z]);return C(L,Nt,Mt)},de.createRef=function(){return{current:null}},de.forwardRef=function(L){return{$$typeof:h,render:L}},de.isValidElement=it,de.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:_t}},de.memo=function(L,Y){return{$$typeof:m,type:L,compare:Y===void 0?null:Y}},de.startTransition=ft,de.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},de.use=function(L){return q.H.use(L)},de.useActionState=function(L,Y,X){return q.H.useActionState(L,Y,X)},de.useCallback=function(L,Y){return q.H.useCallback(L,Y)},de.useContext=function(L){return q.H.useContext(L)},de.useDebugValue=function(){},de.useDeferredValue=function(L,Y){return q.H.useDeferredValue(L,Y)},de.useEffect=function(L,Y){return q.H.useEffect(L,Y)},de.useEffectEvent=function(L){return q.H.useEffectEvent(L)},de.useId=function(){return q.H.useId()},de.useImperativeHandle=function(L,Y,X){return q.H.useImperativeHandle(L,Y,X)},de.useInsertionEffect=function(L,Y){return q.H.useInsertionEffect(L,Y)},de.useLayoutEffect=function(L,Y){return q.H.useLayoutEffect(L,Y)},de.useMemo=function(L,Y){return q.H.useMemo(L,Y)},de.useOptimistic=function(L,Y){return q.H.useOptimistic(L,Y)},de.useReducer=function(L,Y,X){return q.H.useReducer(L,Y,X)},de.useRef=function(L){return q.H.useRef(L)},de.useState=function(L){return q.H.useState(L)},de.useSyncExternalStore=function(L,Y,X){return q.H.useSyncExternalStore(L,Y,X)},de.useTransition=function(){return q.H.useTransition()},de.version="19.3.1",de}var T_;function Qp(){return T_||(T_=1,_h.exports=y1()),_h.exports}var Zt=Qp(),xh={exports:{}},sl={},yh={exports:{}},Sh={};var b_;function S1(){return b_||(b_=1,(function(o){function e(V,ct){var W=V.length;V.push(ct);t:for(;0<W;){var _t=W-1>>>1,St=V[_t];if(0<l(St,ct))V[_t]=ct,V[W]=St,W=_t;else break t}}function i(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var ct=V[0],W=V.pop();if(W!==ct){V[0]=W;t:for(var _t=0,St=V.length,ft=St>>>1;_t<ft;){var Ut=2*(_t+1)-1,Et=V[Ut],L=Ut+1,Y=V[L];if(0>l(Et,W))L<St&&0>l(Y,Et)?(V[_t]=Y,V[L]=W,_t=L):(V[_t]=Et,V[Ut]=W,_t=Ut);else if(L<St&&0>l(Y,W))V[_t]=Y,V[L]=W,_t=L;else break t}}return ct}function l(V,ct){var W=V.sortIndex-ct.sortIndex;return W!==0?W:V.id-ct.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],v=1,p=null,y=3,S=!1,b=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function A(V){for(var ct=i(m);ct!==null;){if(ct.callback===null)s(m);else if(ct.startTime<=V)s(m),ct.sortIndex=ct.expirationTime,e(g,ct);else break;ct=i(m)}}function z(V){if(R=!1,A(V),!b)if(i(g)!==null)b=!0,I||(I=!0,it());else{var ct=i(m);ct!==null&&at(z,ct.startTime-V)}}var I=!1,B=-1,q=5,U=-1;function C(){return M?!0:!(o.unstable_now()-U<q)}function G(){if(M=!1,I){var V=o.unstable_now();U=V;var ct=!0;try{t:{b=!1,R&&(R=!1,N(B),B=-1),S=!0;var W=y;try{e:{for(A(V),p=i(g);p!==null&&!(p.expirationTime>V&&C());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,y=p.priorityLevel;var St=_t(p.expirationTime<=V);if(V=o.unstable_now(),typeof St=="function"){p.callback=St,A(V),ct=!0;break e}p===i(g)&&s(g),A(V)}else s(g);p=i(g)}if(p!==null)ct=!0;else{var ft=i(m);ft!==null&&at(z,ft.startTime-V),ct=!1}}break t}finally{p=null,y=W,S=!1}ct=void 0}}finally{ct?it():I=!1}}}var it;if(typeof w=="function")it=function(){w(G)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,ot=ut.port2;ut.port1.onmessage=G,it=function(){ot.postMessage(null)}}else it=function(){x(G,0)};function at(V,ct){B=x(function(){V(o.unstable_now())},ct)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(V){switch(y){case 1:case 2:case 3:var ct=3;break;default:ct=y}var W=y;y=ct;try{return V()}finally{y=W}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(V,ct){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var W=y;y=V;try{return ct()}finally{y=W}},o.unstable_scheduleCallback=function(V,ct,W){var _t=o.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?_t+W:_t):W=_t,V){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=W+St,V={id:v++,callback:ct,priorityLevel:V,startTime:W,expirationTime:St,sortIndex:-1},W>_t?(V.sortIndex=W,e(m,V),i(g)===null&&V===i(m)&&(R?(N(B),B=-1):R=!0,at(z,W-_t))):(V.sortIndex=St,e(g,V),b||S||(b=!0,I||(I=!0,it()))),V},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(V){var ct=y;return function(){var W=y;y=ct;try{return V.apply(this,arguments)}finally{y=W}}}})(Sh)),Sh}var A_;function M1(){return A_||(A_=1,yh.exports=S1()),yh.exports}var Mh={exports:{}},wn={};var R_;function E1(){if(R_)return wn;R_=1;var o=Qp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:v,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,y)},wn.flushSync=function(v){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:R}):y==="script"&&s.d.X(v,{crossOrigin:S,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},wn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(v,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,p){return v(p)},wn.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var C_;function T1(){if(C_)return Mh.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Mh.exports=E1(),Mh.exports}var w_;function b1(){if(w_)return sl;w_=1;var o=M1(),e=Qp(),i=T1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===r)return g(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var _=!1,T=c.child;T;){if(T===a){_=!0,a=c,r=u;break}if(T===r){_=!0,r=c,a=u;break}T=T.sibling}if(!_){for(T=u.child;T;){if(T===a){_=!0,a=u,r=c;break}if(T===r){_=!0,r=u,a=c;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,N=null;function w(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function A(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(x=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var B=Object.assign,q=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),at=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),ct=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),ft=Symbol.for("react.activity"),Ut=Symbol.for("react.legacy_hidden"),Et=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),X=Symbol.iterator;function Z(t){return t===null||typeof t!="object"?null:(t=X&&t[X]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ut:return"Profiler";case it:return"StrictMode";case ct:return"Suspense";case W:return"SuspenseList";case ft:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case at:return t.displayName||"Context";case ot:return(t._context.displayName||"Context")+".Consumer";case V:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Ct=Array.isArray,xt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},Ee=[],Yt=-1;function Qt(t){return{current:t}}function Lt(t){0>Yt||(t.current=Ee[Yt],Ee[Yt]=null,Yt--)}function ae(t,n){Yt++,Ee[Yt]=t.current,t.current=n}var Ht=Qt(null),Ot=Qt(null),re=Qt(null),fe=Qt(null);function O(t,n){switch(ae(re,n),ae(Ot,t),ae(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?wv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=wv(n),t=Dv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Ht),ae(Ht,t)}function E(){Lt(Ht),Lt(Ot),Lt(re)}function tt(t){var n=t.memoizedState;n!==null&&(Bs._currentValue=n.memoizedState,ae(fe,t)),n=Ht.current;var a=Dv(n,t.type);n!==a&&(ae(Ot,t),ae(Ht,a))}function mt(t){Ot.current===t&&(Lt(Ht),Lt(Ot)),fe.current===t&&(Lt(fe),Bs._currentValue=H)}var Tt,pt;function Gt(t){if(Tt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Tt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+t+pt}var Dt=!1;function Jt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Bt){var K=Bt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Bt){K=Bt}vt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){K=Bt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Bt){if(Bt&&K&&typeof Bt.stack=="string")return[Bt.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],T=u[1];if(_&&T){var F=_.split(`
`),J=T.split(`
`);for(c=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(r===F.length||c===J.length)for(r=F.length-1,c=J.length-1;1<=r&&0<=c&&F[r]!==J[c];)c--;for(;1<=r&&0<=c;r--,c--)if(F[r]!==J[c]){if(r!==1||c!==1)do if(r--,c--,0>c||F[r]!==J[c]){var st=`
`+F[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Gt(a):""}function ne(t,n){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==n&&n!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return Jt(t.type,!1);case 11:return Jt(t.type.render,!1);case 1:return Jt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=ne(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var zt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,qt=o.unstable_cancelCallback,Vt=o.unstable_shouldYield,pe=o.unstable_requestPaint,j=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,It=o.unstable_ImmediatePriority,Kt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,ee=o.unstable_IdlePriority,he=o.log,Xe=o.unstable_setDisableYieldValue,Ae=null,en=null;function pn(t){if(typeof he=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ae,t)}catch{}}var Dn=Math.clz32?Math.clz32:Nl,Ji=Math.log,mo=Math.LN2;function Nl(t){return t>>>=0,t===0?32:31-(Ji(t)/mo|0)|0}var hr=256,$i=262144,pr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function mr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~u,r!==0?c=li(r):(_&=T,_!==0?c=li(_):a||(a=T&~t,a!==0&&(c=li(a))))):(T=r&~u,T!==0?c=li(T):_!==0?c=li(_):a||(a=r&~t,a!==0&&(c=li(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ll(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),c=1<<r;n|=t[r],a&=~c}return n}function Xu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=pr;return pr<<=1,(pr&62914560)===0&&(pr=4194304),t}function go(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ju(t,n,a,r,c,u){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,F=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var st=31-Dn(a),vt=1<<st;T[st]=0,F[st]=-1;var K=J[st];if(K!==null)for(J[st]=null,st=0;st<K.length;st++){var rt=K[st];rt!==null&&(rt.lane&=-536870913)}a&=~vt}r!==0&&D(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function dt(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function et(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:h_(t.type))}function kt(t,n){var a=Ft.p;try{return Ft.p=t,n()}finally{Ft.p=a}}var jt=Math.random().toString(36).slice(2),Pt="__reactFiber$"+jt,$t="__reactProps$"+jt,ce="__reactContainer$"+jt,oe="__reactEvents$"+jt,Me="__reactListeners$"+jt,Be="__reactHandles$"+jt,$e="__reactResources$"+jt,ze="__reactMarker$"+jt,Ue="__reactLoad$"+jt;function le(t){delete t[Pt],delete t[$t],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Pt])return n;for(var a=t.parentNode;a;){if(n=a[ce]||a[Pt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Yv(t);t!==null;){if(a=t[Pt])return a;t=Yv(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[Pt]||t[ce]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function ba(t){t[Ue]=void 0}var Ke=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),es={},zi={};function Oy(t){return zt.call(zi,t)?!0:zt.call(es,t)?!1:Un.test(t)?zi[t]=!0:(es[t]=!0,!1)}var Le=!1;function mm(){var t=Le;return Le=!1,t}function zl(t,n,a){if(Oy(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function gm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function zy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qu(t){if(!t._valueTracker){var n=gm(t)?"checked":"value";t._valueTracker=zy(t,n,""+t[n])}}function vm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=gm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Py=/[\n"\\]/g;function ci(t){return t.replace(Py,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Yu(t,n,a,r,c,u,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Wu(t,Kn(t.value)):Wu(t,Kn(n)):a!=null?Wu(t,Kn(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+Kn(T):t.removeAttribute("name")}function _m(t,n,a,r,c,u,_,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){qu(t);return}a=a!=null?""+Kn(a):"",n=n!=null?""+Kn(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),qu(t)}function Wu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ns(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function xm(t,n,a){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kn(a):""}function ym(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),qu(t)}function is(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Iy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Iy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Sm(t,c,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&Sm(t,u,n[u])}function Zu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var By=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return Fy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var Ku=null;function Qu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var as=null,rs=null;function Em(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[$t]||null;t:switch(t=n.stateNode,n.type){case"input":if(Yu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[$t]||null;if(!c)throw Error(s(90));Yu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&vm(r)}break t;case"textarea":xm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ns(t,!!a.multiple,n,!1)}}}var Ju=!1;function Tm(t,n,a){if(Ju)return t(n,a);Ju=!0;try{var r=t(n);return r}finally{if(Ju=!1,(as!==null||rs!==null)&&(Ic(),as&&(n=as,t=rs,rs=as=null,Em(n),t)))for(n=0;n<t.length;n++)Em(t[n])}}function vo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[$t]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$u=!1;if(ea)try{var _o={};Object.defineProperty(_o,"passive",{get:function(){$u=!0}}),window.addEventListener("test",_o,_o),window.removeEventListener("test",_o,_o)}catch{$u=!1}var Aa=null,tf=null,Bl=null;function bm(){if(Bl)return Bl;var t,n=tf,a=n.length,r,c="value"in Aa?Aa.value:Aa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[u-r];r++);return Bl=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Am(){return!1}function In(t){function n(a,r,c,u,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hl:Am,this.isPropagationStopped=Am,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=In(Ra),xo=B({},Ra,{view:0,detail:0}),Hy=In(xo),ef,nf,yo,Vl=B({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==yo&&(yo&&t.type==="mousemove"?(ef=t.screenX-yo.screenX,nf=t.screenY-yo.screenY):nf=ef=0,yo=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),Rm=In(Vl),Gy=B({},Vl,{dataTransfer:0}),Vy=In(Gy),ky=B({},xo,{relatedTarget:0}),af=In(ky),Xy=B({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),jy=In(Xy),qy=B({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yy=In(qy),Wy=B({},Ra,{data:0}),Cm=In(Wy),Zy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ky={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Qy[t])?!!n[t]:!1}function rf(){return Jy}var $y=B({},xo,{key:function(t){if(t.key){var n=Zy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ky[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),tS=In($y),eS=B({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=In(eS),nS=B({},Ra,{submitter:0}),iS=In(nS),aS=B({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),rS=In(aS),sS=B({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),oS=In(sS),lS=B({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),cS=In(lS),uS=B({},Ra,{newState:0,oldState:0,source:0}),fS=In(uS),dS=[9,13,27,32],sf=ea&&"CompositionEvent"in window,So=null;ea&&"documentMode"in document&&(So=document.documentMode);var hS=ea&&"TextEvent"in window&&!So,Dm=ea&&(!sf||So&&8<So&&11>=So),Um=" ",Nm=!1;function Lm(t,n){switch(t){case"keyup":return dS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Om(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function pS(t,n){switch(t){case"compositionend":return Om(n);case"keypress":return n.which!==32?null:(Nm=!0,Um);case"textInput":return t=n.data,t===Um&&Nm?null:t;default:return null}}function mS(t,n){if(ss)return t==="compositionend"||!sf&&Lm(t,n)?(t=bm(),Bl=tf=Aa=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dm&&n.locale!=="ko"?null:n.data;default:return null}}var gS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!gS[t.type]:n==="textarea"}function Pm(t,n,a,r){as?rs?rs.push(r):rs=[r]:as=r,n=kc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Mo=null,Eo=null;function vS(t){Ev(t,0)}function kl(t){var n=mn(t);if(vm(n))return t}function Im(t,n){if(t==="change")return n}var Bm=!1;if(ea){var of;if(ea){var lf="oninput"in document;if(!lf){var Fm=document.createElement("div");Fm.setAttribute("oninput","return;"),lf=typeof Fm.oninput=="function"}of=lf}else of=!1;Bm=of&&(!document.documentMode||9<document.documentMode)}function Hm(){Mo&&(Mo.detachEvent("onpropertychange",Gm),Eo=Mo=null)}function Gm(t){if(t.propertyName==="value"&&kl(Eo)){var n=[];Pm(n,Eo,t,Qu(t)),Tm(vS,n)}}function _S(t,n,a){t==="focusin"?(Hm(),Mo=n,Eo=a,Mo.attachEvent("onpropertychange",Gm)):t==="focusout"&&Hm()}function xS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Eo)}function yS(t,n){if(t==="click")return kl(n)}function SS(t,n){if(t==="input"||t==="change")return kl(n)}function MS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:MS;function To(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!zt.call(n,c)||!Qn(t[c],n[c]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Vm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function km(t,n){var a=Vm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Vm(a)}}function Xm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Xm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function uf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ES=ea&&"documentMode"in document&&11>=document.documentMode,os=null,ff=null,bo=null,df=!1;function qm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;df||os==null||os!==cf(r)||(r=os,"selectionStart"in r&&uf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),bo&&To(bo,r)||(bo=r,r=kc(ff,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=os)))}function vr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ls={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionrun:vr("Transition","TransitionRun"),transitionstart:vr("Transition","TransitionStart"),transitioncancel:vr("Transition","TransitionCancel"),transitionend:vr("Transition","TransitionEnd")},hf={},Ym={};ea&&(Ym=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function _r(t){if(hf[t])return hf[t];if(!ls[t])return t;var n=ls[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Ym)return hf[t]=n[a];return t}var Wm=_r("animationend"),Zm=_r("animationiteration"),Km=_r("animationstart"),TS=_r("transitionrun"),bS=_r("transitionstart"),AS=_r("transitioncancel"),Qm=_r("transitionend"),Jm=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function yi(t,n){Jm.set(t,n),ln(n,[t])}var RS=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var a=RS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function $m(t){if(t==null||typeof t=="string")return t;var n=null,a=Cs;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ia(t,n){return t=$m(t),n=$m(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],cs=0,mf=0;function jl(){for(var t=cs,n=mf=cs=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}u!==0&&tg(a,c,u)}}function ql(t,n,a,r){ui[cs++]=t,ui[cs++]=n,ui[cs++]=a,ui[cs++]=r,mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gf(t,n,a,r){return ql(t,n,a,r),Yl(t)}function xr(t,n){return ql(t,null,null,n),Yl(t)}function tg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Dn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<Yo)throw Yo=0,Pc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var us={};function CS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,r){return new CS(t,n,a,r)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function eg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,r,c,u){var _=0;if(r=t,typeof r=="function")vf(r)&&(_=1);else if(typeof r=="string")_=n1(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case ft:return t=Vn(31,a,n,c),t.elementType=ft,t.lanes=u,t;case G:return yr(a.children,c,u,n);case it:_=8,c|=24;break;case ut:return t=Vn(12,a,n,c|2),t.elementType=ut,t.lanes=u,t;case ct:return t=Vn(13,a,n,c),t.elementType=ct,t.lanes=u,t;case W:return t=Vn(19,a,n,c),t.elementType=W,t.lanes=u,t;case Ut:case L:return t=c|32,t=Vn(30,a,n,t),t.elementType=L,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case at:_=10;break t;case ot:_=9;break t;case V:_=11;break t;case _t:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function yr(t,n,a,r){return t=Vn(7,t,r,n),t.lanes=a,t}function _f(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function ng(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function xf(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var ig=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=ig.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},ig.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var fs=[],ds=0,Zl=null,Ao=0,di=[],hi=0,Ca=null,Ii=1,Bi="";function ra(t,n){fs[ds++]=Ao,fs[ds++]=Zl,Zl=t,Ao=n}function ag(t,n,a){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ca=t;var r=Ii;t=Bi;var c=32-Dn(r)-1;r&=~(1<<c),a+=1;var u=32-Dn(n)+c;if(30<u){var _=c-c%5;u=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Ii=1<<32-Dn(n)+c|a<<c|r,Bi=u+t}else Ii=1<<u|a<<c|r,Bi=t}function Kl(t){t.return!==null&&(ra(t,1),ag(t,1,0))}function yf(t){for(;t===Zl;)Zl=fs[--ds],fs[ds]=null,Ao=fs[--ds],fs[ds]=null;for(;t===Ca;)Ca=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function rg(t,n){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ii=n.id,Bi=n.overflow,Ca=t}var yn=null,Qe=null,Se=!1,wa=null,pi=!1,Sf=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(fi(n,t)),Sf}function sg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Pt]=t,n[$t]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<Zo.length;a++)be(Zo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),_m(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),ym(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Rv(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Da(t,!0)}function Ql(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function hs(t){if(t!==yn)return!1;if(!Se)return Ql(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Qd(t.type,t.memoizedProps)),a=!a),a&&Qe&&Da(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=qv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=qv(t)}else n===27?(n=Qe,qa(t.type)?(t=sh,sh=null,Qe=t):Qe=n):Qe=yn?gi(t.stateNode.nextSibling):null;return!0}function Sr(){Qe=yn=null,Se=!1}function Mf(){var t=wa;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),wa=null),t}function Ro(t){wa===null?wa=[t]:wa.push(t)}var Ef=Qt(null),Mr=null,sa=null;function Ua(t,n,a){ae(Ef,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=Ef.current,Lt(Ef)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var _=c.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=c;for(var F=0;F<n.length;F++)if(T.context===n[F]){u.lanes|=a,T=u.alternate,T!==null&&(T.lanes|=a),Jl(u.return,a,t),r||(_=null);break t}u=T.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,u=_.alternate,u!==null&&(u.lanes|=a),Jl(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),Jl(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Er(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=c.type;Qn(c.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(c===fe.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Bs):t=[Bs])}c=c.return}return t!==null&&Tf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return og(Mr,t)}function tc(t,n){return Mr===null&&Tr(t),og(t,n)}function og(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(s(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var wS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},DS=o.unstable_scheduleCallback,US=o.unstable_NormalPriority,cn={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new wS,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&DS(US,function(){t.controller.abort()})}function lg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var wo=null;function NS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,Af=0,br=0,ps=null;function LS(t,n){if(Do===null){var a=Do=[];Af=0,br=Vd(),ps={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Af++,n.then(cg,cg),n}function cg(){if(--Af===0&&(wo=null,Do!==null)){ps!==null&&(ps.status="fulfilled");var t=Do;Do=null,br=0,ps=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function OS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var ug=xt.S;xt.S=function(t,n){if(nv=j(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&LS(t,n),wo!==null)for(var a=Ns;a!==null;)lg(a,wo),a=a.next;if(a=t.types,a!==null){for(var r=Ns;r!==null;)lg(r,a),r=r.next;if(br!==0){r=wo,r===null&&(r=wo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}ug!==null&&ug(t,n)};var Ar=Qt(null);function Rf(){var t=Ar.current;return t!==null?t:Ze.pooledCache}function ec(t,n){n===null?ae(Ar,Ar.current):ae(Ar,n.pool)}function fg(){var t=Rf();return t===null?null:{parent:cn._currentValue,pool:t}}var ms=Error(s(460)),Cf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function dg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function hg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,mg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,mg(t),t}throw Cr=n,ms}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cr=a,ms):a}}var Cr=null;function pg(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function mg(t){if(t===ms||t===nc)throw Error(s(483))}var gs=null,Uo=0;function ac(t){var n=Uo;return Uo+=1,gs===null&&(gs=[]),hg(gs,t,n)}function Na(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function rc(t,n){throw n.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function gg(t){function n(Q,k){if(t){var nt=Q.deletions;nt===null?(Q.deletions=[k],Q.flags|=16):nt.push(k)}}function a(Q,k){if(!t)return null;for(;k!==null;)n(Q,k),k=k.sibling;return null}function r(Q){for(var k=new Map;Q!==null;)Q.key===null?k.set(Q.index,Q):k.set(Q.key,Q),Q=Q.sibling;return k}function c(Q,k){return Q=aa(Q,k),Q.index=0,Q.sibling=null,Q}function u(Q,k,nt){return Q.index=nt,t?(nt=Q.alternate,nt!==null?(nt=nt.index,nt<k?(Q.flags|=2,k):nt):(Q.flags|=134217730,k)):(Q.flags|=1048576,k)}function _(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function T(Q,k,nt,gt){return k===null||k.tag!==6?(k=_f(nt,Q.mode,gt),k.return=Q,k):(k=c(k,nt),k.return=Q,k)}function F(Q,k,nt,gt){var Wt=nt.type;return Wt===G?(Q=st(Q,k,nt.props.children,gt,nt.key),Na(Q,nt),Q):k!==null&&(k.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===St&&Rr(Wt)===k.type)?(k=c(k,nt.props),Na(k,nt),k.return=Q,k):(k=Wl(nt.type,nt.key,nt.props,null,Q.mode,gt),Na(k,nt),k.return=Q,k)}function J(Q,k,nt,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=xf(nt,Q.mode,gt),k.return=Q,k):(k=c(k,nt.children||[]),k.return=Q,k)}function st(Q,k,nt,gt,Wt){return k===null||k.tag!==7?(k=yr(nt,Q.mode,gt,Wt),k.return=Q,k):(k=c(k,nt),k.return=Q,k)}function vt(Q,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=_f(""+k,Q.mode,nt),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case U:return nt=Wl(k.type,k.key,k.props,null,Q.mode,nt),Na(nt,k),nt.return=Q,nt;case C:return k=xf(k,Q.mode,nt),k.return=Q,k;case St:return k=Rr(k),vt(Q,k,nt)}if(Ct(k)||Z(k))return k=yr(k,Q.mode,nt,null),k.return=Q,k;if(typeof k.then=="function")return vt(Q,ac(k),nt);if(k.$$typeof===at)return vt(Q,tc(Q,k),nt);rc(Q,k)}return null}function K(Q,k,nt,gt){var Wt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Wt!==null?null:T(Q,k,""+nt,gt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:return nt.key===Wt?F(Q,k,nt,gt):null;case C:return nt.key===Wt?J(Q,k,nt,gt):null;case St:return nt=Rr(nt),K(Q,k,nt,gt)}if(Ct(nt)||Z(nt))return Wt!==null?null:st(Q,k,nt,gt,null);if(typeof nt.then=="function")return K(Q,k,ac(nt),gt);if(nt.$$typeof===at)return K(Q,k,tc(Q,nt),gt);rc(Q,nt)}return null}function rt(Q,k,nt,gt,Wt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Q=Q.get(nt)||null,T(k,Q,""+gt,Wt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case U:return Q=Q.get(gt.key===null?nt:gt.key)||null,F(k,Q,gt,Wt);case C:return Q=Q.get(gt.key===null?nt:gt.key)||null,J(k,Q,gt,Wt);case St:return gt=Rr(gt),rt(Q,k,nt,gt,Wt)}if(Ct(gt)||Z(gt))return Q=Q.get(nt)||null,st(k,Q,gt,Wt,null);if(typeof gt.then=="function")return rt(Q,k,nt,ac(gt),Wt);if(gt.$$typeof===at)return rt(Q,k,nt,tc(k,gt),Wt);rc(k,gt)}return null}function Bt(Q,k,nt,gt){for(var Wt=null,Ce=null,se=k,ue=k=0,dn=null;se!==null&&ue<nt.length;ue++){se.index>ue?(dn=se,se=null):dn=se.sibling;var De=K(Q,se,nt[ue],gt);if(De===null){se===null&&(se=dn);break}t&&se&&De.alternate===null&&n(Q,se),k=u(De,k,ue),Ce===null?Wt=De:Ce.sibling=De,Ce=De,se=dn}if(ue===nt.length)return a(Q,se),Se&&ra(Q,ue),Wt;if(se===null){for(;ue<nt.length;ue++)se=vt(Q,nt[ue],gt),se!==null&&(k=u(se,k,ue),Ce===null?Wt=se:Ce.sibling=se,Ce=se);return Se&&ra(Q,ue),Wt}for(se=r(se);ue<nt.length;ue++)dn=rt(se,Q,ue,nt[ue],gt),dn!==null&&(t&&(De=dn.alternate,De!==null&&se.delete(De.key===null?ue:De.key)),k=u(dn,k,ue),Ce===null?Wt=dn:Ce.sibling=dn,Ce=dn);return t&&se.forEach(function(Qa){return n(Q,Qa)}),Se&&ra(Q,ue),Wt}function te(Q,k,nt,gt){if(nt==null)throw Error(s(151));for(var Wt=null,Ce=null,se=k,ue=k=0,dn=null,De=nt.next();se!==null&&!De.done;ue++,De=nt.next()){se.index>ue?(dn=se,se=null):dn=se.sibling;var Qa=K(Q,se,De.value,gt);if(Qa===null){se===null&&(se=dn);break}t&&se&&Qa.alternate===null&&n(Q,se),k=u(Qa,k,ue),Ce===null?Wt=Qa:Ce.sibling=Qa,Ce=Qa,se=dn}if(De.done)return a(Q,se),Se&&ra(Q,ue),Wt;if(se===null){for(;!De.done;ue++,De=nt.next())De=vt(Q,De.value,gt),De!==null&&(k=u(De,k,ue),Ce===null?Wt=De:Ce.sibling=De,Ce=De);return Se&&ra(Q,ue),Wt}for(se=r(se);!De.done;ue++,De=nt.next())De=rt(se,Q,ue,De.value,gt),De!==null&&(t&&(dn=De.alternate,dn!==null&&se.delete(dn.key===null?ue:dn.key)),k=u(De,k,ue),Ce===null?Wt=De:Ce.sibling=De,Ce=De);return t&&se.forEach(function(p1){return n(Q,p1)}),Se&&ra(Q,ue),Wt}function ge(Q,k,nt,gt){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case U:t:{for(var Wt=nt.key;k!==null;){if(k.key===Wt){if(Wt=nt.type,Wt===G){if(k.tag===7){a(Q,k.sibling),gt=c(k,nt.props.children),Na(gt,nt),gt.return=Q,Q=gt;break t}}else if(k.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===St&&Rr(Wt)===k.type){a(Q,k.sibling),gt=c(k,nt.props),Na(gt,nt),gt.return=Q,Q=gt;break t}a(Q,k);break}else n(Q,k);k=k.sibling}nt.type===G?(gt=yr(nt.props.children,Q.mode,gt,nt.key),Na(gt,nt),gt.return=Q,Q=gt):(gt=Wl(nt.type,nt.key,nt.props,null,Q.mode,gt),Na(gt,nt),gt.return=Q,Q=gt)}return _(Q);case C:t:{for(Wt=nt.key;k!==null;){if(k.key===Wt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(Q,k.sibling),gt=c(k,nt.children||[]),gt.return=Q,Q=gt;break t}else{a(Q,k);break}else n(Q,k);k=k.sibling}gt=xf(nt,Q.mode,gt),gt.return=Q,Q=gt}return _(Q);case St:return nt=Rr(nt),ge(Q,k,nt,gt)}if(Ct(nt))return Bt(Q,k,nt,gt);if(Z(nt)){if(Wt=Z(nt),typeof Wt!="function")throw Error(s(150));return nt=Wt.call(nt),te(Q,k,nt,gt)}if(typeof nt.then=="function")return ge(Q,k,ac(nt),gt);if(nt.$$typeof===at)return ge(Q,k,tc(Q,nt),gt);rc(Q,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(Q,k.sibling),gt=c(k,nt),gt.return=Q,Q=gt):(a(Q,k),gt=_f(nt,Q.mode,gt),gt.return=Q,Q=gt),_(Q)):a(Q,k)}return function(Q,k,nt,gt){try{Uo=0;var Wt=ge(Q,k,nt,gt);return gs=null,Wt}catch(se){if(se===ms||se===nc)throw se;var Ce=Vn(29,se,null,Q.mode);return Ce.lanes=gt,Ce.return=Q,Ce}}}var wr=gg(!0),vg=gg(!1),La=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Yl(t),tg(t,null,a),n}return ql(t,r,n,a),Yl(t)}function No(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function Uf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=_:u=u.next=_,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nf=!1;function Lo(){if(Nf){var t=ps;if(t!==null)throw t}}function Oo(t,n,a,r){Nf=!1;var c=t.updateQueue;La=!1;var u=c.firstBaseUpdate,_=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var F=T,J=F.next;F.next=null,_===null?u=J:_.next=J,_=F;var st=t.alternate;st!==null&&(st=st.updateQueue,T=st.lastBaseUpdate,T!==_&&(T===null?st.firstBaseUpdate=J:T.next=J,st.lastBaseUpdate=F))}if(u!==null){var vt=c.baseState;_=0,st=J=F=null,T=u;do{var K=T.lane&-536870913,rt=K!==T.lane;if(rt?(Re&K)===K:(r&K)===K){K!==0&&K===br&&(Nf=!0),st!==null&&(st=st.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Bt=t,te=T;K=n;var ge=a;switch(te.tag){case 1:if(Bt=te.payload,typeof Bt=="function"){vt=Bt.call(ge,vt,K);break t}vt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=te.payload,K=typeof Bt=="function"?Bt.call(ge,vt,K):Bt,K==null)break t;vt=B({},vt,K);break t;case 2:La=!0}}K=T.callback,K!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[K]:rt.push(K))}else rt={lane:K,tag:T.tag,payload:T.payload,callback:T.callback,next:null},st===null?(J=st=rt,F=vt):st=st.next=rt,_|=K;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;rt=T,T=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);st===null&&(F=vt),c.baseState=F,c.firstBaseUpdate=J,c.lastBaseUpdate=st,u===null&&(c.shared.lanes=0),Va|=_,t.lanes=_,t.memoizedState=vt}}function _g(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function xg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)_g(a[t],n)}var Pa=Qt(null),sc=Qt(0);function yg(t,n){t=da,ae(sc,t),ae(Pa,n),da=t|n.baseLanes}function Lf(){ae(sc,da),ae(Pa,Pa.current)}function Of(){da=sc.current,Lt(Pa),Lt(sc)}var bn=Qt(null),Nn=null;function Ia(t){var n=t.alternate;ae(An,An.current&1),ae(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function zf(t){ae(An,An.current),ae(bn,t),Nn===null&&(Nn=t)}function Sg(t){t.tag===22?(ae(An,An.current),ae(bn,t),Nn===null&&(Nn=t)):Ba()}function Ba(){ae(An,An.current),ae(bn,bn.current)}function Jn(t){Lt(bn),Nn===t&&(Nn=null),Lt(An)}var An=Qt(0);function zo(t,n){ae(bn,bn.current),ae(An,n)}function Pf(t){Lt(An),Lt(bn),Nn===t&&(Nn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ah(a)||rh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,me=null,je=null,un=null,lc=!1,vs=!1,Dr=!1,cc=0,Po=0,_s=null,zS=0;function rn(){throw Error(s(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function Bf(t,n,a,r,c,u){return la=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xt.H=t===null||t.memoizedState===null?a0:r0,Dr=!1,u=a(r,c),Dr=!1,vs&&(u=Eg(n,a,r,c)),Mg(t),u}function Mg(t){xt.H=gc;var n=je!==null&&je.next!==null;if(la=0,un=je=me=null,lc=!1,Po=0,_s=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&$l(t)&&(fn=!0))}function Eg(t,n,a,r){me=t;var c=0;do{if(vs&&(_s=null),Po=0,vs=!1,25<=c)throw Error(s(301));if(c+=1,un=je=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}xt.H=kS,u=n(a,r)}while(vs);return u}function PS(){var t=xt.H,n=t.useState()[0];return n=typeof n.then=="function"?Io(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(me.flags|=1024),n}function Ff(){var t=cc!==0;return cc=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}la=0,un=je=me=null,vs=!1,Po=cc=0,_s=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?me.memoizedState=un=t:un=un.next=t,un}function on(){if(je===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=un===null?me.memoizedState:un.next;if(n!==null)un=n,je=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},un===null?me.memoizedState=un=t:un=un.next=t}return un}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Io(t){var n=Po;return Po+=1,_s===null&&(_s=[]),t=hg(_s,t,n),n=me,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,xt.H=n===null||n.memoizedState===null?a0:r0),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Io(t);if(t.$$typeof===Y)return;if(t.$$typeof===at)return Tn(t)}throw Error(s(438,String(t)))}function Vf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Et;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=on();return kf(n,je,t)}function kf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var _=c.next;c.next=u.next,u.next=_}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var T=_=null,F=null,J=n,st=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(Re&vt)===vt:(la&vt)===vt){var K=J.revertLane;if(K===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===br&&(st=!0);else if((la&K)===K){J=J.next,K===br&&(st=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(T=F=vt,_=u):F=F.next=vt,me.lanes|=K,Va|=K;vt=J.action,Dr&&a(u,vt),u=J.hasEagerState?J.eagerState:a(u,vt)}else K={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(T=F=K,_=u):F=F.next=K,me.lanes|=vt,Va|=vt;J=J.next}while(J!==null&&J!==n);if(F===null?_=u:F.next=T,!Qn(u,t.memoizedState)&&(fn=!0,st&&(a=ps,a!==null)))throw a;t.memoizedState=u,t.baseState=_,t.baseQueue=F,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Xf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do u=t(u,_.action),_=_.next;while(_!==c);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function Tg(t,n,a){var r=me,c=on(),u=Se;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Qn((je||c).memoizedState,a);if(_&&(c.memoizedState=a,fn=!0),c=c.queue,Yf(Rg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,xs(t?9:8,{destroy:void 0},Ag.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));u||(la&127)!==0||bg(r,n,a)}return a}function bg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=uc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ag(t,n,a,r){n.value=a,n.getSnapshot=r,Cg(n)&&wg(t)}function Rg(t,n,a){return a(function(){Cg(n)&&wg(t)})}function Cg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function wg(t){var n=xr(t,2);n!==null&&qn(n,t,2)}function jf(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),Dr){pn(!0);try{a()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function Dg(t,n,a,r){return t.baseState=a,kf(t,je,typeof r=="function"?r:ca)}function IS(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};xt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,Ug(n,u)):(u.next=a.next,n.pending=a.next=u)}}function Ug(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=xt.T,_={};_.types=u!==null?u.types:null,xt.T=_;try{var T=a(c,r),F=xt.S;F!==null&&F(_,T),Ng(t,n,T)}catch(J){qf(t,n,J)}finally{u!==null&&_.types!==null&&(u.types=_.types),xt.T=u}}else try{u=a(c,r),Ng(t,n,u)}catch(J){qf(t,n,J)}}function Ng(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Lg(t,n,r)},function(r){return qf(t,n,r)}):Lg(t,n,a)}function Lg(t,n,a){n.status="fulfilled",n.value=a,Og(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Ug(t,a)))}function qf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Og(n),n=n.next;while(n!==r)}t.action=null}function Og(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function zg(t,n){return n}function Pg(t,n){if(Se){var a=Ze.formState;if(a!==null){t:{var r=me;if(Se){if(Qe){e:{for(var c=Qe,u=pi;c.nodeType!==8;){if(!u){c=null;break e}if(c=gi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Qe=gi(c.nextSibling),r=c.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zg,lastRenderedState:n},a.queue=r,a=e0.bind(null,me,r),r.dispatch=a,r=jf(!1),u=Jf.bind(null,me,!1,r.queue),r=Bn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=IS.bind(null,me,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ig(t){var n=on();return Bg(n,je,t)}function Bg(t,n,a){if(n=kf(t,n,zg)[0],t=dc(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Io(n)}catch(_){throw _===ms?nc:_}else r=n;n=on();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(me.flags|=2048,xs(9,{destroy:void 0},BS.bind(null,c,a),null)),[r,u,t]}function BS(t,n){t.action=n}function Fg(t){var n=on(),a=je;if(a!==null)return Bg(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function xs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=uc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Hg(){return on().memoizedState}function hc(t,n,a,r){var c=Bn();me.flags|=t,c.memoizedState=xs(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=on();r=r===void 0?null:r;var u=c.memoizedState.inst;je!==null&&r!==null&&If(r,je.memoizedState.deps)?c.memoizedState=xs(n,u,a,r):(me.flags|=t,c.memoizedState=xs(1|n,u,a,r))}function Gg(t,n){hc(8390656,8,t,n)}function Yf(t,n){pc(2048,8,t,n)}function FS(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=uc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Vg(t){var n=on().memoizedState;return FS({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function kg(t,n){return pc(4,2,t,n)}function Xg(t,n){return pc(4,4,t,n)}function jg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function qg(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,jg.bind(null,n,t),a)}function Wf(){}function Yg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&If(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Wg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&If(n,r[1]))return r[0];if(r=t(),Dr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r}function Zf(t,n,a){return a===void 0||(la&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=av(),me.lanes|=t,Va|=t,a)}function Zg(t,n,a,r){return Qn(a,n)?a:Pa.current!==null?(t=Zf(t,a,r),Qn(t,n)||(fn=!0),t):(la&106)===0||(la&1073741824)!==0&&(Re&261930)===0?(fn=!0,t.memoizedState=a):(t=av(),me.lanes|=t,Va|=t,n)}function Kg(t,n,a,r,c){var u=Ft.p;Ft.p=u!==0&&8>u?u:8;var _=xt.T,T={};T.types=_!==null?_.types:null,xt.T=T,Jf(t,!1,n,a);try{var F=c(),J=xt.S;if(J!==null&&J(T,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var st=OS(F,r);Bo(t,n,st,ni(t))}else Bo(t,n,r,ni(t))}catch(vt){Bo(t,n,{then:function(){},status:"rejected",reason:vt},ni())}finally{Ft.p=u,_!==null&&T.types!==null&&(_.types=T.types),xt.T=_}}function HS(){}function Kf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Qg(t).queue;Kg(t,c,n,H,a===null?HS:function(){return Jg(t),a(r)})}function Qg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Jg(t){var n=Qg(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},ni())}function Qf(){return Tn(Bs)}function $g(){return on().memoizedState}function t0(){return on().memoizedState}function GS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ni();t=Oa(a);var r=za(n,t,a);r!==null&&(qn(r,n,a),No(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function VS(t,n,a){var r=ni();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?n0(n,a):(a=gf(t,n,a,r),a!==null&&(qn(a,t,r),i0(a,n,r)))}function e0(t,n,a){var r=ni();Bo(t,n,a,r)}function Bo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))n0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,T=u(_,a);if(c.hasEagerState=!0,c.eagerState=T,Qn(T,_))return ql(t,n,c,0),Ze===null&&jl(),!1}catch{}if(a=gf(t,n,c,r),a!==null)return qn(a,t,r),i0(a,n,r),!0}return!1}function Jf(t,n,a,r){if(r={lane:2,revertLane:Vd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=gf(t,a,r,2),n!==null&&qn(n,t,2)}function mc(t){var n=t.alternate;return t===me||n!==null&&n===me}function n0(t,n){vs=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function i0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var gc={readContext:Tn,use:fc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},a0={readContext:Tn,use:fc,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:Gg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,jg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var r=t();if(Dr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Bn();if(a!==void 0){var c=a(n);if(Dr){pn(!0);try{a(n)}finally{pn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=VS.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=e0.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=Bn();return Zf(a,t,n)},useTransition:function(){var t=jf(!1);return t=Kg.bind(null,me,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=me,c=Bn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Re&127)!==0||bg(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Gg(Rg.bind(null,r,u,t),[t]),r.flags|=2048,xs(9,{destroy:void 0},Ag.bind(null,r,u,a,n),null),a},useId:function(){var t=Bn(),n=Ze.identifierPrefix;if(Se){var a=Bi,r=Ii;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=zS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qf,useFormState:Pg,useActionState:Pg,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return Bn().memoizedState=GS.bind(null,me)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},r0={readContext:Tn,use:fc,useCallback:Yg,useContext:Tn,useEffect:Yf,useImperativeHandle:qg,useInsertionEffect:kg,useLayoutEffect:Xg,useMemo:Wg,useReducer:dc,useRef:Hg,useState:function(){return dc(ca)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=on();return Zg(a,je.memoizedState,t,n)},useTransition:function(){var t=dc(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:Tg,useId:$g,useHostTransitionStatus:Qf,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=on();return Dg(a,je,t,n)},useMemoCache:Vf,useCacheRefresh:t0,useEffectEvent:Vg},kS={readContext:Tn,use:fc,useCallback:Yg,useContext:Tn,useEffect:Yf,useImperativeHandle:qg,useInsertionEffect:kg,useLayoutEffect:Xg,useMemo:Wg,useReducer:Xf,useRef:Hg,useState:function(){return Xf(ca)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=on();return je===null?Zf(a,t,n):Zg(a,je.memoizedState,t,n)},useTransition:function(){var t=Xf(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:Tg,useId:$g,useHostTransitionStatus:Qf,useFormState:Fg,useActionState:Fg,useOptimistic:function(t,n){var a=on();return je!==null?Dg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:t0,useEffectEvent:Vg};function $f(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:B({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var td={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),No(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),No(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ni(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(qn(n,t,a),No(n,t,a))}};function s0(t,n,a,r,c,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!To(a,r)||!To(c,u):!0}function o0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&td.enqueueReplaceState(n,n.state,null)}function Ur(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=B({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function l0(t){Xl(t)}function c0(t){console.error(t)}function u0(t){Xl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function f0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ed(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function d0(t){return t=Oa(t),t.tag=3,t}function h0(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){f0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){f0(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function XS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?Bc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Fd(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Fd(t,r,c)),!1}throw Error(s(435,a.tag))}return Fd(t,r,c),Bc(),!1}if(Se)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Sf&&(t=Error(s(422),{cause:r}),Ro(fi(t,a)))):(r!==Sf&&(n=Error(s(423),{cause:r}),Ro(fi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=fi(r,a),c=ed(t.stateNode,r,c),Uf(t,c),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,a),qo===null?qo=[u]:qo.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ed(a.stateNode,r,t),Uf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=d0(c),h0(c,t,a,r),Uf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nd=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?vg(n,null,a,r):wr(n,t.child,a,r)}function p0(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Tr(n),r=Bf(t,n,a,_,u,c),T=Ff(),t!==null&&!fn?(Hf(t,n,c),ua(t,n,c)):(Se&&T&&Kl(n),n.flags|=1,gn(t,n,r,c),n.child)}function m0(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!vf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,g0(t,n,u,r,c)):(t=Wl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ud(t,c)){var _=u.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(_,r)&&t.ref===n.ref)return ua(t,n,c)}return n.flags|=1,t=aa(u,r),t.ref=n.ref,t.return=n,n.child=t}function g0(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(To(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,ud(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ua(t,n,c)}return id(t,n,a,r,c)}function v0(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return _0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,u!==null?u.cachePool:null),u!==null?yg(n,u):Lf(),Sg(n);else return r=n.lanes=536870912,_0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(ec(n,u.cachePool),yg(n,u),Ba(),n.memoizedState=null):(t!==null&&ec(n,null),Lf(),Ba());return gn(t,n,c,a),n.child}function Fo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _0(t,n,a,r,c){var u=Rf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&ec(n,null),Lf(),Sg(n),t!==null&&Er(t,n,r,!0),n.childLanes=c,null}function _c(t,n){return n=xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function x0(t,n,a){return wr(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function jS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=_c(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Fo(null,t);if(zf(n),(t=Qe)?(t=jv(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=ng(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return _c(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(zf(n),c)if(n.flags&256)n.flags&=-257,n=x0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Er(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Pa.current===null){if(r=Ze,r!==null&&(_=dt(r,a),_!==0&&_!==u.retryLane))throw u.retryLane=_,xr(t,_),qn(r,t,_),nd;Bc()}n=x0(t,n,a)}else t=u.treeContext,Qe=gi(_.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&rg(n,t),n=_c(n,r),n.flags|=134221824;return n}return t=aa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ys(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function id(t,n,a,r,c){return Tr(n),a=Bf(t,n,a,r,void 0,c),r=Ff(),t!==null&&!fn?(Hf(t,n,c),ua(t,n,c)):(Se&&r&&Kl(n),n.flags|=1,gn(t,n,a,c),n.child)}function y0(t,n,a,r,c,u){return Tr(n),n.updateQueue=null,a=Eg(n,r,a,c),Mg(t),r=Ff(),t!==null&&!fn?(Hf(t,n,u),ua(t,n,u)):(Se&&r&&Kl(n),n.flags|=1,gn(t,n,a,u),n.child)}function S0(t,n,a,r,c){if(Tr(n),n.stateNode===null){var u=us,_=a.contextType;typeof _=="object"&&_!==null&&(u=Tn(_)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=td,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},wf(n),_=a.contextType,u.context=typeof _=="object"&&_!==null?Tn(_):us,u.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&($f(n,a,_,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&td.enqueueReplaceState(u,u.state,null),Oo(n,r,u,c),Lo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var T=n.memoizedProps,F=Ur(a,T);u.props=F;var J=u.context,st=a.contextType;_=us,typeof st=="object"&&st!==null&&(_=Tn(st));var vt=a.getDerivedStateFromProps;st=typeof vt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||J!==_)&&o0(n,u,r,_),La=!1;var K=n.memoizedState;u.state=K,Oo(n,r,u,c),Lo(),J=n.memoizedState,T||K!==J||La?(typeof vt=="function"&&($f(n,a,vt,r),J=n.memoizedState),(F=La||s0(n,a,F,r,K,J,_))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),u.props=r,u.state=J,u.context=_,r=F):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Df(t,n),_=n.memoizedProps,st=Ur(a,_),u.props=st,vt=n.pendingProps,K=u.context,J=a.contextType,F=us,typeof J=="object"&&J!==null&&(F=Tn(J)),T=a.getDerivedStateFromProps,(J=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==vt||K!==F)&&o0(n,u,r,F),La=!1,K=n.memoizedState,u.state=K,Oo(n,r,u,c),Lo();var rt=n.memoizedState;_!==vt||K!==rt||La||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof T=="function"&&($f(n,a,T,r),rt=n.memoizedState),(st=La||s0(n,a,st,r,K,rt,F)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(J||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,rt,F),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,rt,F)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),u.props=r,u.state=rt,u.context=F,r=st):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,ys(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=wr(n,t.child,null,c),n.child=wr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ua(t,n,c),t}function M0(t,n,a,r){return Sr(),n.flags|=256,gn(t,n,a,r),n.child}var ad={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rd(t){return{baseLanes:t,cachePool:fg()}}function sd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function E0(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(c?Ia(n):Ba(),(t=Qe)?(t=jv(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=ng(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw Da(n);return rh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Ba(),c=n.mode,u=xc({mode:"hidden",children:u},c),r=yr(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=rd(a),r.childLanes=sd(t,_,a),n.memoizedState=ad,Fo(null,r)):(Ia(n),od(n,u))}var T=t.memoizedState;if(T!==null){var F=T.dehydrated;if(F!==null)return qS(t,n,u,_,r,F,T,a)}return c?(Ba(),c=r.fallback,u=n.mode,T=t.child,F=T.sibling,r=aa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,F!==null?c=aa(F,c):(c=yr(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Fo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=rd(a):(u=c.cachePool,u!==null?(T=cn._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=fg(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=sd(t,_,a),n.memoizedState=ad,Fo(t.child,r)):(Ia(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function od(t,n){return n=xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return wr(n,t.child,null,a),t=od(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function qS(t,n,a,r,c,u,_,T){if(a)return n.flags&256?(Ia(n),n.flags&=-257,yc(t,n,T)):n.memoizedState!==null?(Ba(),n.child=t.child,n.flags|=128,null):(Ba(),u=c.fallback,_=n.mode,c=xc({mode:"visible",children:c.children},_),u=yr(u,_,T,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,wr(n,t.child,null,T),c=n.child,c.memoizedState=rd(T),c.childLanes=sd(t,r,T),n.memoizedState=ad,Fo(null,c));if(Ia(n),rh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ro({value:c,source:null,stack:null})),yc(t,n,T)}if(fn||Er(t,n,T,!1),r=(T&t.childLanes)!==0,fn||r){if(Pa.current!==null)return yc(t,n,T);if(r=Ze,r!==null&&(c=dt(r,T),c!==0&&c!==_.retryLane))throw _.retryLane=c,xr(t,c),qn(r,t,c),nd;return ah(u)||Bc(),yc(t,n,T)}return ah(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Qe=gi(u.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&rg(n,t),n=od(n,c.children),n.flags|=134221824,n)}function T0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function b0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,r,c,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=u)}function ld(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var _=An.current;if(n.flags&128)return zo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,zo(n,_),c==="backwards"&&t!==null?(ld(t),gn(t,n,r,a),ld(t)):gn(t,n,r,a),r=Se?Ao:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&T0(t,a,n);else if(t.tag===19)T0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=b0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ld(n)),Sc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=b0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,r)}return n.child}function A0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ua(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ud(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function YS(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),Sr();break;case 27:case 5:tt(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ia(n),n.flags|=128,null;r=Er(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?E0(t,n,a):(Ia(n),t=ua(t,n,a),t!==null?t.sibling:null)}Ia(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Er(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return cd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),zo(n,An.current),r)break;return null;case 22:return n.lanes=0,v0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return ua(t,n,a)}function R0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ud(t,a)&&(n.flags&128)===0)return fn=!1,YS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,Se&&(n.flags&1048576)!==0&&ag(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")vf(t)?(r=Ur(t,r),n.tag=1,n=S0(null,n,t,r,a)):(n.tag=0,n=id(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===V){n.tag=11,n=p0(null,n,t,r,a);break t}else if(c===_t){n.tag=14,n=m0(null,n,t,r,a);break t}else if(c===at){n.tag=10,n.type=t,n=A0(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return id(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ur(r,n.pendingProps),S0(t,n,r,c,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Df(t,n),Oo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ua(n,cn,r),r!==u.cache&&Tf(n,[cn],a,!0),Lo(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=M0(t,n,r,a);break t}else if(r!==c){c=fi(Error(s(424)),n),Ro(c),n=M0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=gi(t.firstChild),yn=n,Se=!0,wa=null,pi=!0,a=vg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Sr(),r===c){n=ua(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return ys(t,n),t===null?(a=Jv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Uv(n.type,n.pendingProps,re.current,n)):n.memoizedState=Jv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return tt(n),t===null&&Se&&(r=n.stateNode=Wv(n.type,n.pendingProps,re.current),yn=n,pi=!0,c=Qe,qa(n.type)?(sh=c,Qe=gi(r.firstChild)):Qe=c),gn(t,n,n.pendingProps.children,a),ys(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((c=r=Qe)&&(r=GM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Qe=gi(r.firstChild),pi=!1,c=!0):c=!1),c||Da(n)),tt(n),c=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,Qd(c,u)?r=null:_!==null&&Qd(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Bf(t,n,PS,null,null,a),Bs._currentValue=c),ys(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Qe)&&(a=VM(a,n.pendingProps,pi),a!==null?(n.stateNode=a,yn=n,Qe=null,t=!0):t=!1),t||Da(n)),null;case 13:return E0(t,n,a);case 4:return O(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=wr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return p0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,ys(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return A0(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Tr(n),c=Tn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return m0(t,n,n.type,n.pendingProps,a);case 15:return g0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return jS(t,n,a);case 22:return v0(t,n,a,n.pendingProps);case 24:return Tr(n),r=Tn(cn),t===null?(c=Rf(),c===null&&(c=Ze,u=bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},wf(n),Ua(n,cn,c)):((t.lanes&a)!==0&&(Df(t,n),Oo(n,null,null,a),Lo()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ua(n,cn,r)):(r=u.cache,Ua(n,cn,r),r!==c.cache&&Tf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:ys(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function fa(t){t.flags|=4}function fd(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?n_(n,r):n_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(lv())t.flags|=8192;else throw Cr=ic,Cf}else t.flags&=-16777217}function C0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!i_(n))if(lv())t.flags|=8192;else throw Cr=ic,Cf}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,bs|=n)}function Ho(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function WS(t,n,a){var r=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),oa(cn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hs(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),Je(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(fa(n),u!==null?(Je(n),C0(n,u)):(Je(n),fd(n,c,null,r,a))):u?u!==t.memoizedState?(fa(n),Je(n),C0(n,u)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&fa(n),Je(n),fd(n,c,t,r,a)),null;case 27:if(mt(n),a=re.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ht.current,hs(n)?sg(n):(t=Wv(c,r,a),n.stateNode=t,fa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(u=Ht.current,hs(n))sg(n);else{var _=Qo(re.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}u[Pt]=n,u[$t]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Cn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&fa(n)}}return Je(n),n.subtreeFlags&=-33554433,fd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=re.current,hs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Pt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Rv(t.nodeValue,a)),t||Da(n,!0)}else t=Qo(t).createTextNode(r),t[Pt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=hs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Pt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=hs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Pt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),c=!1}else c=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),Je(n),null);case 4:return E(),t===null&&qd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return oa(n.type),Je(n),null;case 19:if(Pf(n),r=n.memoizedState,r===null)return Je(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Ho(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=oc(t),u!==null){for(n.flags|=128,Ho(r,!1),t=u.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)eg(a,t),a=a.sibling;return zo(n,An.current&1|2),Se&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&j()>Oc&&(n.flags|=128,c=!0,Ho(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Ho(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!Se)return Je(n),null}else 2*j()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Ho(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=j(),t.sibling=null,u=An.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?zo(n,u):(a=u,ae(bn,n),ae(An,a),Nn===null&&(Nn=n)),Se&&ra(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return Jn(n),Of(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Lt(Ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(cn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function ZS(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(cn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Pf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return oa(n.type),null;case 22:case 23:return Jn(n),Of(),t!==null&&Lt(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(cn),null;case 25:return null;default:return null}}function w0(t,n){switch(yf(n),n.tag){case 3:oa(cn),E();break;case 26:case 27:case 5:mt(n);break;case 4:E();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Pf(n);break;case 10:oa(n.type);break;case 22:case 23:Jn(n),Of(),t!==null&&Lt(Ar);break;case 24:oa(cn)}}function Go(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,_=a.inst;r=u(),_.destroy=r}a=a.next}while(a!==c)}}catch(T){Ve(n,n.return,T)}}function Fa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,c=n;var F=a,J=T;try{J()}catch(st){Ve(c,F,st)}}}r=r.next}while(r!==u)}}catch(st){Ve(n,n.return,st)}}function D0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{xg(n,a)}catch(r){Ve(t,t.return,r)}}}function U0(t,n,a){a.props=Ur(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=na(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Bv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ii(t);p(t.child,!1,FM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){Ve(t,n,T)}}function Rn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Xv(t.stateNode,n[a])}function N0(t){for(var n=t.return;n!==null&&(hd(n)&&Xv(t.stateNode,n.stateNode),!dd(n));)n=n.return}function Vo(t){for(var n=t.return;n!==null&&(hd(n)&&HM(t.stateNode,n.stateNode),!dd(n));)n=n.return}function dd(t){return t.tag===5||t.tag===3||t.tag===27}function hd(t){return t&&t.tag===7&&t.stateNode!==null}function pd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(t,t.return,c)}}function md(t,n,a){try{var r=t.stateNode;SM(r,t.type,a,n),r[$t]=n}catch(c){Ve(t,t.return,c)}}function L0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function gd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||L0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,r),t=t.sibling;t!==null;)vd(t,n,a,r),t=t.sibling}function Tc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tc(t,n,a,r),t=t.sibling;t!==null;)Tc(t,n,a,r),t=t.sibling}function O0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Cn(n,r,a),n[Pt]=t,n[$t]=a}catch(u){Ve(t,t.return,u)}}var bc=!1,$n=null;function z0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bc=!0)}var Hi=null;function P0(){var t=Hi;return Hi=null,t}var kn=0;function Ss(t,n,a,r,c){return kn=0,I0(t.child,n,a,r,c)}function I0(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=th(_);r.push(T),T.view&&(u=!0)}else u||th(_).view&&(u=!0);bc=!0,Pv(_,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||I0(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?Iv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(Ss(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function _d(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=na(r,a),u=ia(r.default,a.paired?r.share:r.enter);u!=="none"?Ss(t,c,u,null,!1)?(Ac(t),a.paired||n||ws(t,r.onEnter)):Gi(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_d(t,n),t=t.sibling;else Ac(t)}function xd(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ia(a.default,a.share);if(u!=="none"&&(Ss(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,ws(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}xd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),r=$n!==null?$n.get(a):void 0,c=ia(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ss(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,$n.delete(a),ws(t,n.onShare)):ws(t,n.onExit):Gi(t.child,!1)),$n!==null&&xd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else $n!==null&&xd(t)}function B0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&Ss(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&B0(t);t=t.sibling}}function Sd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}Sd(t)}t=t.sibling}}function Rc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),Sd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rc(t),t=t.sibling;else Sd(t)}function F0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&F0(t),t=t.sibling}function Md(t,n,a,r,c,u,_){for(var T=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(u!==null&&kn<u.length){var J=u[kn],st=th(F);(J.view||st.view)&&(T=!0);var vt;if(vt=(t.flags&4)===0)if(st.clip)vt=!0;else{vt=J.rect;var K=st.rect;vt=vt.y!==K.y||vt.x!==K.x||vt.height!==K.height||vt.width!==K.width}vt&&(t.flags|=4),st.abs?st=!J.abs:(J=J.rect,st=st.rect,st=J.height!==st.height||J.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Pv(F,kn===0?a:a+"_"+kn,c),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(F,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Md(t,n.child,a,r,c,u,_)&&(T=!0));n=n.sibling}return T}function H0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=na(a,r),u=ia(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;kn=0,c=Md(r,T,c,c,u,_,!1),(t.flags&4)!==0&&c&&ws(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&H0(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,Ed=!1,G0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ki=!1,ko=!1,Cc=!1,Td=!1;function KS(t,n,a){if(t=t.containerInfo,Zd=Fs,t=jm(t),uf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,F=-1,J=-1,st=0,vt=0,K=t,rt=null;e:for(;;){for(var Bt;K!==r||u!==0&&K.nodeType!==3||(F=T+u),K!==_||c!==0&&K.nodeType!==3||(J=T+c),K.nodeType===3&&(T+=K.nodeValue.length),(Bt=K.firstChild)!==null;)rt=K,K=Bt;for(;;){if(K===t)break e;if(rt===r&&++st===u&&(F=T),rt===_&&++vt===c&&(J=T),(Bt=K.nextSibling)!==null)break;K=rt,rt=K.parentNode}K=Bt}r=F===-1||J===-1?null:{start:F,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Kd={focusedElem:t,selectionRange:r},Fs=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&yd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&z0(t),wc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&yd(r),wc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&z0(t),wc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(a&&B0(t),wc(a))}}$n=null}function wc(t){for(;Mn!==null;){var n=Mn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Ur(n.type,c);a=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(T){Ve(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ih(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ih(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=na(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ia(c.default,c.update),c!=="none"&&Ss(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function V0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),r&4&&Go(5,a);break;case 1:if(Xi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ve(a,a.return,_)}else{var c=Ur(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ve(a,a.return,_)}}r&64&&D0(a),r&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{xg(t,n)}catch(_){Ve(a,a.return,_)}}break;case 27:n===null&&r&4&&O0(a);case 26:case 5:Xi(t,a),n===null&&r&4&&pd(a),r&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),r&4&&q0(t,a);break;case 13:Xi(t,a),r&4&&Y0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=lM.bind(null,a),kM(t,a))));break;case 22:if(r=a.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,c=Fe,Sn=r,(Fe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Xi(t,a),Sn=n,Fe=c}break;case 30:Xi(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:Xi(t,a)}}function bd(t,n){for(t=t.child;t!==null;)k0(t,n),t=t.sibling}function k0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(F){Ve(t,t.return,F)}Ad(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(F){Ve(t,t.return,F)}break;case 18:try{var T=t.stateNode;n?zv(T,!0):zv(t.stateNode,!1)}catch(F){Ve(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Ad(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:k0(a,r);break t;case 22:a.memoizedState===null&&Ad(a,r);break t;default:Ad(a,r)}}t=t.sibling}}function X0(t){var n=t.alternate;n!==null&&(t.alternate=null,X0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&le(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Xn=!1;function Si(t,n,a){for(a=a.child;a!==null;)j0(t,n,a),a=a.sibling}function j0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Fe||Rn(a,n),Si(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Rn(a,n),Vo(a);var r=tn,c=Xn;qa(a.type)&&(tn=a.stateNode,Xn=!1),Si(t,n,a),Zv(a.stateNode,a.type,a.memoizedProps),tn=r,Xn=c;break;case 5:Fe||Rn(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),r=tn,c=Xn,tn=null,Si(t,n,a),tn=r,Xn=c,tn!==null)if(Xn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}else try{tn.removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}break;case 18:tn!==null&&(Xn?(t=tn,Ov(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hs(t)):Ov(tn,a.stateNode));break;case 4:r=tn,c=Xn,tn=a.stateNode.containerInfo,Xn=!0,Si(t,n,a),tn=r,Xn=c;break;case 0:case 11:case 14:case 15:Fa(2,a,n),Fe||Fa(4,a,n),Si(t,n,a);break;case 1:Fe||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&U0(a,n,r)),Si(t,n,a);break;case 21:Si(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Si(t,n,a),Fe=r;break;case 30:Rn(a,n),Si(t,n,a);break;case 7:Fe||Rn(a,n),Si(t,n,a);break;default:Si(t,n,a)}}function q0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hs(t)}catch(a){Ve(n,n.return,a)}}}function Y0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hs(t)}catch(a){Ve(n,n.return,a)}}function QS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new G0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new G0),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=QS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=cM.bind(null,t,r);r.then(c,c)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],_=t,T=n,F=T;t:for(;F!==null;){switch(F.tag){case 27:if(qa(F.type)){tn=F.stateNode,Xn=!1;break t}break;case 5:tn=F.stateNode,Xn=!1;break t;case 3:case 4:tn=F.stateNode.containerInfo,Xn=!0;break t}F=F.return}if(tn===null)throw Error(s(160));j0(_,T,u),tn=null,Xn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)W0(n,t,a),n=n.sibling}var Mi=null;function W0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Fn(n,t,a),Hn(t),c&4&&(Fa(3,t,t.return),Go(3,t),Fa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Mi,Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=Uv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[Pt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Cn(r,n,a),r[Pt]=t,Ne(r),n=r;break t;case"link":if(u=e_("link","href",c).get(n+(a.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=e_("meta","content",c).get(n+(a.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Pt]=t,Ne(r),n=r}t.stateNode=n}else Sn||uh(u,t.type,t.stateNode);else t.stateNode=t_(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Sn||uh(u,t.type,t.stateNode):t_(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&md(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&c&4&&md(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Fn(n,t,a),Vi=u,Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{is(n,""),Le=!0}catch(st){Ve(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,md(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Ed=!0);break;case 6:if(Fn(n,t,a),Hn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(Le=!1,jc=null,u=Mi,Mi=Jo(n.containerInfo),Fn(n,t,a),Mi=u,Hn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Hs(n.containerInfo)}catch(st){Ve(t,t.return,st)}Ed&&(Ed=!1,Z0(t)),Le=!1;break;case 4:c=Vi,Vi=Sn,r=mm(),u=Mi,Mi=Jo(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Mi=u,Le&&ko&&(Cc=!0),Le=r,Vi=c;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=j()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Sn,F=Fe,J=Vi;Sn=T||u,Vi=J||u,Fe=F||_,Fn(n,t,a),Fe=F,Vi=J,Sn=T,Hn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Sn||Fe||(n=_||Fe,a=Sn,r=Fe,Sn=u||Sn,Fe=n,Ha(t,2),Sn=a,Fe=r),!u&&Vi||bd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Fe||r===null||Rn(r,r.return)),c=mm(),u=ko,_=(a&335544064)===a,T=t.memoizedProps,ko=_&&ia(T.default,T.update)!=="none",Fn(n,t,a),Hn(t),_&&r!==null&&Le&&(t.flags|=4),ko=u,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(L0(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(hd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(dd(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,F=gd(t);Tc(t,F,T,_);break;case 5:var J=a.stateNode;a.flags&32&&(is(J,""),a.flags&=-33);var st=gd(t);Tc(t,st,J,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,K=gd(t);vd(t,K,vt,_);break;default:throw Error(s(161))}}catch(rt){Ve(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Z0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Z0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fs=!0,n.reset(),Fs=!1),t=t.sibling}}function Ms(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)K0(n,t),n=n.sibling;else H0(n)}function K0(t,n){var a=t.alternate;if(a===null)_d(t,!1);else switch(t.tag){case 3:if(Td=ki=!1,P0(),Ms(n,t),!ki&&!Cc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Iv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Td=!0}Hi=null;break;case 5:Ms(n,t);break;case 4:r=ki,ki=!1,Ms(n,t),ki&&(Cc=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_d(t,!1):Ms(n,t));break;case 30:r=ki,c=P0(),ki=!1,Ms(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=na(u,_),_=na(a.memoizedProps,_);var T=ia(u.default,u.update);T==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=Md(t,a,n,_,T,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(ws(t,t.memoizedProps.onUpdate),Hi=c):c!==null&&(c.push.apply(c,Hi),Hi=c),ki=(t.flags&32)!==0?!0:r;break;default:Ms(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)V0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Fa(4,a,a.return),Ha(a,r);break;case 1:Rn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&U0(a,a.return,c),Ha(a,r);break;case 27:(r&2)!==0&&Zv(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),Ha(a,r);break;case 6:Vo(a);break;case 26:Rn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:Rn(a,a.return),Ha(a,r);break;case 7:Rn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,_=u.flags,T=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(c,u,a),Go(4,u);break;case 1:if(Ei(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Ve(r,r.return,st)}if(r=u,c=r.updateQueue,c!==null){var F=r.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)_g(J[c],F)}catch(st){Ve(r,r.return,st)}}T&&_&64&&D0(u),Fi(u,u.return);break;case 27:(a&2)!==0&&O0(u);case 5:u.tag!==5&&u.tag!==27||N0(u),Ei(c,u,a),T&&r===null&&_&4&&pd(u),Fi(u,u.return);break;case 6:N0(u);break;case 26:F=u.stateNode,u.memoizedState!==null||F===null||Sn||uh(Jo(F.ownerDocument),u.type,F),Ei(c,u,a),T&&r===null&&_&4&&pd(u),Fi(u,u.return);break;case 12:Ei(c,u,a);break;case 31:Ei(c,u,a),T&&_&4&&q0(c,u);break;case 13:Ei(c,u,a),T&&_&4&&Y0(c,u);break;case 22:u.memoizedState===null&&Ei(c,u,a),Fi(u,u.return);break;case 30:Ei(c,u,a),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ei(c,u,a)}n=n.sibling}}function Rd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function Cd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function mi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Q0(t,n,a,r),n=n.sibling;else c&&F0(n)}function Q0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Rc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,r),u&2048&&Go(9,n);break;case 1:mi(t,n,a,r);break;case 3:mi(t,n,a,r),c&&Td&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Co(u)));break;case 12:if(u&2048){mi(t,n,a,r),u=n.stateNode;try{var _=n.memoizedProps,T=_.id,F=_.onPostCommit;typeof F=="function"&&F(T,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(J){Ve(n,n.return,J)}}else mi(t,n,a,r);break;case 31:mi(t,n,a,r);break;case 13:mi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Rc(T),_._visibility&2?mi(t,n,a,r):Xo(t,n)):(c&&T!==null&&T.memoizedState!==null&&Rc(n),_._visibility&2?mi(t,n,a,r):(_._visibility|=2,Es(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Rd(T,n);break;case 24:mi(t,n,a,r),u&2048&&Cd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(t,n,a,r);break;default:mi(t,n,a,r)}}function Es(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,T=a,F=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:Es(u,_,T,F,c),Go(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?Es(u,_,T,F,c):Xo(u,_):(st._visibility|=2,Es(u,_,T,F,c)),c&&J&2048&&Rd(_.alternate,_);break;case 24:Es(u,_,T,F,c),c&&J&2048&&Cd(_.alternate,_);break;default:Es(u,_,T,F,c)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Xo(a,r),c&2048&&Rd(r.alternate,r);break;case 24:Xo(a,r),c&2048&&Cd(r.alternate,r);break;default:Xo(a,r)}n=n.sibling}}var Nr=8192;function Lr(t,n,a){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)J0(t,n,a),t=t.sibling}function J0(t,n,a){switch(t.tag){case 26:Lr(t,n,a),t.flags&Nr&&(t.memoizedState!==null?i1(a,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&r_(a,t)));break;case 5:Lr(t,n,a),t.flags&Nr&&(t=t.stateNode,(n&335544128)===n&&r_(a,t));break;case 3:case 4:var r=Mi;Mi=Jo(t.stateNode.containerInfo),Lr(t,n,a),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Lr(t,n,a),Nr=r):Lr(t,n,a));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,$n===null&&($n=new Map),$n.set(r,c)}Lr(t,n,a);break;default:Lr(t,n,a)}}function $0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,ev(r,t)}$0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tv(t),t=t.sibling}function tv(t){switch(t.tag){case 0:case 11:case 15:jo(t),t.flags&2048&&Fa(9,t,t.return);break;case 3:jo(t);break;case 12:jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uc(t)):jo(t);break;default:jo(t)}}function Uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,ev(r,t)}$0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uc(n));break;default:Uc(n)}t=t.sibling}}function ev(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Fa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Co(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else t:for(a=t;Mn!==null;){r=Mn;var c=r.sibling,u=r.return;if(X0(r),r===a){Mn=null;break t}if(c!==null){c.return=u,Mn=c;break t}Mn=u}}}var JS={getCacheForType:function(t){var n=Tn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(cn).controller.signal}},$S=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Ze=null,Te=null,Re=0,Ge=0,ti=null,Ga=!1,Ts=!1,wd=!1,da=0,sn=0,Va=0,Or=0,Nc=0,ei=0,bs=0,qo=null,jn=null,Dd=!1,Lc=0,nv=0,Oc=1/0,zc=null,ka=null,nn=0,Ti=null,zr=null,ji=0,Ud=0,Nd=null,iv=null,As=null,Rs=null,Cs=null,Yo=0,Pc=null;function ni(){return(Ie&2)!==0&&Re!==0?Re&-Re:xt.T!==null?Vd():Rt()}function av(){if(ei===0)if((Re&536870912)===0||Se){var t=$i;$i<<=1,($i&3932160)===0&&($i=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function ws(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Bv(na(t.memoizedProps,a))),Rs===null&&(Rs=[]),Rs.push(n.bind(null,r))}}function qn(t,n,a){(t===Ze&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Ds(t,0),Xa(t,Re,ei,!1)),gr(t,a),((Ie&2)===0||t!==Ze)&&(t===Ze&&((Ie&2)===0&&(Or|=a),sn===4&&Xa(t,Re,ei,!1)),qi(t))}function rv(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),c=r?nM(t,n):Od(t,n,!0),u=r;do{if(c===0){Ts&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!tM(a)){c=Od(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;c=qo;var F=T.current.memoizedState.isDehydrated;if(F&&(Ds(T,_).flags|=256),_=Od(T,_,!1),_!==2&&_!==6){if(wd&&!F){T.errorRecoveryDisabledLanes|=u,Or|=u,c=4;break t}u=jn,jn=c,u!==null&&(jn===null?jn=u:jn.push.apply(jn,u))}c=_}if(u=!1,c!==2)continue}}if(c===1){Ds(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ei,!Ga);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-j(),10<c)){if(Xa(r,n,ei,!Ga),mr(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=$d(sv.bind(null,r,a,jn,zc,Dd,n,ei,Or,bs,Ga,u,"Throttled",-0,0),c);break t}sv(r,a,jn,zc,Dd,n,ei,Or,bs,Ga,u,null,-0,0)}}break}while(!0);qi(t)}function sv(t,n,a,r,c,u,_,T,F,J,st,vt,K,rt){t.timeoutHandle=-1;var Bt=n.subtreeFlags,te=(u&335544064)===u;if(vt=null,(te||Bt&8192||(Bt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,J0(n,u,vt),te&&(Bt=vt,te=t.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=el.bind(Bt),te.finished.then(Bt,Bt))),Bt=(u&62914560)===u?Lc-j():(u&4194048)===u?nv-j():0,Bt=a1(vt,Bt),Bt!==null)){ji=u,t.cancelPendingCommit=Bt(pv.bind(null,t,n,u,a,r,c,_,T,F,J,st,vt,null,K,rt)),Xa(t,u,_,!J);return}pv(t,n,u,a,r,c,_,T,F,J,st,vt)}function tM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!Qn(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=Ll(t,n),n&=~Nc,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Dn(c),_=1<<u;r[u]=-1,c&=~_}a!==0&&D(t,a,n)}function Ic(){return(Ie&6)===0?(Wo(0),!1):!0}function Ld(){if(Te!==null){if(Ge===0)var t=Te.return;else t=Te,sa=Mr=null,Gf(t),gs=null,Uo=0,t=Te;for(;t!==null;)w0(t.alternate,t),t=t.return;Te=null}}function Ds(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,TM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ld(),Ze=t,Te=a=aa(t.current,null),Re=n,Ge=0,ti=null,Ga=!1,Ts=Ta(t,n),wd=!1,bs=ei=Nc=Or=Va=sn=0,jn=qo=null,Dd=!1,da=Ll(t,n),jl(),a}function ov(t,n){me=null,xt.H=gc,n===ms||n===nc?(n=pg(),Ge=3):n===Cf?(n=pg(),Ge=4):Ge=n===nd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Te===null&&(sn=1,vc(t,fi(n,t.current)))}function lv(){var t=bn.current;return t===null?!0:(Re&4194048)===Re?Nn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Nn:!1}function cv(){var t=xt.H;return xt.H=gc,t===null?gc:t}function uv(){var t=xt.A;return xt.A=JS,t}function Bc(){sn=4,Ga||(Re&4194048)!==Re&&bn.current!==null||(Ts=!0),(Va&134217727)===0&&(Or&134217727)===0||Ze===null||Xa(Ze,Re,ei,!1)}function Od(t,n,a){var r=Ie;Ie|=2;var c=cv(),u=uv();(Ze!==t||Re!==n)&&(zc=null,Ds(t,n)),n=!1;var _=sn;t:do try{if(Ge!==0&&Te!==null){var T=Te,F=ti;switch(Ge){case 8:Ld(),_=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var J=Ge;if(Ge=0,ti=null,Us(t,T,F,J),a&&Ts){_=0;break t}break;default:J=Ge,Ge=0,ti=null,Us(t,T,F,J)}}eM(),_=sn;break}catch(st){ov(t,st)}while(!0);return n&&t.shellSuspendCounter++,sa=Mr=null,Ie=r,xt.H=c,xt.A=u,Te===null&&(Ze=null,Re=0,jl()),_}function eM(){for(;Te!==null;)fv(Te)}function nM(t,n){var a=Ie;Ie|=2;var r=cv(),c=uv();Ze!==t||Re!==n?(zc=null,Oc=j()+500,Ds(t,n)):Ts=Ta(t,n);t:do try{if(Ge!==0&&Te!==null){n=Te;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,Us(t,n,u,1);break;case 2:case 9:if(dg(u)){Ge=0,ti=null,dv(n);break}n=function(){Ge!==2&&Ge!==9||Ze!==t||(Ge=7),qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:dg(u)?(Ge=0,ti=null,dv(n)):(Ge=0,ti=null,Us(t,n,u,7));break;case 5:var _=null;switch(Te.tag){case 26:_=Te.memoizedState;case 5:case 27:var T=Te;if(_?i_(_):T.stateNode.complete){Ge=0,ti=null;var F=T.sibling;if(F!==null)Te=F;else{var J=T.return;J!==null?(Te=J,Fc(J)):Te=null}break e}}Ge=0,ti=null,Us(t,n,u,5);break;case 6:Ge=0,ti=null,Us(t,n,u,6);break;case 8:Ld(),sn=6;break t;default:throw Error(s(462))}}iM();break}catch(st){ov(t,st)}while(!0);return sa=Mr=null,xt.H=r,xt.A=c,Ie=a,Te!==null?0:(Ze=null,Re=0,jl(),sn)}function iM(){for(;Te!==null&&!Vt();)fv(Te)}function fv(t){var n=R0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Fc(t):Te=n}function dv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=y0(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=y0(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Gf(n);var r=n;r===yn&&(Se?(Ql(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(Ql(r),Se=!0));default:w0(a,n),n=Te=eg(n,da),n=R0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Te=n}function Us(t,n,a,r){sa=Mr=null,Gf(n),gs=null,Uo=0;var c=n.return;try{if(XS(t,c,n,a,Re)){sn=1,vc(t,fi(a,t.current)),Te=null;return}}catch(u){if(c!==null)throw Te=c,u;sn=1,vc(t,fi(a,t.current)),Te=null;return}n.flags&32768?(Se||r===1?t=!0:Ts||(Re&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),hv(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){hv(n,Ga);return}t=n.return;var a=WS(n.alternate,n,da);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);sn===0&&(sn=5)}function hv(t,n){do{var a=ZS(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);sn=6,Te=null}function pv(t,n,a,r,c,u,_,T,F,J,st,vt){t.cancelPendingCommit=null;do Hc();while(nn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(Te=Ze=null,Re=0),zr=n,Ti=t,ji=a,Nd=c,iv=r,aM(t,n,a,_,T,F,vt)}}function aM(t,n,a,r,c,u,_){var T=n.lanes|n.childLanes;if(Ud=T,T|=mf,ju(t,a,T,r,c,u),Rs=null,(a&335544064)===a?(Cs=NS(t),r=10262):(Cs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,uM(bt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),bc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=xt.T,xt.T=null,c=Ft.p,Ft.p=2,u=Ie,Ie|=4;try{KS(t,n,a)}finally{Ie=u,Ft.p=c,xt.T=r}}nn=1,bc?As=DM(_,t.containerInfo,Cs,zd,Pd,sM,Id,Bd,rM):(zd(),Pd(),Id())}function rM(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function sM(){nn===3&&(nn=0,K0(zr,Ti),nn=4)}function zd(){if(nn===1){nn=0;var t=Ti,n=zr,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=xt.T,xt.T=null;var c=Ft.p;Ft.p=2;var u=Ie;Ie|=4;try{ko=Cc=!1,W0(n,t,a),a=Kd;var _=jm(t.containerInfo),T=a.focusedElem,F=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&Xm(T.ownerDocument.documentElement,T)){if(F!==null&&uf(T)){var J=F.start,st=F.end;if(st===void 0&&(st=J),"selectionStart"in T)T.selectionStart=J,T.selectionEnd=Math.min(st,T.value.length);else{var vt=T.ownerDocument||document,K=vt&&vt.defaultView||window;if(K.getSelection){var rt=K.getSelection(),Bt=T.textContent.length,te=Math.min(F.start,Bt),ge=F.end===void 0?te:Math.min(F.end,Bt);!rt.extend&&te>ge&&(_=ge,ge=te,te=_);var Q=km(T,te),k=km(T,ge);if(Q&&k&&(rt.rangeCount!==1||rt.anchorNode!==Q.node||rt.anchorOffset!==Q.offset||rt.focusNode!==k.node||rt.focusOffset!==k.offset)){var nt=vt.createRange();nt.setStart(Q.node,Q.offset),rt.removeAllRanges(),te>ge?(rt.addRange(nt),rt.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),rt.addRange(nt))}}}}for(vt=[],rt=T;rt=rt.parentNode;)rt.nodeType===1&&vt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<vt.length;T++){var gt=vt[T];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Fs=!!Zd,Kd=Zd=null}finally{Ie=u,Ft.p=c,xt.T=r}}t.current=n,nn=2}}function Pd(){if(nn===2){nn=0;var t=Ti,n=zr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=xt.T,xt.T=null;var r=Ft.p;Ft.p=2;var c=Ie;Ie|=4;try{V0(t,n.alternate,n)}finally{Ie=c,Ft.p=r,xt.T=a}}nn=3}}function Id(){if(nn===4||nn===3){nn=0;var t=As;As=null,pe();var n=Ti,a=zr,r=ji,c=iv,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,zr=Ti=null,mv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),et(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=xt.T,u=Ft.p,Ft.p=2,xt.T=null;try{for(var _=n.onRecoverableError,T=0;T<c.length;T++){var F=c[T];_(F.value,{componentStack:F.stack})}}finally{xt.T=a,Ft.p=u}}if(c=Rs,_=Cs,Cs=null,c!==null&&(Rs=null,_===null&&(_=[]),t!==null))for(F=0;F<c.length;F++)a=(0,c[F])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Hc(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Pc?Yo++:(Yo=0,Pc=n):(Yo=0,Pc=null),Wo(0)}}function mv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function Hc(){return As!==null&&(As.skipTransition(),As=null),zd(),Pd(),Id(),Bd()}function Bd(){if(nn!==5)return!1;var t=Ti,n=Ud;Ud=0;var a=et(ji),r=xt.T,c=Ft.p;try{Ft.p=32>a?32:a,xt.T=null,a=Nd,Nd=null;var u=Ti,_=ji;if(nn=0,zr=Ti=null,ji=0,(Ie&6)!==0)throw Error(s(331));var T=Ie;if(Ie|=4,tv(u.current),Q0(u,u.current,_,a),Ie=T,Wo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ae,u)}catch{}return!0}finally{Ft.p=c,xt.T=r,mv(t,n)}}function gv(t,n,a){n=fi(a,n),n=ed(t.stateNode,n,2),t=za(t,n,2),t!==null&&(gr(t,2),qi(t))}function Ve(t,n,a){if(t.tag===3)gv(t,t,a);else for(;n!==null;){if(n.tag===3){gv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=d0(2),r=za(n,a,2),r!==null&&(h0(a,r,n,t),gr(r,2),qi(r));break}}n=n.return}}function Fd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new $S;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(wd=!0,c.add(a),t=oM.bind(null,t,n,a),n.then(t,t))}function oM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Re&a)===a&&((sn===4||sn===3&&(Re&62914560)===Re&&300>j()-Lc)&&(Ie&2)===0?Ds(t,0):Nc|=a,bs===Re&&(bs=0)),qi(t)}function vv(t,n){n===0&&(n=Ol()),t=xr(t,n),t!==null&&(gr(t,n),qi(t))}function lM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),vv(t,a)}function cM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),vv(t,a)}function uM(t,n){return ie(t,n)}var Ns=null,Ls=null,Hd=!1,Gc=!1,Gd=!1,ja=0;function qi(t){t!==Ls&&t.next===null&&(Ls===null?Ns=Ls=t:Ls=Ls.next=t),Gc=!0,Hd||(Hd=!0,dM())}function Wo(t,n){if(!Gd&&Gc){Gd=!0;do for(var a=!1,r=Ns;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var _=r.suspendedLanes,T=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=c&~(_&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Sv(r,u))}else u=Re,u=mr(r,r===Ze?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ta(r,u)||(a=!0,Sv(r,u));r=r.next}while(a);Gd=!1}}function fM(){_v()}function _v(){Gc=Hd=!1;var t=0;ja!==0&&EM()&&(t=ja);for(var n=j(),a=null,r=Ns;r!==null;){var c=r.next,u=xv(r,n);u===0?(r.next=null,a===null?Ns=c:a.next=c,c===null&&(Ls=a)):(a=r,(t!==0||(u&3)!==0)&&(Gc=!0)),r=c}nn!==0&&nn!==5||Wo(t),ja!==0&&(ja=0)}function xv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-Dn(u),T=1<<_,F=c[_];F===-1?((T&a)===0||(T&r)!==0)&&(c[_]=Xu(T,n)):F<=n&&(t.expiredLanes|=T),u&=~T}if(n=Ze,a=Re,a=mr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&qt(r),et(a)){case 2:case 8:a=Kt;break;case 32:a=bt;break;case 268435456:a=ee;break;default:a=bt}return r=yv.bind(null,t),a=ie(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&qt(r),t.callbackPriority=2,t.callbackNode=null,2}function yv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=Re;return r=mr(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(rv(t,r,n),xv(t,j()),t.callbackNode!=null&&t.callbackNode===a?yv.bind(null,t):null)}function Sv(t,n){if(Hc())return null;rv(t,n,!0)}function dM(){bM(function(){(Ie&6)!==0?ie(It,fM):_v()})}function Vd(){if(ja===0){var t=br;t===0&&(t=hr,hr<<=1,(hr&261888)===0&&(hr=256)),ja=t}return ja}function Mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function hM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=Mv((c[$t]||null).action),_=r.submitter;_&&(n=(n=_[$t]||null)?Mv(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var T=new Gl("action","action",null,r,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var F=new FormData(c,_);Kf(a,{pending:!0,data:F,method:c.method,action:u},null,F)}}else typeof u=="function"&&(T.preventDefault(),F=new FormData(c,_),Kf(a,{pending:!0,data:F,method:c.method,action:u},u,F))},currentTarget:c}]})}}for(var kd=0;kd<pf.length;kd++){var Xd=pf[kd],pM=Xd.toLowerCase(),mM=Xd[0].toUpperCase()+Xd.slice(1);yi(pM,"on"+mM)}yi(Wm,"onAnimationEnd"),yi(Zm,"onAnimationIteration"),yi(Km,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(TS,"onTransitionRun"),yi(bS,"onTransitionStart"),yi(AS,"onTransitionCancel"),yi(Qm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function Ev(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],F=T.instance,J=T.currentTarget;if(T=T.listener,F!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=J;try{u(c)}catch(st){Xl(st)}c.currentTarget=null,u=F}else for(_=0;_<r.length;_++){if(T=r[_],F=T.instance,J=T.currentTarget,T=T.listener,F!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=J;try{u(c)}catch(st){Xl(st)}c.currentTarget=null,u=F}}}}function be(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var r=t+"__bubble";a.has(r)||(Tv(n,t,2,!1),a.add(r))}function jd(t,n,a){var r=0;n&&(r|=4),Tv(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function qd(t){if(!t[Vc]){t[Vc]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(gM.has(a)||jd(a,!1,t),jd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,jd("selectionchange",!1,n))}}function Tv(t,n,a,r){switch(h_(n)){case 2:var c=l1;break;case 8:c=c1;break;default:c=dh}a=c.bind(null,n,a,t),c=void 0,!$u||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Yd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===c)break;if(_===4)for(_=r.return;_!==null;){var F=_.tag;if((F===3||F===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;T!==null;){if(_=Pe(T),_===null)return;if(F=_.tag,F===5||F===6||F===26||F===27){r=u=_;continue t}T=T.parentNode}}r=r.return}Tm(function(){var J=u,st=Qu(a),vt=[];t:{var K=Jm.get(t);if(K!==void 0){var rt=Gl,Bt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":rt=tS;break;case"focusin":Bt="focus",rt=af;break;case"focusout":Bt="blur",rt=af;break;case"beforeblur":case"afterblur":rt=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=rS;break;case Wm:case Zm:case Km:rt=jy;break;case Qm:rt=oS;break;case"scroll":case"scrollend":rt=Hy;break;case"wheel":rt=cS;break;case"copy":case"cut":case"paste":rt=Yy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=wm;break;case"submit":rt=iS;break;case"toggle":case"beforetoggle":rt=fS}var te=(n&4)!==0,ge=!te&&(t==="scroll"||t==="scrollend"),Q=te?K!==null?K+"Capture":null:K;te=[];for(var k=J,nt;k!==null;){var gt=k;if(nt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||nt===null||Q===null||(gt=vo(k,Q),gt!=null&&te.push(Ko(k,gt,nt))),ge)break;k=k.return}0<te.length&&(K=new rt(K,Bt,null,a,st),vt.push({event:K,listeners:te}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",rt&&a!==Ku&&(Bt=a.relatedTarget||a.fromElement)&&(Pe(Bt)||Bt[ce]))break t;(K||rt)&&(Bt=st.window===st?st:(rt=st.ownerDocument)?rt.defaultView||rt.parentWindow:window,K?(rt=a.relatedTarget||a.toElement,K=J,rt=rt?Pe(rt):null,rt!==null&&(ge=f(rt),te=rt.tag,rt!==ge||te!==5&&te!==27&&te!==6)&&(rt=null)):(K=null,rt=J),K!==rt&&(te=Rm,gt="onMouseLeave",Q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(te=wm,gt="onPointerLeave",Q="onPointerEnter",k="pointer"),ge=K==null?Bt:mn(K),nt=rt==null?Bt:mn(rt),Bt=new te(gt,k+"leave",K,a,st),Bt.target=ge,Bt.relatedTarget=nt,gt=null,Pe(st)===J&&(te=new te(Q,k+"enter",rt,a,st),te.target=nt,te.relatedTarget=ge,gt=te),ge=gt,te=K&&rt?I(K,rt,vM):null,K!==null&&bv(vt,Bt,K,te,!1),rt!==null&&ge!==null&&bv(vt,ge,rt,te,!0)))}t:{if(K=J?mn(J):window,rt=K.nodeName&&K.nodeName.toLowerCase(),rt==="select"||rt==="input"&&K.type==="file")var Wt=Im;else if(zm(K))if(Bm)Wt=SS;else{Wt=xS;var Ce=_S}else rt=K.nodeName,!rt||rt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?J&&Zu(J.elementType)&&(Wt=Im):Wt=yS;if(Wt&&(Wt=Wt(t,J))){Pm(vt,Wt,a,st);break t}Ce&&Ce(t,K,J)}switch(Ce=J?mn(J):window,t){case"focusin":(zm(Ce)||Ce.contentEditable==="true")&&(os=Ce,ff=J,bo=null);break;case"focusout":bo=ff=os=null;break;case"mousedown":df=!0;break;case"contextmenu":case"mouseup":case"dragend":df=!1,qm(vt,a,st);break;case"selectionchange":if(ES)break;case"keydown":case"keyup":qm(vt,a,st)}var se;if(sf)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else ss?Lm(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(Dm&&a.locale!=="ko"&&(ss||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&ss&&(se=bm()):(Aa=st,tf="value"in Aa?Aa.value:Aa.textContent,ss=!0)),Ce=kc(J,ue),0<Ce.length&&(ue=new Cm(ue,t,null,a,st),vt.push({event:ue,listeners:Ce}),se?ue.data=se:(se=Om(a),se!==null&&(ue.data=se)))),(se=hS?pS(t,a):mS(t,a))&&(ue=kc(J,"onBeforeInput"),0<ue.length&&(Ce=new Cm("onBeforeInput","beforeinput",null,a,st),vt.push({event:Ce,listeners:ue}),Ce.data=se)),hM(vt,t,J,a,st)}Ev(vt,n)})}function Ko(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=vo(t,a),c!=null&&r.unshift(Ko(t,c,u)),c=vo(t,n),c!=null&&r.push(Ko(t,c,u))),t.tag===3)return r;t=t.return}return[]}function vM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function bv(t,n,a,r,c){for(var u=n._reactName,_=[];a!==null&&a!==r;){var T=a,F=T.alternate,J=T.stateNode;if(T=T.tag,F!==null&&F===r)break;T!==5&&T!==26&&T!==27||J===null||(F=J,c?(J=vo(a,u),J!=null&&_.unshift(Ko(a,J,F))):c||(J=vo(a,u),J!=null&&_.push(Ko(a,J,F)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var _M=/\r\n?/g,xM=/\u0000|\uFFFD/g;function Av(t){return(typeof t=="string"?t:""+t).replace(_M,`
`).replace(xM,"")}function Rv(t,n){return n=Av(n),Av(t)===n}function ke(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||is(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&is(t,""+r);else return;break;case"className":Pl(t,"class",r);break;case"tabIndex":Pl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,r);break;case"style":Mm(t,r,u);return;case"data":if(n!=="object"){Pl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),zl(t,"popover",r);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":zl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=By.get(a)||a,zl(t,a,r);else return}Le=!0}function Wd(t,n,a,r,c,u){switch(a){case"style":Mm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")is(t,r);else if(typeof r=="number"||typeof r=="bigint")is(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[$t]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):zl(t,a,r)}return}Le=!0}function Cn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var _=a[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,_,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var T=u=_=c=null,F=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":_=st;break;case"checked":F=st;break;case"defaultChecked":J=st;break;case"value":u=st;break;case"defaultValue":T=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:ke(t,n,r,st,a,null)}}_m(t,u,T,F,J,_,c,!1);return;case"select":be("invalid",t),r=_=u=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":u=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:ke(t,n,c,T,a,null)}n=u,a=_,t.multiple=!!r,n!=null?ns(t,!!r,n,!1):a!=null&&ns(t,!!r,a,!0);return;case"textarea":be("invalid",t),u=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":c=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:ke(t,n,_,T,a,null)}ym(t,r,c,u);return;case"option":for(F in a)a.hasOwnProperty(F)&&(r=a[F],r!=null)&&(F==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,F,r,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<Zo.length;r++)be(Zo[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,J,r,a,null)}return;default:if(Zu(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Wd(t,n,st,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&ke(t,n,T,r,a,null))}var yM={};function SM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,_=null,T=null,F=null,J=null,st=null;for(rt in a){var vt=a[rt];if(a.hasOwnProperty(rt)&&vt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":F=vt;default:r.hasOwnProperty(rt)||ke(t,n,rt,null,r,vt)}}for(var K in r){var rt=r[K];if(vt=a[K],r.hasOwnProperty(K)&&(rt!=null||vt!=null))switch(K){case"type":rt!==vt&&(Le=!0),u=rt;break;case"name":rt!==vt&&(Le=!0),c=rt;break;case"checked":rt!==vt&&(Le=!0),J=rt;break;case"defaultChecked":rt!==vt&&(Le=!0),st=rt;break;case"value":rt!==vt&&(Le=!0),_=rt;break;case"defaultValue":rt!==vt&&(Le=!0),T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==vt&&ke(t,n,K,rt,r,vt)}}Yu(t,_,T,F,J,st,u,c);return;case"select":rt=_=T=K=null;for(u in a)if(F=a[u],a.hasOwnProperty(u)&&F!=null)switch(u){case"value":break;case"multiple":rt=F;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,F)}for(c in r)if(u=r[c],F=a[c],r.hasOwnProperty(c)&&(u!=null||F!=null))switch(c){case"value":u!==F&&(Le=!0),K=u;break;case"defaultValue":u!==F&&(Le=!0),T=u;break;case"multiple":u!==F&&(Le=!0),_=u;default:u!==F&&ke(t,n,c,u,r,F)}n=T,a=_,r=rt,K!=null?ns(t,!!a,K,!1):!!r!=!!a&&(n!=null?ns(t,!!a,n,!0):ns(t,!!a,a?[]:"",!1));return;case"textarea":rt=K=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:ke(t,n,T,null,r,c)}for(_ in r)if(c=r[_],u=a[_],r.hasOwnProperty(_)&&(c!=null||u!=null))switch(_){case"value":c!==u&&(Le=!0),K=c;break;case"defaultValue":c!==u&&(Le=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&ke(t,n,_,c,r,u)}xm(t,K,rt);return;case"option":for(var Bt in a)K=a[Bt],a.hasOwnProperty(Bt)&&K!=null&&!r.hasOwnProperty(Bt)&&(Bt==="selected"?t.selected=!1:ke(t,n,Bt,null,r,K));for(F in r)K=r[F],rt=a[F],r.hasOwnProperty(F)&&K!==rt&&(K!=null||rt!=null)&&(F==="selected"?(K!==rt&&(Le=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):ke(t,n,F,K,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)K=a[te],a.hasOwnProperty(te)&&K!=null&&!r.hasOwnProperty(te)&&ke(t,n,te,null,r,K);for(J in r)if(K=r[J],rt=a[J],r.hasOwnProperty(J)&&K!==rt&&(K!=null||rt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:ke(t,n,J,K,r,rt)}return;default:if(Zu(n)){for(var ge in a)K=a[ge],a.hasOwnProperty(ge)&&K!==void 0&&!r.hasOwnProperty(ge)&&Wd(t,n,ge,void 0,r,K);for(st in r)K=r[st],rt=a[st],!r.hasOwnProperty(st)||K===rt||K===void 0&&rt===void 0||Wd(t,n,st,K,r,rt);return}}for(var Q in a)K=a[Q],a.hasOwnProperty(Q)&&K!=null&&!r.hasOwnProperty(Q)&&ke(t,n,Q,null,r,K);for(vt in r)K=r[vt],rt=a[vt],!r.hasOwnProperty(vt)||K===rt||K==null&&rt==null||ke(t,n,vt,K,r,rt)}function Cv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function MM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,_=c.initiatorType,T=c.duration;if(u&&T&&Cv(_)){for(_=0,T=c.responseEnd,r+=1;r<a.length;r++){var F=a[r],J=F.startTime;if(J>T)break;var st=F.transferSize,vt=F.initiatorType;st&&Cv(vt)&&(F=F.responseEnd,_+=st*(F<T?1:(T-J)/(F-J)))}if(--r,n+=8*(u+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Zd=null,Kd=null;function Qo(t){return t.nodeType===9?t:t.ownerDocument}function wv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Uv(t,n,a,r){return a=Qo(a).createElement(t),a[Pt]=r,a[$t]=n,Cn(a,t,n),Ne(a),a}function Qd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jd=null;function EM(){var t=window.event;return t&&t.type==="popstate"?t===Jd?!1:(Jd=t,!0):(Jd=null,!1)}var $d=typeof setTimeout=="function"?setTimeout:void 0,TM=typeof clearTimeout=="function"?clearTimeout:void 0,Nv=typeof Promise=="function"?Promise:void 0,Lv=typeof requestAnimationFrame=="function"?requestAnimationFrame:$d,bM=typeof queueMicrotask=="function"?queueMicrotask:typeof Nv<"u"?function(t){return Nv.resolve(null).then(t).catch(AM)}:$d;function AM(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function Ov(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Hs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")oh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,oh(a);for(var u=a.firstChild;u;){var _=u.nextSibling,T=u.nodeName;u[ze]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=_}}else a==="body"&&oh(t.ownerDocument.body);a=c}while(a);Hs(n)}function zv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Pv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Iv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function RM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function th(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return RM(n,a,t)}function CM(t){return t.documentElement.clientHeight}function wM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function DM(t,n,a,r,c,u,_,T,F){var J=n.nodeType===9?n:n.ownerDocument;try{var st=J.startViewTransition({update:function(){var K=J.defaultView,rt=K.navigation&&K.navigation.transition,Bt=J.fonts.status;r();var te=[];if(Bt==="loaded"&&(CM(J),J.fonts.status==="loading"&&te.push(J.fonts.ready)),Bt=te.length,t!==null)for(var ge=t.suspenseyImages,Q=0,k=0;k<ge.length;k++){var nt=ge[k];if(!nt.complete){var gt=nt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<K.innerHeight&&gt.left<K.innerWidth){if(Q+=a_(nt),Q>qc){te.length=Bt;break}nt=new Promise(wM.bind(nt)),te.push(nt)}}}if(0<te.length)return K=Promise.race([Promise.all(te),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,K]):K).then(u,u);if(c(),rt)return rt.finished.then(u,u);u()},types:a});J.__reactViewTransition=st;var vt=[];return st.ready.then(function(){for(var K=J.documentElement.getAnimations({subtree:!0}),rt=0;rt<K.length;rt++){var Bt=K[rt],te=Bt.effect,ge=te.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){vt.push(Bt),Bt=te.getKeyframes();for(var Q=ge=void 0,k=!0,nt=0;nt<Bt.length;nt++){var gt=Bt[nt],Wt=gt.width;if(ge===void 0)ge=Wt;else if(ge!==Wt){k=!1;break}if(Wt=gt.height,Q===void 0)Q=Wt;else if(Q!==Wt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&ge!==void 0&&Q!==void 0&&(te.setKeyframes(Bt),k=getComputedStyle(te.target,te.pseudoElement),k.width!==ge||k.height!==Q)&&(k=Bt[0],k.width=ge,k.height=Q,k=Bt[Bt.length-1],k.width=ge,k.height=Q,te.setKeyframes(Bt))}}_()},function(K){J.__reactViewTransition===st&&(J.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&F(K)}finally{r(),c(),_()}}),st.finished.finally(function(){for(var K=0;K<vt.length;K++)vt[K].cancel();J.__reactViewTransition===st&&(J.__reactViewTransition=null),T()}),st}catch{return r(),c(),_(),null}}function Pr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Pr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:B({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Pr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bv(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Hv(u,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(F){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Os(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),p(this._fragmentFiber.child,!1,UM,t,T,r)}this._eventListeners=u}};function UM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Hv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Os(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,NM,t,a,c),r.splice(n,1),u!==null&&u()}};function NM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Os(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Fv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Hv(t,n,a,r){if(t.length===0)return-1;r=Fv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Fv(u.optionsOrUseCapture)===r)return c}return-1}ii.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Os(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Os(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Gv,t,void 0,void 0)};function Gv(t,n){return t.tag===6?!1:(t=M(t),XM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,eh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Gv(n[a],t);a--);};function eh(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Qo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,LM,t,void 0,void 0))};function LM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,OM,t,void 0,void 0)};function OM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,zM,t,void 0,void 0);for(var a=n=0;a<bi.length;a++){var r=bi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function zM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var bi=[],nh=!1;function PM(t,n,a){bi.push({fragmentInstance:t,observer:n,instance:a}),nh||(nh=!0,jM(function(){nh=!1;var r=bi;bi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,IM,t,void 0,void 0),t};function IM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,eh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),F=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||F||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||BM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function BM(t,n,a,r,c){var u=Pe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=I(a,u,z),n===null?n=!1:(p(n,!0,w,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=I(r,u,z),n===null?n=!1:(p(n,!0,A,u,r),u=x,N=x=null,n=u!==null)),n):!1}function Vv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,eh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Vv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Vv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function FM(t,n){return t=M(t),kv(t,n),!1}function kv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Xv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var _=0,T=0;T<bi.length;T++){var F=bi[T];(F.fragmentInstance!==n||F.observer!==u||F.instance!==t)&&(bi[_++]=F)}bi.length=_,u.observe(t)}),kv(t,n))}function HM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?PM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ih(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ih(a),le(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function GM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function VM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function jv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function ah(t){return t.data==="$?"||t.data==="$~"}function rh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function kM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sh=null;function qv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Yv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function XM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function jM(t){Lv(function(){Lv(function(n){return t(n)})})}function Wv(t,n,a){switch(n=Qo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Zv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(t,n,r,null,yM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),le(t)}function oh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);le(t)}var vi=new Map,Kv=new Set;function Jo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ha=Ft.d;Ft.d={f:qM,r:YM,D:WM,C:ZM,L:KM,m:QM,X:$M,S:JM,M:t1};function qM(){var t=ha.f(),n=Ic();return t||n}function YM(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?Jg(n):ha.r(t)}var zs=typeof document>"u"?null:document;function Qv(t,n,a){var r=zs;if(r&&typeof n=="string"&&n){var c=ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Kv.has(c)||(Kv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function WM(t){ha.D(t),Qv("dns-prefetch",t,null)}function ZM(t,n){ha.C(t,n),Qv("preconnect",t,n)}function KM(t,n,a){ha.L(t,n,a);var r=zs;if(r&&t&&n){var c='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+ci(a.imageSizes)+'"]')):c+='[href="'+ci(t)+'"]';var u=c;switch(n){case"style":u=Ps(t);break;case"script":u=Is(t)}if(!(vi.has(u)||(t=B({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),vi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector($o(u))||n==="script"&&r.querySelector(tl(u))))){var _=r.createElement("link");Cn(_,"link",t),n==="style"&&(_[Ue]=!0,_.onload=_.onerror=function(){ba(_)}),Ne(_),r.head.appendChild(_)}}}function QM(t,n){ha.m(t,n);var a=zs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Is(t)}if(!vi.has(u)&&(t=B({rel:"modulepreload",href:t},n),vi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(tl(u)))return}r=a.createElement("link"),Cn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function JM(t,n,a){ha.S(t,n,a);var r=zs;if(r&&t){var c=Zn(r).hoistableStyles,u=Ps(t);n=n||"default";var _=c.get(u);if(!_){var T={loading:0,preload:null};if(_=r.querySelector($o(u)))T.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":n},a),(a=vi.get(u))&&lh(t,a);var F=_=r.createElement("link");Ne(F),Cn(F,"link",t),F._p=new Promise(function(J,st){F.onload=J,F.onerror=st}),F.addEventListener("load",function(){T.loading|=1}),F.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Xc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},c.set(u,_)}}}function $M(t,n){ha.X(t,n);var a=zs;if(a&&t){var r=Zn(a).hoistableScripts,c=Is(t),u=r.get(c);u||(u=a.querySelector(tl(c)),u||(t=B({src:t,async:!0},n),(n=vi.get(c))&&ch(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function t1(t,n){ha.M(t,n);var a=zs;if(a&&t){var r=Zn(a).hoistableScripts,c=Is(t),u=r.get(c);u||(u=a.querySelector(tl(c)),u||(t=B({src:t,async:!0,type:"module"},n),(n=vi.get(c))&&ch(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Jv(t,n,a,r){var c=(c=re.current)?Jo(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ps(a.href),n=Zn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ps(a.href);var u=Zn(c).hoistableStyles,_=u.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=c.querySelector($o(t)))?u._p||(_.instance=u,_.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vi.set(t,u)),e1(c,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Is(a),n=Zn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ps(t){return'href="'+ci(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function $v(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function e1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ba.bind(null,n),Cn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Is(t){return'[src="'+ci(t)+'"]'}function tl(t){return"script[async]"+t}function t_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var c=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",c),Xc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Ps(a.href);var u=t.querySelector($o(c));if(u)return n.state.loading|=4,n.instance=u,Ne(u),u;r=$v(a),(c=vi.get(c))&&lh(r,c),u=(t.ownerDocument||t).createElement("link"),Ne(u);var _=u;return _._p=new Promise(function(T,F){_.onload=T,_.onerror=F}),Cn(u,"link",r),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Is(a.src),(c=t.querySelector(tl(u)))?(n.instance=c,Ne(c),c):(r=a,(c=vi.get(u))&&(r=B({},a),ch(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ne(c),Cn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xc(r,a.precedence,t));return n.instance}function Xc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)u=T;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var jc=null;function e_(t,n,a){if(jc===null){var r=new Map,c=jc=new Map;c.set(a,r)}else c=jc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[ze]||u[Pt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(u):r.set(_,[u])}}return r}function uh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function n1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function n_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function i_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function a_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function r_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=a_(n),t.suspenseyImages.push(n)),t=r1.bind(t),n.decode().then(t,t))}function i1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Ps(r.href),u=n.querySelector($o(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=el.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ne(u);return}u=n.ownerDocument||n,r=$v(r),(c=vi.get(c))&&lh(r,c),u=u.createElement("link"),Ne(u);var _=u;_._p=new Promise(function(T,F){_.onload=T,_.onerror=F}),Cn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=el.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function a1(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*MM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function s_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function el(){this.count--,s_(this)}function r1(){this.imgCount--,s_(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(s1,t),Yc=null,el.call(t))}function s1(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var r=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var _=c[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),u=a.get(_)||r,u===r&&a.set(null,c),a.set(_,c),this.count++,r=el.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Bs={$$typeof:at,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function o1(t,n,a,r,c,u,_,T,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=go(0),this.hiddenUpdates=go(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function o_(t,n,a,r,c,u,_,T,F,J,st,vt){return t=new o1(t,n,a,_,F,J,st,vt,T),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},wf(u),t}function l_(t){return t?(t=us,t):us}function c_(t,n,a,r,c,u){c=l_(c),r.context===null?r.context=c:r.pendingContext=c,r=Oa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=za(t,r,n),a!==null&&(qn(a,t,n),No(a,t,n))}function u_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fh(t,n){u_(t,n),(t=t.alternate)&&u_(t,n)}function f_(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&qn(n,t,67108864),fh(t,67108864)}}function d_(t){if(t.tag===13||t.tag===31){var n=ni();n=ht(n);var a=xr(t,n);a!==null&&qn(a,t,n),fh(t,n)}}var Fs=!0;function l1(t,n,a,r){var c=xt.T;xt.T=null;var u=Ft.p;try{Ft.p=2,dh(t,n,a,r)}finally{Ft.p=u,xt.T=c}}function c1(t,n,a,r){var c=xt.T;xt.T=null;var u=Ft.p;try{Ft.p=8,dh(t,n,a,r)}finally{Ft.p=u,xt.T=c}}function dh(t,n,a,r){if(Fs){var c=hh(r);if(c===null)Yd(t,n,r,Zc,a),p_(t,r);else if(f1(c,t,n,a,r))r.stopPropagation();else if(p_(t,r),n&4&&-1<u1.indexOf(t)){for(;c!==null;){var u=ye(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=li(u.pendingLanes);if(_!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var F=1<<31-Dn(_);T.entanglements[1]|=F,_&=~F}qi(u),(Ie&6)===0&&(Oc=j()+500,Wo(0))}}break;case 31:case 13:T=xr(u,2),T!==null&&qn(T,u,2),Ic(),fh(u,2)}if(u=hh(r),u===null&&Yd(t,n,r,Zc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else Yd(t,n,r,null,a)}}function hh(t){return t=Qu(t),ph(t)}var Zc=null;function ph(t){if(Zc=null,t=Pe(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function h_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case It:return 2;case Kt:return 8;case bt:case yt:return 32;case ee:return 268435456;default:return 32}default:return 32}}var mh=!1,Ya=null,Wa=null,Za=null,nl=new Map,il=new Map,Ka=[],u1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function p_(t,n){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(n.pointerId)}}function al(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ye(n),n!==null&&f_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function f1(t,n,a,r,c){switch(n){case"focusin":return Ya=al(Ya,t,n,a,r,c),!0;case"dragenter":return Wa=al(Wa,t,n,a,r,c),!0;case"mouseover":return Za=al(Za,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return nl.set(u,al(nl.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,il.set(u,al(il.get(u)||null,t,n,a,r,c)),!0}return!1}function m_(t){var n=Pe(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,kt(t.priority,function(){d_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,kt(t.priority,function(){d_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=hh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Ku=r,a.target.dispatchEvent(r),Ku=null}else return n=ye(a),n!==null&&f_(n),t.blockedOn=a,!1;n.shift()}return!0}function g_(t,n,a){Kc(t)&&a.delete(n)}function d1(){mh=!1,Ya!==null&&Kc(Ya)&&(Ya=null),Wa!==null&&Kc(Wa)&&(Wa=null),Za!==null&&Kc(Za)&&(Za=null),nl.forEach(g_),il.forEach(g_)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,mh||(mh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,d1)))}var Jc=null;function v_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(ph(r||a)===null)continue;break}var u=ye(a);u!==null&&(t.splice(n,3),n-=3,Kf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Hs(t){function n(F){return Qc(F,t)}Ya!==null&&Qc(Ya,t),Wa!==null&&Qc(Wa,t),Za!==null&&Qc(Za,t),nl.forEach(n),il.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)m_(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],_=c[$t]||null;if(typeof u=="function")_||v_(a);else if(_){var T=null;if(u&&u.hasAttribute("formAction")){if(c=u,_=u[$t]||null)T=_.formAction;else if(ph(c)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),v_(a)}}}function __(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function gh(t){this._internalRoot=t}$c.prototype.render=gh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ni();c_(a,r,t,n,null,null)},$c.prototype.unmount=gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;c_(t.current,2,null,t,null,null),Ic(),n[ce]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=Rt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&m_(t)}};var x_=e.version;if(x_!=="19.3.1")throw Error(s(527,x_,"19.3.1"));Ft.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var h1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Ae=tu.inject(h1),en=tu}catch{}}return sl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=l0,u=c0,_=u0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=o_(t,1,!1,null,null,a,r,null,c,u,_,__),t[ce]=n.current,qd(t),new gh(n)},sl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=l0,_=c0,T=u0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=o_(t,1,!0,n,a??null,r,c,F,u,_,T,__),n.context=l_(null),a=n.current,r=ni(),r=ht(r),c=Oa(r),c.callback=null,za(a,c,r),a=r,n.current.lanes=a,gr(n,a),qi(n),t[ce]=n.current,qd(t),new $c(n)},sl.version="19.3.1",sl}var D_;function A1(){if(D_)return xh.exports;D_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xh.exports=b1(),xh.exports}var R1=A1();const C1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),w1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),U_=o=>{const e=w1(o);return e.charAt(0).toUpperCase()+e.slice(1)},Ix=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),D1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var U1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const N1=Zt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},g)=>Zt.createElement("svg",{ref:g,...U1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Ix("lucide",l),...!f&&!D1(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,v])=>Zt.createElement(m,v)),...Array.isArray(f)?f:[f]]));const _e=(o,e)=>{const i=Zt.forwardRef(({className:s,...l},f)=>Zt.createElement(N1,{ref:f,iconNode:e,className:Ix(`lucide-${C1(U_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=U_(o),i};const L1=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],O1=_e("arrow-down",L1);const z1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Bx=_e("arrow-right",z1);const P1=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],I1=_e("arrow-up",P1);const B1=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],F1=_e("bike",B1);const H1=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],G1=_e("bus",H1);const V1=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],k1=_e("calendar-days",V1);const X1=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],j1=_e("car-front",X1);const q1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ml=_e("check",q1);const Y1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],wu=_e("chevron-down",Y1);const W1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Z1=_e("chevron-right",W1);const K1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Q1=_e("circle-question-mark",K1);const J1=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],$1=_e("clipboard-paste",J1);const tE=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],eE=_e("clock-3",tE);const nE=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],iE=_e("copy",nE);const aE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Fx=_e("download",aE);const rE=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],sE=_e("ellipsis",rE);const oE=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],lE=_e("file-text",oE);const cE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],uE=_e("footprints",cE);const fE=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],dE=_e("gauge",fE);const hE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],pE=_e("grip-vertical",hE);const mE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],gE=_e("list",mE);const vE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],N_=_e("loader-circle",vE);const _E=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Du=_e("map-pin",_E);const xE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],yE=_e("maximize",xE);const SE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],ME=_e("minimize",SE);const EE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],TE=_e("pause",EE);const bE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],AE=_e("plane",bE);const RE=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],CE=_e("play",RE);const wE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Hx=_e("plus",wE);const DE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],UE=_e("rectangle-horizontal",DE);const NE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],LE=_e("rectangle-vertical",NE);const OE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Gx=_e("rotate-ccw",OE);const zE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],L_=_e("search",zE);const PE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],IE=_e("shield-check",PE);const BE=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],FE=_e("ship",BE);const HE=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],GE=_e("sliders-horizontal",HE);const VE=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],kE=_e("sparkles",VE);const XE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],jE=_e("square",XE);const qE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],YE=_e("train-front",qE);const WE=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ZE=_e("trash-2",WE);const KE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Vx=_e("x",KE),Uu=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],Bu=[.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,5],QE=[5,10,15,20,25,30,35,40,45,50,55,60];function O_(o){return Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0")}const _l=120,Fu=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],JE=new Intl.DisplayNames(["en"],{type:"region"}),Jp=o=>o?JE.of(o)||o:"Custom location",kx=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",Eh=o=>o[5]||o[0];function $p(o,e){const i=Math.PI/180,s=Math.sin((e[2]-o[2])*i/2)**2+Math.cos(o[2]*i)*Math.cos(e[2]*i)*Math.sin((e[3]-o[3])*i/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const tm=(o,e)=>e.mode==="Drive"&&e.road?e.road.length:$p(o.place,e.place),Xx=o=>o.slice(1).reduce((e,i,s)=>e+tm(o[s],i),0);function jx(o,{seconds:e,summary:i}){const s=e-(i?.5:0),l=o.slice(1).map((p,y)=>{const S=tm(o[y],p),b=Bu.includes(p.speed??1)?p.speed??1:1;return(1+.48*Math.min(1,Math.sqrt(S/8800)))/b}),f=Math.max(l.length,Math.round(30*(s-Math.min(1.25,s*.13))));if(f===l.length)return{end:s,duration:f/30,frames:l.map(()=>1)};let d=f,h=l.reduce((p,y)=>p+y,0);for(const p of[...l].sort((y,S)=>y-S)){if(p*d>=h)break;d--,h-=p}let g=0,m=0;const v=l.map(p=>{g+=Math.max(1,p*d/h);const y=Math.round(g),S=y-m;return m=y,S});return{end:s,duration:f/30,frames:v}}const Nu=o=>Math.round(o).toLocaleString("en-US"),Lu=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let qx=[];const $E=[["16th St. Mission","US",37.765062,-122.419694,"CA"],["Oaks Card Club Emeryville","US",37.83195,-122.28046,"CA"],["Uber HQ Mission Bay","US",37.77004,-122.38879,"CA"],["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],tT={"16th street mission":"16th st mission","16th st/mission":"16th st mission","oaks card club":"oaks card club emeryville",nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function eT(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();qx=[...Fu.map(i=>i.place),...e,...$E].map(i=>({p:i,n:Lu(i[0]),detail:Lu(i[6]||"")}))}const gl=o=>!o[1]||o[7]==="gps",Ou=o=>[o[0],o[1]].filter(Boolean).join(", "),z_=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:15}),vl=o=>z_.format(o[2])+", "+z_.format(o[3]),nT=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/;function ap(o,e){const i=e.trim().replaceAll("−","-").match(nT);if(!i)throw Error("Enter latitude, longitude in decimal degrees, e.g. 37.76506, -122.41969.");const s=Number(i[1]),l=Number(i[2]);if(Math.abs(s)>90)throw Error("Latitude must be between −90 and 90. Enter latitude first.");if(Math.abs(l)>180)throw Error("Longitude must be between −180 and 180.");const f=o.trim()||"GPS pin";if(f.length>100||/[|@→\r\n]|->/.test(f)||f.endsWith("\\"))throw Error("Use a name of up to 100 characters without itinerary separators.");const d=f.match(/^(.+),\s*([a-z]{2})$/i);return d?[d[1].trim(),d[2].toUpperCase(),s,l,"","","","gps"]:[f,"",s,l]}function Yx(o){const e=o.lastIndexOf("@");if(e>=0)return ap(o.slice(0,e),o.slice(e+1));if(/^[+−\d.-][\d.]*\s*,/.test(o.trim()))return ap("",o)}function Wx(o,e=!1){try{const h=Yx(o);if(h)return[h]}catch{return[]}const[i,...s]=Lu(o).split(",").map(h=>h.trim());if(!i)return[];const l=i.toUpperCase(),f=[];for(const{p:h,n:g,detail:m}of qx){const v=g===i||g===tT[i],p=h[5],y=p===l,S=p?.startsWith(l);if(!y&&!v&&(e||!g.startsWith(i)&&!S&&!(i.length>2&&(m.includes(i)||g.includes(i))))||!s.every(R=>!R||h[1].toLowerCase()===R||h[4]?.toLowerCase()===R||Lu(Jp(h[1]))===R||{uk:"GB",usa:"US",uae:"AE"}[R]===h[1]))continue;let b=6;y?b=-1:v?b=p?2:g===i?0:1:S?b=3:g.startsWith(i)&&(b=p?5:4),f.push([b,h])}f.sort((h,g)=>h[0]-g[0]);const d=[];for(const[,h]of f)if(d.some(g=>h[5]?h[5]===g[5]:!g[5]&&g[0]===h[0]&&g[1]===h[1]&&$p(g,h)<12)||d.push(h),d.length===9)break;return d}const rp=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,P_=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For stations, venues and other custom stops, use Name, CC @ latitude, longitude with decimal GPS coordinates I provide. The two-letter country code is optional. For example, | 16th St. Mission, US @ 37.765062, -122.419694 | Train. Ask me for missing coordinates if needed. Never guess coordinates.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${Bu.map(o=>o+"x").join(", ")}.

Example output:
${rp}

My travel notes:
[Paste your notes here]`,eu=o=>o.map(({place:e,date:i,mode:s,speed:l},f)=>[i,e[5]||(gl(e)?Ou(e)+" @ "+vl(e):[e[0],e[4],e[1]].filter(Boolean).join(", ")),f?s:"Start",...f&&l&&l!==1?[l+"x"]:[]].join(" | ")).join(`
`);function iT(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/&(?:#x0*(?:20|a0)|#0*(?:32|160)|nbsp);/gi," ").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(s=>s.trim()).filter(Boolean);if(e.length<2||e.length>_l)throw Error("Enter 2–"+_l+" stops, one per line or separated by arrows.");const i=new Map;return e.map((s,l)=>{const f=s.split("|").map(R=>R.trim()),[d,h,g]=f.length===1?["",s,"Flight"]:f,m=R=>{throw Error("Stop "+(l+1)+" — "+R)};[1,3,4].includes(f.length)||m("Use date | place | mode with an optional speed.");const v=(f[3]||"1").replace(/\s*[x×]$/i,""),p=Bu.find(R=>R===Number(v));(!p||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(v))&&m("Choose a supported speed from 0.25x to 5x."),!l&&p!==1&&m("Set speed on the destination, after the start."),d&&(!/^\d{4}-\d{2}-\d{2}$/.test(d)||isNaN(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)&&m("Use YYYY-MM-DD or leave the date blank.");const y=Uu.find(R=>R.toLowerCase()===g?.toLowerCase());!y&&!(l===0&&g?.toLowerCase()==="start")&&m("Use "+Uu.join(", ")+".");let S;try{S=Yx(h)}catch(R){m(R.message)}S&&h.includes("@")&&i.set(Ou(S).toLowerCase(),S);const b=S??Wx(h,!0)[0]??i.get(h.toLowerCase());return b?{place:b,date:d,mode:y||"Flight",speed:p??1}:m(`Cannot find “${h}”. Try a city, airport code or “${h} @ latitude, longitude”.`)})}const aT=25;function rT(o){const e=JSON.stringify(o.flatMap((h,g)=>{if(!g||h.mode!=="Drive")return[];const m=o[g-1].place,v=h.place;return $p(m,v)<aT?[]:[[g,[m[2],m[3]],[v[2],v[3]]]]})),i=Zt.useRef(null),[s,l]=Zt.useState();Zt.useEffect(()=>()=>{i.current?.terminate(),i.current=null},[]),Zt.useEffect(()=>{if(e==="[]")return;const h=()=>{i.current?.terminate(),i.current=null,l({key:e,lines:{},failed:!0})},g=setTimeout(h,2e4);try{const m=i.current??=new Worker(new URL(""+new URL("drive.worker-CDawh-An.js",import.meta.url).href,import.meta.url),{type:"module"});m.onmessage=({data:v})=>{v.key===e&&(clearTimeout(g),l(v))},m.onerror=()=>{clearTimeout(g),h()},m.postMessage({key:e,legs:JSON.parse(e),url:new URL("highways.bin",document.baseURI).href})}catch{clearTimeout(g),h()}return()=>{clearTimeout(g)}},[e]);const f=e===s?.key?s:void 0;return{routed:Zt.useMemo(()=>f?o.map((h,g)=>{const m=f.lines[g];return m?{...h,road:m}:h}):o,[f,o]),planning:e!=="[]"&&!f,unavailable:f?.failed}}const em="180",sT=0,I_=1,oT=2,Zx=1,lT=2,xa=3,ur=0,Wn=1,Wi=2,lr=0,ao=1,B_=2,F_=3,H_=4,cT=5,qr=100,uT=101,fT=102,dT=103,hT=104,pT=200,mT=201,gT=202,vT=203,sp=204,op=205,_T=206,xT=207,yT=208,ST=209,MT=210,ET=211,TT=212,bT=213,AT=214,lp=0,cp=1,up=2,so=3,fp=4,dp=5,hp=6,pp=7,Kx=0,RT=1,CT=2,cr=0,wT=1,DT=2,UT=3,NT=4,LT=5,OT=6,zT=7,Qx=300,oo=301,lo=302,mp=303,gp=304,Hu=306,xl=1e3,Wr=1001,vp=1002,si=1003,PT=1004,nu=1005,Ni=1006,Th=1007,Zr=1008,Ma=1009,Jx=1010,$x=1011,yl=1012,nm=1013,Jr=1014,ya=1015,Rl=1016,im=1017,am=1018,Sl=1020,ty=35902,ey=35899,ny=1021,iy=1022,Li=1023,Ml=1026,El=1027,rm=1028,sm=1029,ay=1030,om=1031,lm=1033,Tu=33776,bu=33777,Au=33778,Ru=33779,_p=35840,xp=35841,yp=35842,Sp=35843,Mp=36196,Ep=37492,Tp=37496,bp=37808,Ap=37809,Rp=37810,Cp=37811,wp=37812,Dp=37813,Up=37814,Np=37815,Lp=37816,Op=37817,zp=37818,Pp=37819,Ip=37820,Bp=37821,Fp=36492,Hp=36494,Gp=36495,Vp=36283,kp=36284,Xp=36285,jp=36286,IT=3200,BT=3201,FT=0,HT=1,sr="",xi="srgb",co="srgb-linear",zu="linear",qe="srgb",Gs=7680,G_=519,GT=512,VT=513,kT=514,ry=515,XT=516,jT=517,qT=518,YT=519,V_=35044,k_="300 es",Zi=2e3,Pu=2001;class fo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=Math.PI/180,qp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function we(o,e,i){return Math.max(e,Math.min(i,o))}function WT(o,e){return(o%e+e)%e}function Ah(o,e,i){return(1-i)*o+i*e}function ol(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,i=0){He.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(we(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let g=s[l+0],m=s[l+1],v=s[l+2],p=s[l+3];const y=f[d+0],S=f[d+1],b=f[d+2],R=f[d+3];if(h===0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=y,e[i+1]=S,e[i+2]=b,e[i+3]=R;return}if(p!==R||g!==y||m!==S||v!==b){let M=1-h;const x=g*y+m*S+v*b+p*R,N=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const z=Math.sqrt(w),I=Math.atan2(z,x*N);M=Math.sin(M*I)/z,h=Math.sin(h*I)/z}const A=h*N;if(g=g*M+y*A,m=m*M+S*A,v=v*M+b*A,p=p*M+R*A,M===1-h){const z=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=z,m*=z,v*=z,p*=z}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],g=s[l+1],m=s[l+2],v=s[l+3],p=f[d],y=f[d+1],S=f[d+2],b=f[d+3];return e[i]=h*b+v*p+g*S-m*y,e[i+1]=g*b+v*y+m*p-h*S,e[i+2]=m*b+v*S+h*y-g*p,e[i+3]=v*b-h*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),v=h(l/2),p=h(f/2),y=g(s/2),S=g(l/2),b=g(f/2);switch(d){case"XYZ":this._x=y*v*p+m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p-y*S*b;break;case"YXZ":this._x=y*v*p+m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p+y*S*b;break;case"ZXY":this._x=y*v*p-m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p-y*S*b;break;case"ZYX":this._x=y*v*p-m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p+y*S*b;break;case"YZX":this._x=y*v*p+m*S*b,this._y=m*S*p+y*v*b,this._z=m*v*b-y*S*p,this._w=m*v*p-y*S*b;break;case"XZY":this._x=y*v*p-m*S*b,this._y=m*S*p-y*v*b,this._z=m*v*b+y*S*p,this._w=m*v*p+y*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],v=i[6],p=i[10],y=s+h+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(f-m)*S,this._z=(d-l)*S}else if(s>h&&s>p){const S=2*Math.sqrt(1+s-h-p);this._w=(v-g)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(f+m)/S}else if(h>p){const S=2*Math.sqrt(1+h-s-p);this._w=(f-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+p-s-h);this._w=(d-l)/S,this._x=(f+m)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,v=i._w;return this._x=s*v+d*h+l*m-f*g,this._y=l*v+d*g+f*h-s*m,this._z=f*v+d*m+s*g-l*h,this._w=d*v-s*h-l*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,h),p=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=l*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,s=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(X_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(X_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*l-h*s),v=2*(h*i-f*l),p=2*(f*s-d*i);return this.x=i+g*m+d*p-h*v,this.y=s+g*v+h*m-f*p,this.z=l+g*p+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-s*g,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(we(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rh=new lt,X_=new wl;class ve{constructor(e,i,s,l,f,d,h,g,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m)}set(e,i,s,l,f,d,h,g,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],v=s[4],p=s[7],y=s[2],S=s[5],b=s[8],R=l[0],M=l[3],x=l[6],N=l[1],w=l[4],A=l[7],z=l[2],I=l[5],B=l[8];return f[0]=d*R+h*N+g*z,f[3]=d*M+h*w+g*I,f[6]=d*x+h*A+g*B,f[1]=m*R+v*N+p*z,f[4]=m*M+v*w+p*I,f[7]=m*x+v*A+p*B,f[2]=y*R+S*N+b*z,f[5]=y*M+S*w+b*I,f[8]=y*x+S*A+b*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8];return i*d*v-i*h*m-s*f*v+s*h*g+l*f*m-l*d*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=v*d-h*m,y=h*g-v*f,S=m*f-d*g,b=i*p+s*y+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=p*R,e[1]=(l*m-v*s)*R,e[2]=(h*s-l*d)*R,e[3]=y*R,e[4]=(v*i-l*g)*R,e[5]=(l*f-h*i)*R,e[6]=S*R,e[7]=(s*g-m*i)*R,e[8]=(d*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-l*m,l*g,-l*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Ch.makeScale(e,i)),this}rotate(e){return this.premultiply(Ch.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ch.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ch=new ve;function sy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Tl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ZT(){const o=Tl("canvas");return o.style.display="block",o}const j_={};function bl(o){o in j_||(j_[o]=!0,console.warn(o))}function KT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const q_=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y_=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function QT(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=ro(l.r),l.g=ro(l.g),l.b=ro(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===sr?zu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return bl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return bl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[co]:{primaries:e,whitePoint:s,transfer:zu,toXYZ:q_,fromXYZ:Y_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:q_,fromXYZ:Y_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Oe=QT();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vs;class JT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Vs===void 0&&(Vs=Tl("canvas")),Vs.width=e.width,Vs.height=e.height;const l=Vs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Vs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Tl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $T=0;class cm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(wh(l[d].image)):f.push(wh(l[d]))}else f=wh(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function wh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?JT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tb=0;const Dh=new lt;class zn extends fo{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Wr,l=Wr,f=Ni,d=Zr,h=Li,g=Ma,m=zn.DEFAULT_ANISOTROPY,v=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Cl(),this.name="",this.source=new cm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xl:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case vp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xl:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case vp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Qx;zn.DEFAULT_ANISOTROPY=1;class Ye{constructor(e=0,i=0,s=0,l=1){Ye.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const g=e.elements,m=g[0],v=g[4],p=g[8],y=g[1],S=g[5],b=g[9],R=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(p-R)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(p+R)<.1&&Math.abs(b+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const w=(m+1)/2,A=(S+1)/2,z=(x+1)/2,I=(v+y)/4,B=(p+R)/4,q=(b+M)/4;return w>A&&w>z?w<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(w),l=I/s,f=B/s):A>z?A<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(A),s=I/l,f=q/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=B/f,l=q/f),this.set(s,l,f,i),this}let N=Math.sqrt((M-b)*(M-b)+(p-R)*(p-R)+(y-v)*(y-v));return Math.abs(N)<.001&&(N=1),this.x=(M-b)/N,this.y=(p-R)/N,this.z=(y-v)/N,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this.w=we(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this.w=we(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eb extends fo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Ye(0,0,e,i),this.scissorTest=!1,this.viewport=new Ye(0,0,e,i);const l={width:e,height:i,depth:s.depth},f=new zn(l);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new cm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $r extends eb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class oy extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nb extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),iu.copy(s.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ll),au.subVectors(this.max,ll),ks.subVectors(e.a,ll),Xs.subVectors(e.b,ll),js.subVectors(e.c,ll),Ja.subVectors(Xs,ks),$a.subVectors(js,Xs),Ir.subVectors(ks,js);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Ir.z,Ir.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Ir.z,0,-Ir.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Ir.y,Ir.x,0];return!Uh(i,ks,Xs,js,au)||(i=[1,0,0,0,1,0,0,0,1],!Uh(i,ks,Xs,js,au))?!1:(ru.crossVectors(Ja,$a),i=[ru.x,ru.y,ru.z],Uh(i,ks,Xs,js,au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Ai=new lt,iu=new Dl,ks=new lt,Xs=new lt,js=new lt,Ja=new lt,$a=new lt,Ir=new lt,ll=new lt,au=new lt,ru=new lt,Br=new lt;function Uh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Br.fromArray(o,f);const h=l.x*Math.abs(Br.x)+l.y*Math.abs(Br.y)+l.z*Math.abs(Br.z),g=e.dot(Br),m=i.dot(Br),v=s.dot(Br);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>h)return!1}return!0}const ib=new Dl,cl=new lt,Nh=new lt;class um{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ib.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);const i=cl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(cl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(Nh)),this.expandByPoint(cl.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ma=new lt,Lh=new lt,su=new lt,tr=new lt,Oh=new lt,ou=new lt,zh=new lt;class ab{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Lh.copy(e).add(i).multiplyScalar(.5),su.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(Lh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(su),h=tr.dot(this.direction),g=-tr.dot(su),m=tr.lengthSq(),v=Math.abs(1-d*d);let p,y,S,b;if(v>0)if(p=d*g-h,y=d*h-g,b=f*v,p>=0)if(y>=-b)if(y<=b){const R=1/v;p*=R,y*=R,S=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y<=-b?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m):y<=b?(p=0,y=Math.min(Math.max(-f,-g),f),S=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Lh).addScaledVector(su,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),l=ma.dot(ma)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(h=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||h>l)||((h>s||s!==s)&&(s=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,s,l,f){Oh.subVectors(i,e),ou.subVectors(s,e),zh.crossVectors(Oh,ou);let d=this.direction.dot(zh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const g=h*this.direction.dot(ou.crossVectors(tr,ou));if(g<0)return null;const m=h*this.direction.dot(Oh.cross(tr));if(m<0||g+m>d)return null;const v=-h*tr.dot(zh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M)}set(e,i,s,l,f,d,h,g,m,v,p,y,S,b,R,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=m,x[6]=v,x[10]=p,x[14]=y,x[3]=S,x[7]=b,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qs.setFromMatrixColumn(e,0).length(),f=1/qs.setFromMatrixColumn(e,1).length(),d=1/qs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(l),m=Math.sin(l),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=d*v,S=d*p,b=h*v,R=h*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=S+b*m,i[5]=y-R*m,i[9]=-h*g,i[2]=R-y*m,i[6]=b+S*m,i[10]=d*g}else if(e.order==="YXZ"){const y=g*v,S=g*p,b=m*v,R=m*p;i[0]=y+R*h,i[4]=b*h-S,i[8]=d*m,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=S*h-b,i[6]=R+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*v,S=g*p,b=m*v,R=m*p;i[0]=y-R*h,i[4]=-d*p,i[8]=b+S*h,i[1]=S+b*h,i[5]=d*v,i[9]=R-y*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*v,S=d*p,b=h*v,R=h*p;i[0]=g*v,i[4]=b*m-S,i[8]=y*m+R,i[1]=g*p,i[5]=R*m+y,i[9]=S*m-b,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,S=d*m,b=h*g,R=h*m;i[0]=g*v,i[4]=R-y*p,i[8]=b*p+S,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=S*p+b,i[10]=y-R*p}else if(e.order==="XZY"){const y=d*g,S=d*m,b=h*g,R=h*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=y*p+R,i[5]=d*v,i[9]=S*p-b,i[2]=b*p-S,i[6]=h*v,i[10]=R*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rb,e,sb)}lookAt(e,i,s){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),er.crossVectors(s,ai),er.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),er.crossVectors(s,ai)),er.normalize(),lu.crossVectors(ai,er),l[0]=er.x,l[4]=lu.x,l[8]=ai.x,l[1]=er.y,l[5]=lu.y,l[9]=ai.y,l[2]=er.z,l[6]=lu.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],v=s[1],p=s[5],y=s[9],S=s[13],b=s[2],R=s[6],M=s[10],x=s[14],N=s[3],w=s[7],A=s[11],z=s[15],I=l[0],B=l[4],q=l[8],U=l[12],C=l[1],G=l[5],it=l[9],ut=l[13],ot=l[2],at=l[6],V=l[10],ct=l[14],W=l[3],_t=l[7],St=l[11],ft=l[15];return f[0]=d*I+h*C+g*ot+m*W,f[4]=d*B+h*G+g*at+m*_t,f[8]=d*q+h*it+g*V+m*St,f[12]=d*U+h*ut+g*ct+m*ft,f[1]=v*I+p*C+y*ot+S*W,f[5]=v*B+p*G+y*at+S*_t,f[9]=v*q+p*it+y*V+S*St,f[13]=v*U+p*ut+y*ct+S*ft,f[2]=b*I+R*C+M*ot+x*W,f[6]=b*B+R*G+M*at+x*_t,f[10]=b*q+R*it+M*V+x*St,f[14]=b*U+R*ut+M*ct+x*ft,f[3]=N*I+w*C+A*ot+z*W,f[7]=N*B+w*G+A*at+z*_t,f[11]=N*q+w*it+A*V+z*St,f[15]=N*U+w*ut+A*ct+z*ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],v=e[2],p=e[6],y=e[10],S=e[14],b=e[3],R=e[7],M=e[11],x=e[15];return b*(+f*g*p-l*m*p-f*h*y+s*m*y+l*h*S-s*g*S)+R*(+i*g*S-i*m*y+f*d*y-l*d*S+l*m*v-f*g*v)+M*(+i*m*p-i*h*S-f*d*p+s*d*S+f*h*v-s*m*v)+x*(-l*h*v-i*g*p+i*h*y+l*d*p-s*d*y+s*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=e[9],y=e[10],S=e[11],b=e[12],R=e[13],M=e[14],x=e[15],N=p*M*m-R*y*m+R*g*S-h*M*S-p*g*x+h*y*x,w=b*y*m-v*M*m-b*g*S+d*M*S+v*g*x-d*y*x,A=v*R*m-b*p*m+b*h*S-d*R*S-v*h*x+d*p*x,z=b*p*g-v*R*g-b*h*y+d*R*y+v*h*M-d*p*M,I=i*N+s*w+l*A+f*z;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return e[0]=N*B,e[1]=(R*y*f-p*M*f-R*l*S+s*M*S+p*l*x-s*y*x)*B,e[2]=(h*M*f-R*g*f+R*l*m-s*M*m-h*l*x+s*g*x)*B,e[3]=(p*g*f-h*y*f-p*l*m+s*y*m+h*l*S-s*g*S)*B,e[4]=w*B,e[5]=(v*M*f-b*y*f+b*l*S-i*M*S-v*l*x+i*y*x)*B,e[6]=(b*g*f-d*M*f-b*l*m+i*M*m+d*l*x-i*g*x)*B,e[7]=(d*y*f-v*g*f+v*l*m-i*y*m-d*l*S+i*g*S)*B,e[8]=A*B,e[9]=(b*p*f-v*R*f-b*s*S+i*R*S+v*s*x-i*p*x)*B,e[10]=(d*R*f-b*h*f+b*s*m-i*R*m-d*s*x+i*h*x)*B,e[11]=(v*h*f-d*p*f-v*s*m+i*p*m+d*s*S-i*h*S)*B,e[12]=z*B,e[13]=(v*R*l-b*p*l+b*s*y-i*R*y-v*s*M+i*p*M)*B,e[14]=(b*h*l-d*R*l-b*s*g+i*R*g+d*s*M-i*h*M)*B,e[15]=(d*p*l-v*h*l+v*s*g-i*p*g-d*s*y+i*h*y)*B,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-l*g,m*g+l*h,0,m*h+l*g,v*h+s,v*g-l*d,0,m*g-l*h,v*g+l*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,v=d+d,p=h+h,y=f*m,S=f*v,b=f*p,R=d*v,M=d*p,x=h*p,N=g*m,w=g*v,A=g*p,z=s.x,I=s.y,B=s.z;return l[0]=(1-(R+x))*z,l[1]=(S+A)*z,l[2]=(b-w)*z,l[3]=0,l[4]=(S-A)*I,l[5]=(1-(y+x))*I,l[6]=(M+N)*I,l[7]=0,l[8]=(b+w)*B,l[9]=(M-N)*B,l[10]=(1-(y+R))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=qs.set(l[0],l[1],l[2]).length();const d=qs.set(l[4],l[5],l[6]).length(),h=qs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ri.copy(this);const m=1/f,v=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=v,Ri.elements[5]*=v,Ri.elements[6]*=v,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,i.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2*f/(i-e),p=2*f/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let b,R;if(g)b=f/(d-f),R=d*f/(d-f);else if(h===Zi)b=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Pu)b=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2/(i-e),p=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let b,R;if(g)b=1/(d-f),R=d/(d-f);else if(h===Zi)b=-2/(d-f),R=-(d+f)/(d-f);else if(h===Pu)b=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qs=new lt,Ri=new vn,rb=new lt(0,0,0),sb=new lt(1,1,1),er=new lt,lu=new lt,ai=new lt,W_=new vn,Z_=new wl;class Ea{constructor(e=0,i=0,s=0,l=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],m=l[5],v=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return W_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Z_.setFromEuler(this),this.setFromQuaternion(Z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class ly{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ob=0;const K_=new lt,Ys=new wl,ga=new vn,cu=new lt,ul=new lt,lb=new lt,cb=new wl,Q_=new lt(1,0,0),J_=new lt(0,1,0),$_=new lt(0,0,1),tx={type:"added"},ub={type:"removed"},Ws={type:"childadded",child:null},Ph={type:"childremoved",child:null};class oi extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new lt,i=new Ea,s=new wl,l=new lt(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new ve}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ly,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,i){return Ys.setFromAxisAngle(e,i),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Q_,e)}rotateY(e){return this.rotateOnAxis(J_,e)}rotateZ(e){return this.rotateOnAxis($_,e)}translateOnAxis(e,i){return K_.copy(e).applyQuaternion(this.quaternion),this.position.add(K_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Q_,e)}translateY(e){return this.translateOnAxis(J_,e)}translateZ(e){return this.translateOnAxis($_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cu.copy(e):cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(ul,cu,this.up):ga.lookAt(cu,ul,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),Ys.setFromRotationMatrix(ga),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tx),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ub),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tx),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,e,lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),v=d(e.images),p=d(e.shapes),y=d(e.skeletons),S=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const g=[];for(const m in h){const v=h[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}oi.DEFAULT_UP=new lt(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new lt,va=new lt,Ih=new lt,_a=new lt,Zs=new lt,Ks=new lt,ex=new lt,Bh=new lt,Fh=new lt,Hh=new lt,Gh=new Ye,Vh=new Ye,kh=new Ye;class Ui{constructor(e=new lt,i=new lt,s=new lt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ci.subVectors(e,i),l.cross(Ci);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ci.subVectors(l,i),va.subVectors(s,i),Ih.subVectors(e,i);const d=Ci.dot(Ci),h=Ci.dot(va),g=Ci.dot(Ih),m=va.dot(va),v=va.dot(Ih),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,S=(m*g-h*v)*y,b=(d*v-h*g)*y;return f.set(1-S-b,b,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,i,s,l,f,d,h,g){return this.getBarycoord(e,i,s,l,_a)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,_a.x),g.addScaledVector(d,_a.y),g.addScaledVector(h,_a.z),g)}static getInterpolatedAttribute(e,i,s,l,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,s),kh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,s,l){return Ci.subVectors(s,i),va.subVectors(e,i),Ci.cross(va).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ci.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;Zs.subVectors(l,s),Ks.subVectors(f,s),Bh.subVectors(e,s);const g=Zs.dot(Bh),m=Ks.dot(Bh);if(g<=0&&m<=0)return i.copy(s);Fh.subVectors(e,l);const v=Zs.dot(Fh),p=Ks.dot(Fh);if(v>=0&&p<=v)return i.copy(l);const y=g*p-v*m;if(y<=0&&g>=0&&v<=0)return d=g/(g-v),i.copy(s).addScaledVector(Zs,d);Hh.subVectors(e,f);const S=Zs.dot(Hh),b=Ks.dot(Hh);if(b>=0&&S<=b)return i.copy(f);const R=S*m-g*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(Ks,h);const M=v*b-S*p;if(M<=0&&p-v>=0&&S-b>=0)return ex.subVectors(f,l),h=(p-v)/(p-v+(S-b)),i.copy(l).addScaledVector(ex,h);const x=1/(M+R+y);return d=R*x,h=y*x,i.copy(s).addScaledVector(Zs,d).addScaledVector(Ks,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},uu={h:0,s:0,l:0};function Xh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class We{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=WT(e,1),i=we(i,0,1),s=we(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Xh(d,f,e+1/3),this.g=Xh(d,f,e),this.b=Xh(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=cy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Oe.workingToColorSpace(On.copy(this),e),Math.round(we(On.r*255,0,255))*65536+Math.round(we(On.g*255,0,255))*256+Math.round(we(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),i);const s=On.r,l=On.g,f=On.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let g,m;const v=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:g=(l-f)/p+(l<f?6:0);break;case l:g=(f-s)/p+2;break;case f:g=(s-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Oe.workingToColorSpace(On.copy(this),e);const i=On.r,s=On.g,l=On.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(uu);const s=Ah(nr.h,uu.h,i),l=Ah(nr.s,uu.s,i),f=Ah(nr.l,uu.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new We;We.NAMES=cy;let fb=0;class Gu extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=ao,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=op,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==sp&&(s.blendSrc=this.blendSrc),this.blendDst!==op&&(s.blendDst=this.blendDst),this.blendEquation!==qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==G_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class uy extends Gu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=Kx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new lt,fu=new He;let db=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:db++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=V_,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=ol(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ol(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ol(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ol(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ol(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==V_&&(e.usage=this.usage),e}}class fy extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class dy extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Qr extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let hb=0;const _i=new vn,jh=new oi,Qs=new lt,ri=new Dl,fl=new Dl,En=new lt;class ts extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sy(e)?dy:fy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ve().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,s){return _i.makeTranslation(e,i,s),this.applyMatrix4(_i),this}scale(e,i,s){return _i.makeScale(e,i,s),this.applyMatrix4(_i),this}lookAt(e){return jh.lookAt(e),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Qr(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new um);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];fl.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,fl.min),ri.expandByPoint(En),En.addVectors(ri.max,fl.max),ri.expandByPoint(En)):(ri.expandByPoint(fl.min),ri.expandByPoint(fl.max))}ri.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)En.fromBufferAttribute(h,m),g&&(Qs.fromBufferAttribute(e,m),En.add(Qs)),l=Math.max(l,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let q=0;q<s.count;q++)h[q]=new lt,g[q]=new lt;const m=new lt,v=new lt,p=new lt,y=new He,S=new He,b=new He,R=new lt,M=new lt;function x(q,U,C){m.fromBufferAttribute(s,q),v.fromBufferAttribute(s,U),p.fromBufferAttribute(s,C),y.fromBufferAttribute(f,q),S.fromBufferAttribute(f,U),b.fromBufferAttribute(f,C),v.sub(m),p.sub(m),S.sub(y),b.sub(y);const G=1/(S.x*b.y-b.x*S.y);isFinite(G)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(p,-S.y).multiplyScalar(G),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-b.x).multiplyScalar(G),h[q].add(R),h[U].add(R),h[C].add(R),g[q].add(M),g[U].add(M),g[C].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let q=0,U=N.length;q<U;++q){const C=N[q],G=C.start,it=C.count;for(let ut=G,ot=G+it;ut<ot;ut+=3)x(e.getX(ut+0),e.getX(ut+1),e.getX(ut+2))}const w=new lt,A=new lt,z=new lt,I=new lt;function B(q){z.fromBufferAttribute(l,q),I.copy(z);const U=h[q];w.copy(U),w.sub(z.multiplyScalar(z.dot(U))).normalize(),A.crossVectors(I,U);const G=A.dot(g[q])<0?-1:1;d.setXYZW(q,w.x,w.y,w.z,G)}for(let q=0,U=N.length;q<U;++q){const C=N[q],G=C.start,it=C.count;for(let ut=G,ot=G+it;ut<ot;ut+=3)B(e.getX(ut+0)),B(e.getX(ut+1)),B(e.getX(ut+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new lt,f=new lt,d=new lt,h=new lt,g=new lt,m=new lt,v=new lt,p=new lt;if(e)for(let y=0,S=e.count;y<S;y+=3){const b=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(v),g.add(v),m.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,v=h.itemSize,p=h.normalized,y=new m.constructor(g.length*v);let S=0,b=0;for(let R=0,M=g.length;R<M;R++){h.isInterleavedBufferAttribute?S=g[R]*h.data.stride+h.offset:S=g[R]*v;for(let x=0;x<v;x++)y[b++]=m[S++]}return new Ki(y,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ts,s=this.index.array,l=this.attributes;for(const h in l){const g=l[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const y=m[v],S=e(y,s);g.push(S)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];v.push(S.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let y=0,S=p.length;y<S;y++)v.push(p[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nx=new vn,Fr=new ab,du=new um,ix=new lt,hu=new lt,pu=new lt,mu=new lt,qh=new lt,gu=new lt,ax=new lt,vu=new lt;class Oi extends oi{constructor(e=new ts,i=new uy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){gu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=h[g],p=f[g];v!==0&&(qh.fromBufferAttribute(p,e),d?gu.addScaledVector(qh,v):gu.addScaledVector(qh.sub(i),v))}i.add(gu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),du.copy(s.boundingSphere),du.applyMatrix4(f),Fr.copy(e.ray).recast(e.near),!(du.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(du,ix)===null||Fr.origin.distanceToSquared(ix)>(e.far-e.near)**2))&&(nx.copy(f).invert(),Fr.copy(e.ray).applyMatrix4(nx),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Fr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,y=f.groups,S=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const M=y[b],x=d[M.materialIndex],N=Math.max(M.start,S.start),w=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let A=N,z=w;A<z;A+=3){const I=h.getX(A),B=h.getX(A+1),q=h.getX(A+2);l=_u(this,x,e,s,m,v,p,I,B,q),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),R=Math.min(h.count,S.start+S.count);for(let M=b,x=R;M<x;M+=3){const N=h.getX(M),w=h.getX(M+1),A=h.getX(M+2);l=_u(this,d,e,s,m,v,p,N,w,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const M=y[b],x=d[M.materialIndex],N=Math.max(M.start,S.start),w=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let A=N,z=w;A<z;A+=3){const I=A,B=A+1,q=A+2;l=_u(this,x,e,s,m,v,p,I,B,q),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),R=Math.min(g.count,S.start+S.count);for(let M=b,x=R;M<x;M+=3){const N=M,w=M+1,A=M+2;l=_u(this,d,e,s,m,v,p,N,w,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function pb(o,e,i,s,l,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,l,!0,h):g=s.intersectTriangle(l,f,d,e.side===ur,h),g===null)return null;vu.copy(h),vu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(vu);return m<i.near||m>i.far?null:{distance:m,point:vu.clone(),object:o}}function _u(o,e,i,s,l,f,d,h,g,m){o.getVertexPosition(h,hu),o.getVertexPosition(g,pu),o.getVertexPosition(m,mu);const v=pb(o,e,i,s,hu,pu,mu,ax);if(v){const p=new lt;Ui.getBarycoord(ax,hu,pu,mu,p),l&&(v.uv=Ui.getInterpolatedAttribute(l,h,g,m,p,new He)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(v.normal=Ui.getInterpolatedAttribute(d,h,g,m,p,new lt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new lt,materialIndex:0};Ui.getNormal(hu,pu,mu,y.normal),v.face=y,v.barycoord=p}return v}class Ul extends ts{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],v=[],p=[];let y=0,S=0;b("z","y","x",-1,-1,s,i,e,d,f,0),b("z","y","x",1,-1,s,i,-e,d,f,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(g),this.setAttribute("position",new Qr(m,3)),this.setAttribute("normal",new Qr(v,3)),this.setAttribute("uv",new Qr(p,2));function b(R,M,x,N,w,A,z,I,B,q,U){const C=A/B,G=z/q,it=A/2,ut=z/2,ot=I/2,at=B+1,V=q+1;let ct=0,W=0;const _t=new lt;for(let St=0;St<V;St++){const ft=St*G-ut;for(let Ut=0;Ut<at;Ut++){const Et=Ut*C-it;_t[R]=Et*N,_t[M]=ft*w,_t[x]=ot,m.push(_t.x,_t.y,_t.z),_t[R]=0,_t[M]=0,_t[x]=I>0?1:-1,v.push(_t.x,_t.y,_t.z),p.push(Ut/B),p.push(1-St/q),ct+=1}}for(let St=0;St<q;St++)for(let ft=0;ft<B;ft++){const Ut=y+ft+at*St,Et=y+ft+at*(St+1),L=y+(ft+1)+at*(St+1),Y=y+(ft+1)+at*St;g.push(Ut,Et,Y),g.push(Et,L,Y),W+=6}h.addGroup(S,W,U),S+=W,y+=ct}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=uo(o[i]);for(const l in s)e[l]=s[l]}return e}function mb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function hy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const gb={clone:uo,merge:Gn};var vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Gu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Vu extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new lt,rx=new He,sx=new He;class Di extends Vu{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=qp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qp*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,rx,sx),i.subVectors(sx,rx)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(bh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*s/m,l*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Js=-90,$s=1;class xb extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Js,$s,e,i);l.layers=this.layers,this.add(l);const f=new Di(Js,$s,e,i);f.layers=this.layers,this.add(f);const d=new Di(Js,$s,e,i);d.layers=this.layers,this.add(d);const h=new Di(Js,$s,e,i);h.layers=this.layers,this.add(h);const g=new Di(Js,$s,e,i);g.layers=this.layers,this.add(g);const m=new Di(Js,$s,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Pu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,v]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,g),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,y,S),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class py extends zn{constructor(e=[],i=oo,s,l,f,d,h,g,m,v){super(e,i,s,l,f,d,h,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yb extends $r{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new py(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ul(5,5,5),f=new Qi({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=i;const d=new Oi(l,f),h=i.minFilter;return i.minFilter===Zr&&(i.minFilter=Ni),new xb(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}class xu extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sb={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),x=this._getHandJoint(m,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=v.position.distanceTo(p.position),S=.02,b=.005;m.inputState.pinching&&y>S+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Sb)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new xu;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class my extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Mb extends zn{constructor(e=null,i=1,s=1,l,f,d,h,g,m=si,v=si,p,y){super(null,d,h,g,m,v,l,f,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new lt,Eb=new lt,Tb=new ve;class kr{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Wh.subVectors(s,i).cross(Eb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Wh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Tb.getNormalMatrix(e),l=this.coplanarPoint(Wh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new um,bb=new He(.5,.5),yu=new lt;class gy{constructor(e=new kr,i=new kr,s=new kr,l=new kr,f=new kr,d=new kr){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],v=f[4],p=f[5],y=f[6],S=f[7],b=f[8],R=f[9],M=f[10],x=f[11],N=f[12],w=f[13],A=f[14],z=f[15];if(l[0].setComponents(m-d,S-v,x-b,z-N).normalize(),l[1].setComponents(m+d,S+v,x+b,z+N).normalize(),l[2].setComponents(m+h,S+p,x+R,z+w).normalize(),l[3].setComponents(m-h,S-p,x-R,z-w).normalize(),s)l[4].setComponents(g,y,M,A).normalize(),l[5].setComponents(m-g,S-y,x-M,z-A).normalize();else if(l[4].setComponents(m-g,S-y,x-M,z-A).normalize(),i===Zi)l[5].setComponents(m+g,S+y,x+M,z+A).normalize();else if(i===Pu)l[5].setComponents(g,y,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);const i=bb.distanceTo(e.center);return Hr.radius=.7071067811865476+i,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yu.x=l.normal.x>0?e.max.x:e.min.x,yu.y=l.normal.y>0?e.max.y:e.min.y,yu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vy extends zn{constructor(e,i,s=Jr,l,f,d,h=si,g=si,m,v=Ml,p=1){if(v!==Ml&&v!==El)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,f,d,h,g,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class _y extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ho extends ts{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(l),m=h+1,v=g+1,p=e/h,y=i/g,S=[],b=[],R=[],M=[];for(let x=0;x<v;x++){const N=x*y-d;for(let w=0;w<m;w++){const A=w*p-f;b.push(A,-N,0),R.push(0,0,1),M.push(w/h),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let N=0;N<h;N++){const w=N+m*x,A=N+m*(x+1),z=N+1+m*(x+1),I=N+1+m*x;S.push(w,A,I),S.push(A,z,I)}this.setIndex(S),this.setAttribute("position",new Qr(b,3)),this.setAttribute("normal",new Qr(R,3)),this.setAttribute("uv",new Qr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ab extends Gu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rb extends Gu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Cb{constructor(e,i,s){const l=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(v){h++,f===!1&&l.onStart!==void 0&&l.onStart(v,d,h),f=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,p){return m.push(v,p),this},this.removeHandler=function(v){const p=m.indexOf(v);return p!==-1&&m.splice(p,2),this},this.getHandler=function(v){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],b=m[p+1];if(S.global&&(S.lastIndex=0),S.test(v))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const wb=new Cb;class fm{constructor(e){this.manager=e!==void 0?e:wb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,f){s.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}fm.DEFAULT_MATERIAL_NAME="__DEFAULT";const to=new WeakMap;class Db extends fm{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Zh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let p=to.get(d);p===void 0&&(p=[],to.set(d,p)),p.push({onLoad:i,onError:l})}return d}const h=Tl("img");function g(){v(),i&&i(this);const p=to.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}to.delete(this),f.manager.itemEnd(e)}function m(p){v(),l&&l(p),Zh.remove(`image:${e}`);const y=to.get(this)||[];for(let S=0;S<y.length;S++){const b=y[S];b.onError&&b.onError(p)}to.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function v(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Zh.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class xy extends fm{constructor(e){super(e)}load(e,i,s,l){const f=new zn,d=new Db(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,l),f}}class Ub extends Vu{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Nb extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function ox(o,e,i,s){const l=Lb(s);switch(i){case ny:return o*e;case rm:return o*e/l.components*l.byteLength;case sm:return o*e/l.components*l.byteLength;case ay:return o*e*2/l.components*l.byteLength;case om:return o*e*2/l.components*l.byteLength;case iy:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case lm:return o*e*4/l.components*l.byteLength;case Tu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:case Sp:return Math.max(o,16)*Math.max(e,8)/4;case _p:case yp:return Math.max(o,8)*Math.max(e,8)/2;case Mp:case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Fp:case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Vp:case kp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xp:case jp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Lb(o){switch(o){case Ma:case Jx:return{byteLength:1,components:1};case yl:case $x:case Rl:return{byteLength:2,components:1};case im:case am:return{byteLength:2,components:4};case Jr:case nm:case ya:return{byteLength:4,components:1};case ty:case ey:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:em}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=em);function yy(){let o=null,e=!1,i=null,s=null;function l(f,d){i(f,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Ob(o){const e=new WeakMap;function i(h,g){const m=h.array,v=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,v),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((S,b)=>S.start-b.start);let y=0;for(let S=1;S<p.length;S++){const b=p[y],R=p[S];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++y,p[y]=R)}p.length=y+1;for(let S=0,b=p.length;S<b;S++){const R=p[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:l,remove:f,update:d}}var zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pb=`#ifdef USE_ALPHAHASH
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
#endif`,Ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gb=`#ifdef USE_AOMAP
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
#endif`,Vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
#endif`,Xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Zb=`#ifdef USE_BUMPMAP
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
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,aA=`#define PI 3.141592653589793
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
} // validated`,rA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sA=`vec3 transformedNormal = objectNormal;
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
#endif`,oA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fA="gl_FragColor = linearToOutputTexel( gl_FragColor );",dA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hA=`#ifdef USE_ENVMAP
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
#endif`,pA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mA=`#ifdef USE_ENVMAP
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
#endif`,gA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vA=`#ifdef USE_ENVMAP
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
#endif`,_A=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MA=`#ifdef USE_GRADIENTMAP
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
}`,EA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AA=`uniform bool receiveShadow;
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
#endif`,RA=`#ifdef USE_ENVMAP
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
#endif`,CA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NA=`PhysicalMaterial material;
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
#endif`,LA=`struct PhysicalMaterial {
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
}`,OA=`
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
#endif`,zA=`#if defined( RE_IndirectDiffuse )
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
#endif`,PA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XA=`#if defined( USE_POINTS_UV )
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
#endif`,jA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KA=`#ifdef USE_MORPHTARGETS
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
#endif`,QA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$A=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i2=`#ifdef USE_NORMALMAP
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
#endif`,a2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x2=`float getShadowMask() {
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
}`,y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S2=`#ifdef USE_SKINNING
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
#endif`,M2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,T2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`#include <common>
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
}`,G2=`#if DEPTH_PACKING == 3200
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
}`,V2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`uniform float scale;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,W2=`#include <common>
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
}`,Z2=`uniform vec3 diffuse;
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
}`,K2=`#define LAMBERT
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
}`,Q2=`#define LAMBERT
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
}`,J2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,tR=`#define NORMAL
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
}`,eR=`#define NORMAL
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
}`,nR=`#define PHONG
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
}`,iR=`#define PHONG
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
}`,aR=`#define STANDARD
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
}`,rR=`#define STANDARD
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
}`,sR=`#define TOON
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
}`,oR=`#define TOON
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
}`,lR=`uniform float size;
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
}`,cR=`uniform vec3 diffuse;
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
}`,uR=`#include <common>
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
}`,fR=`uniform vec3 color;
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
}`,dR=`uniform float rotation;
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
}`,hR=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:zb,alphahash_pars_fragment:Pb,alphamap_fragment:Ib,alphamap_pars_fragment:Bb,alphatest_fragment:Fb,alphatest_pars_fragment:Hb,aomap_fragment:Gb,aomap_pars_fragment:Vb,batching_pars_vertex:kb,batching_vertex:Xb,begin_vertex:jb,beginnormal_vertex:qb,bsdfs:Yb,iridescence_fragment:Wb,bumpmap_pars_fragment:Zb,clipping_planes_fragment:Kb,clipping_planes_pars_fragment:Qb,clipping_planes_pars_vertex:Jb,clipping_planes_vertex:$b,color_fragment:tA,color_pars_fragment:eA,color_pars_vertex:nA,color_vertex:iA,common:aA,cube_uv_reflection_fragment:rA,defaultnormal_vertex:sA,displacementmap_pars_vertex:oA,displacementmap_vertex:lA,emissivemap_fragment:cA,emissivemap_pars_fragment:uA,colorspace_fragment:fA,colorspace_pars_fragment:dA,envmap_fragment:hA,envmap_common_pars_fragment:pA,envmap_pars_fragment:mA,envmap_pars_vertex:gA,envmap_physical_pars_fragment:RA,envmap_vertex:vA,fog_vertex:_A,fog_pars_vertex:xA,fog_fragment:yA,fog_pars_fragment:SA,gradientmap_pars_fragment:MA,lightmap_pars_fragment:EA,lights_lambert_fragment:TA,lights_lambert_pars_fragment:bA,lights_pars_begin:AA,lights_toon_fragment:CA,lights_toon_pars_fragment:wA,lights_phong_fragment:DA,lights_phong_pars_fragment:UA,lights_physical_fragment:NA,lights_physical_pars_fragment:LA,lights_fragment_begin:OA,lights_fragment_maps:zA,lights_fragment_end:PA,logdepthbuf_fragment:IA,logdepthbuf_pars_fragment:BA,logdepthbuf_pars_vertex:FA,logdepthbuf_vertex:HA,map_fragment:GA,map_pars_fragment:VA,map_particle_fragment:kA,map_particle_pars_fragment:XA,metalnessmap_fragment:jA,metalnessmap_pars_fragment:qA,morphinstance_vertex:YA,morphcolor_vertex:WA,morphnormal_vertex:ZA,morphtarget_pars_vertex:KA,morphtarget_vertex:QA,normal_fragment_begin:JA,normal_fragment_maps:$A,normal_pars_fragment:t2,normal_pars_vertex:e2,normal_vertex:n2,normalmap_pars_fragment:i2,clearcoat_normal_fragment_begin:a2,clearcoat_normal_fragment_maps:r2,clearcoat_pars_fragment:s2,iridescence_pars_fragment:o2,opaque_fragment:l2,packing:c2,premultiplied_alpha_fragment:u2,project_vertex:f2,dithering_fragment:d2,dithering_pars_fragment:h2,roughnessmap_fragment:p2,roughnessmap_pars_fragment:m2,shadowmap_pars_fragment:g2,shadowmap_pars_vertex:v2,shadowmap_vertex:_2,shadowmask_pars_fragment:x2,skinbase_vertex:y2,skinning_pars_vertex:S2,skinning_vertex:M2,skinnormal_vertex:E2,specularmap_fragment:T2,specularmap_pars_fragment:b2,tonemapping_fragment:A2,tonemapping_pars_fragment:R2,transmission_fragment:C2,transmission_pars_fragment:w2,uv_pars_fragment:D2,uv_pars_vertex:U2,uv_vertex:N2,worldpos_vertex:L2,background_vert:O2,background_frag:z2,backgroundCube_vert:P2,backgroundCube_frag:I2,cube_vert:B2,cube_frag:F2,depth_vert:H2,depth_frag:G2,distanceRGBA_vert:V2,distanceRGBA_frag:k2,equirect_vert:X2,equirect_frag:j2,linedashed_vert:q2,linedashed_frag:Y2,meshbasic_vert:W2,meshbasic_frag:Z2,meshlambert_vert:K2,meshlambert_frag:Q2,meshmatcap_vert:J2,meshmatcap_frag:$2,meshnormal_vert:tR,meshnormal_frag:eR,meshphong_vert:nR,meshphong_frag:iR,meshphysical_vert:aR,meshphysical_frag:rR,meshtoon_vert:sR,meshtoon_frag:oR,points_vert:lR,points_frag:cR,shadow_vert:uR,shadow_frag:fR,sprite_vert:dR,sprite_frag:hR},Xt={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new We(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Gn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Gn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new We(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Gn([Xt.points,Xt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Gn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Gn([Xt.common,Xt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Gn([Xt.sprite,Xt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Gn([Xt.common,Xt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Gn([Xt.lights,Xt.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Su={r:0,b:0,g:0},Gr=new Ea,pR=new vn;function mR(o,e,i,s,l,f,d){const h=new We(0);let g=f===!0?0:1,m,v,p=null,y=0,S=null;function b(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?i:e).get(A)),A}function R(w){let A=!1;const z=b(w);z===null?x(h,g):z&&z.isColor&&(x(z,1),A=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,d):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(w,A){const z=b(A);z&&(z.isCubeTexture||z.mapping===Hu)?(v===void 0&&(v=new Oi(new Ul(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:uo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,B,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gr.copy(A.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(pR.makeRotationFromEuler(Gr)),v.material.toneMapped=Oe.getTransfer(z.colorSpace)!==qe,(p!==z||y!==z.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=z,y=z.version,S=o.toneMapping),v.layers.enableAll(),w.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(m===void 0&&(m=new Oi(new ho(2,2),new Qi({name:"BackgroundMaterial",uniforms:uo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=z,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(z.colorSpace)!==qe,z.matrixAutoUpdate===!0&&z.updateMatrix(),m.material.uniforms.uvTransform.value.copy(z.matrix),(p!==z||y!==z.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=z,y=z.version,S=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function x(w,A){w.getRGB(Su,hy(o)),s.buffers.color.setClear(Su.r,Su.g,Su.b,A,d)}function N(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(w,A=1){h.set(w),g=A,x(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(w){g=w,x(h,g)},render:R,addToRenderList:M,dispose:N}}function gR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let f=l,d=!1;function h(C,G,it,ut,ot){let at=!1;const V=p(ut,it,G);f!==V&&(f=V,m(f.object)),at=S(C,ut,it,ot),at&&b(C,ut,it,ot),ot!==null&&e.update(ot,o.ELEMENT_ARRAY_BUFFER),(at||d)&&(d=!1,A(C,G,it,ut),ot!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,G,it){const ut=it.wireframe===!0;let ot=s[C.id];ot===void 0&&(ot={},s[C.id]=ot);let at=ot[G.id];at===void 0&&(at={},ot[G.id]=at);let V=at[ut];return V===void 0&&(V=y(g()),at[ut]=V),V}function y(C){const G=[],it=[],ut=[];for(let ot=0;ot<i;ot++)G[ot]=0,it[ot]=0,ut[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:it,attributeDivisors:ut,object:C,attributes:{},index:null}}function S(C,G,it,ut){const ot=f.attributes,at=G.attributes;let V=0;const ct=it.getAttributes();for(const W in ct)if(ct[W].location>=0){const St=ot[W];let ft=at[W];if(ft===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),St===void 0||St.attribute!==ft||ft&&St.data!==ft.data)return!0;V++}return f.attributesNum!==V||f.index!==ut}function b(C,G,it,ut){const ot={},at=G.attributes;let V=0;const ct=it.getAttributes();for(const W in ct)if(ct[W].location>=0){let St=at[W];St===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const ft={};ft.attribute=St,St&&St.data&&(ft.data=St.data),ot[W]=ft,V++}f.attributes=ot,f.attributesNum=V,f.index=ut}function R(){const C=f.newAttributes;for(let G=0,it=C.length;G<it;G++)C[G]=0}function M(C){x(C,0)}function x(C,G){const it=f.newAttributes,ut=f.enabledAttributes,ot=f.attributeDivisors;it[C]=1,ut[C]===0&&(o.enableVertexAttribArray(C),ut[C]=1),ot[C]!==G&&(o.vertexAttribDivisor(C,G),ot[C]=G)}function N(){const C=f.newAttributes,G=f.enabledAttributes;for(let it=0,ut=G.length;it<ut;it++)G[it]!==C[it]&&(o.disableVertexAttribArray(it),G[it]=0)}function w(C,G,it,ut,ot,at,V){V===!0?o.vertexAttribIPointer(C,G,it,ot,at):o.vertexAttribPointer(C,G,it,ut,ot,at)}function A(C,G,it,ut){R();const ot=ut.attributes,at=it.getAttributes(),V=G.defaultAttributeValues;for(const ct in at){const W=at[ct];if(W.location>=0){let _t=ot[ct];if(_t===void 0&&(ct==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),ct==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),_t!==void 0){const St=_t.normalized,ft=_t.itemSize,Ut=e.get(_t);if(Ut===void 0)continue;const Et=Ut.buffer,L=Ut.type,Y=Ut.bytesPerElement,X=L===o.INT||L===o.UNSIGNED_INT||_t.gpuType===nm;if(_t.isInterleavedBufferAttribute){const Z=_t.data,Mt=Z.stride,Nt=_t.offset;if(Z.isInstancedInterleavedBuffer){for(let Ct=0;Ct<W.locationSize;Ct++)x(W.location+Ct,Z.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)M(W.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Et);for(let Ct=0;Ct<W.locationSize;Ct++)w(W.location+Ct,ft/W.locationSize,L,St,Mt*Y,(Nt+ft/W.locationSize*Ct)*Y,X)}else{if(_t.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)x(W.location+Z,_t.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Z=0;Z<W.locationSize;Z++)M(W.location+Z);o.bindBuffer(o.ARRAY_BUFFER,Et);for(let Z=0;Z<W.locationSize;Z++)w(W.location+Z,ft/W.locationSize,L,St,ft*Y,ft/W.locationSize*Z*Y,X)}}else if(V!==void 0){const St=V[ct];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(W.location,St);break;case 3:o.vertexAttrib3fv(W.location,St);break;case 4:o.vertexAttrib4fv(W.location,St);break;default:o.vertexAttrib1fv(W.location,St)}}}}N()}function z(){q();for(const C in s){const G=s[C];for(const it in G){const ut=G[it];for(const ot in ut)v(ut[ot].object),delete ut[ot];delete G[it]}delete s[C]}}function I(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const it in G){const ut=G[it];for(const ot in ut)v(ut[ot].object),delete ut[ot];delete G[it]}delete s[C.id]}function B(C){for(const G in s){const it=s[G];if(it[C.id]===void 0)continue;const ut=it[C.id];for(const ot in ut)v(ut[ot].object),delete ut[ot];delete it[C.id]}}function q(){U(),d=!0,f!==l&&(f=l,m(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:U,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:M,disableUnusedAttributes:N}}function vR(o,e,i){let s;function l(m){s=m}function f(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),i.update(v,s,p))}function h(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let S=0;for(let b=0;b<p;b++)S+=v[b];i.update(S,s,1)}function g(m,v,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<m.length;b++)d(m[b],v[b],y[b]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,p);let b=0;for(let R=0;R<p;R++)b+=v[R]*y[R];i.update(b,s,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function _R(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(B){return!(B!==Li&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const q=B===Rl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ma&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ya&&!q)}function g(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=b>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:N,maxVaryings:w,maxFragmentUniforms:A,vertexTextures:z,maxSamples:I}}function xR(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new kr,h=new ve,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||l;return l=y,s=p.length,S},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=v(p,y,0)},this.setState=function(p,y,S){const b=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!l||b===null||b.length===0||f&&!M)f?v(null):m();else{const N=f?0:s,w=N*4;let A=x.clippingState||null;g.value=A,A=v(b,y,w,S);for(let z=0;z!==w;++z)A[z]=i[z];x.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,y,S,b){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=g.value,b!==!0||M===null){const x=S+R*4,N=y.matrixWorldInverse;h.getNormalMatrix(N),(M===null||M.length<x)&&(M=new Float32Array(x));for(let w=0,A=S;w!==R;++w,A+=4)d.copy(p[w]).applyMatrix4(N,h),d.normal.toArray(M,A),M[A+3]=d.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function yR(o){let e=new WeakMap;function i(d,h){return h===mp?d.mapping=oo:h===gp&&(d.mapping=lo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===mp||h===gp)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new yb(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const io=4,lx=[.125,.215,.35,.446,.526,.582],Yr=20,Kh=new Ub,cx=new We;let Qh=null,Jh=0,$h=0,tp=!1;const Xr=(1+Math.sqrt(5))/2,eo=1/Xr,ux=[new lt(-Xr,eo,0),new lt(Xr,eo,0),new lt(-eo,0,Xr),new lt(eo,0,Xr),new lt(0,Xr,-eo),new lt(0,Xr,eo),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],SR=new lt;class fx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=SR}=f;Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qh,Jh,$h),this._renderer.xr.enabled=tp,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Rl,format:Li,colorSpace:co,depthBuffer:!1},l=dx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dx(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MR(f)),this._blurMaterial=ER(f,e,i)}return l}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,Kh)}_sceneToCubeUV(e,i,s,l,f){const g=new Di(90,1,i,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(cx),p.toneMapping=cr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const R=new uy({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new Oi(new Ul,R);let x=!1;const N=e.background;N?N.isColor&&(R.color.copy(N),e.background=null,x=!0):(R.color.copy(cx),x=!0);for(let w=0;w<6;w++){const A=w%3;A===0?(g.up.set(0,m[w],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[w],f.y,f.z)):A===1?(g.up.set(0,0,m[w]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[w],f.z)):(g.up.set(0,m[w],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[w]));const z=this._cubeSize;Mu(l,A*z,w>2?z:0,z,z),p.setRenderTarget(l),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=N}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===oo||e.mapping===lo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=px()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hx());const f=l?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;Mu(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(d,Kh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=ux[(l-f-1)%ux.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",f),this._halfBlur(d,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Oi(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*Yr-1),R=f/b,M=isFinite(f)?1+Math.floor(v*R):Yr;M>Yr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Yr}`);const x=[];let N=0;for(let B=0;B<Yr;++B){const q=B/R,U=Math.exp(-q*q/2);x.push(U),B===0?N+=U:B<M&&(N+=2*U)}for(let B=0;B<x.length;B++)x[B]=x[B]/N;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:w}=this;y.dTheta.value=b,y.mipInt.value=w-s;const A=this._sizeLods[l],z=3*A*(l>w-io?l-w+io:0),I=4*(this._cubeSize-A);Mu(i,z,I,3*A,2*A),g.setRenderTarget(i),g.render(p,Kh)}}function MR(o){const e=[],i=[],s=[];let l=o;const f=o-io+1+lx.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);i.push(h);let g=1/h;d>o-io?g=lx[d-o+io-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),v=-m,p=1+m,y=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,b=6,R=3,M=2,x=1,N=new Float32Array(R*b*S),w=new Float32Array(M*b*S),A=new Float32Array(x*b*S);for(let I=0;I<S;I++){const B=I%3*2/3-1,q=I>2?0:-1,U=[B,q,0,B+2/3,q,0,B+2/3,q+1,0,B,q,0,B+2/3,q+1,0,B,q+1,0];N.set(U,R*b*I),w.set(y,M*b*I);const C=[I,I,I,I,I,I];A.set(C,x*b*I)}const z=new ts;z.setAttribute("position",new Ki(N,R)),z.setAttribute("uv",new Ki(w,M)),z.setAttribute("faceIndex",new Ki(A,x)),e.push(z),l>io&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function dx(o,e,i){const s=new $r(o,e,i);return s.texture.mapping=Hu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function ER(o,e,i){const s=new Float32Array(Yr),l=new lt(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function hx(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function px(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function dm(){return`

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
	`}function TR(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===mp||g===gp,v=g===oo||g===lo;if(m||v){let p=e.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new fx(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new fx(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function l(h){let g=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function bR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&bl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function AR(o,e,i,s){const l={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",d),delete l[y.id];const S=f.get(y);S&&(e.remove(S),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(p,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,b=p.attributes.position;let R=0;if(S!==null){const N=S.array;R=S.version;for(let w=0,A=N.length;w<A;w+=3){const z=N[w+0],I=N[w+1],B=N[w+2];y.push(z,I,I,B,B,z)}}else if(b!==void 0){const N=b.array;R=b.version;for(let w=0,A=N.length/3-1;w<A;w+=3){const z=w+0,I=w+1,B=w+2;y.push(z,I,I,B,B,z)}}else return;const M=new(sy(y)?dy:fy)(y,1);M.version=R;const x=f.get(p);x&&e.remove(x),f.set(p,M)}function v(p){const y=f.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:v}}function RR(o,e,i){let s;function l(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,S){o.drawElements(s,S,f,y*d),i.update(S,s,1)}function m(y,S,b){b!==0&&(o.drawElementsInstanced(s,S,f,y*d,b),i.update(S,s,b))}function v(y,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,y,0,b);let M=0;for(let x=0;x<b;x++)M+=S[x];i.update(M,s,1)}function p(y,S,b,R){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/d,S[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,f,y,0,R,0,b);let x=0;for(let N=0;N<b;N++)x+=S[N]*R[N];i.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function CR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function wR(o,e,i){const s=new WeakMap,l=new Ye;function f(d,h,g){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let U=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let w=0;S===!0&&(w=1),b===!0&&(w=2),R===!0&&(w=3);let A=h.attributes.position.count*w,z=1;A>e.maxTextureSize&&(z=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const I=new Float32Array(A*z*4*p),B=new oy(I,A,z,p);B.type=ya,B.needsUpdate=!0;const q=w*4;for(let C=0;C<p;C++){const G=M[C],it=x[C],ut=N[C],ot=A*z*4*C;for(let at=0;at<G.count;at++){const V=at*q;S===!0&&(l.fromBufferAttribute(G,at),I[ot+V+0]=l.x,I[ot+V+1]=l.y,I[ot+V+2]=l.z,I[ot+V+3]=0),b===!0&&(l.fromBufferAttribute(it,at),I[ot+V+4]=l.x,I[ot+V+5]=l.y,I[ot+V+6]=l.z,I[ot+V+7]=0),R===!0&&(l.fromBufferAttribute(ut,at),I[ot+V+8]=l.x,I[ot+V+9]=l.y,I[ot+V+10]=l.z,I[ot+V+11]=ut.itemSize===4?l.w:1)}}y={count:p,texture:B,size:new He(A,z)},s.set(h,y),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];const b=h.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",b),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function DR(o,e,i,s){let l=new WeakMap;function f(g){const m=s.render.frame,v=g.geometry,p=e.get(g,v);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function d(){l=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const Sy=new zn,mx=new vy(1,1),My=new oy,Ey=new nb,Ty=new py,gx=[],vx=[],_x=new Float32Array(16),xx=new Float32Array(9),yx=new Float32Array(4);function po(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=gx[l];if(f===void 0&&(f=new Float32Array(l),gx[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ku(o,e){let i=vx[e];i===void 0&&(i=new Int32Array(e),vx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function UR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function OR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function zR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;yx.set(s),o.uniformMatrix2fv(this.addr,!1,yx),xn(i,s)}}function PR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;xx.set(s),o.uniformMatrix3fv(this.addr,!1,xx),xn(i,s)}}function IR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix4fv(this.addr,!1,_x),xn(i,s)}}function BR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function FR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function VR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function kR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function XR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function jR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function qR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(mx.compareFunction=ry,f=mx):f=Sy,i.setTexture2D(e||f,l)}function YR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ey,l)}function WR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Ty,l)}function ZR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||My,l)}function KR(o){switch(o){case 5126:return UR;case 35664:return NR;case 35665:return LR;case 35666:return OR;case 35674:return zR;case 35675:return PR;case 35676:return IR;case 5124:case 35670:return BR;case 35667:case 35671:return FR;case 35668:case 35672:return HR;case 35669:case 35673:return GR;case 5125:return VR;case 36294:return kR;case 36295:return XR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return qR;case 35679:case 36299:case 36307:return YR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return ZR}}function QR(o,e){o.uniform1fv(this.addr,e)}function JR(o,e){const i=po(e,this.size,2);o.uniform2fv(this.addr,i)}function $R(o,e){const i=po(e,this.size,3);o.uniform3fv(this.addr,i)}function tC(o,e){const i=po(e,this.size,4);o.uniform4fv(this.addr,i)}function eC(o,e){const i=po(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function nC(o,e){const i=po(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function iC(o,e){const i=po(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function aC(o,e){o.uniform1iv(this.addr,e)}function rC(o,e){o.uniform2iv(this.addr,e)}function sC(o,e){o.uniform3iv(this.addr,e)}function oC(o,e){o.uniform4iv(this.addr,e)}function lC(o,e){o.uniform1uiv(this.addr,e)}function cC(o,e){o.uniform2uiv(this.addr,e)}function uC(o,e){o.uniform3uiv(this.addr,e)}function fC(o,e){o.uniform4uiv(this.addr,e)}function dC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Sy,f[d])}function hC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Ey,f[d])}function pC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Ty,f[d])}function mC(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||My,f[d])}function gC(o){switch(o){case 5126:return QR;case 35664:return JR;case 35665:return $R;case 35666:return tC;case 35674:return eC;case 35675:return nC;case 35676:return iC;case 5124:case 35670:return aC;case 35667:case 35671:return rC;case 35668:case 35672:return sC;case 35669:case 35673:return oC;case 5125:return lC;case 36294:return cC;case 36295:return uC;case 36296:return fC;case 35678:case 36198:case 36298:case 36306:case 35682:return dC;case 35679:case 36299:case 36307:return hC;case 35680:case 36300:case 36308:case 36293:return pC;case 36289:case 36303:case 36311:case 36292:return mC}}class vC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=KR(i.type)}}class _C{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=gC(i.type)}}class xC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const ep=/(\w+)(\])?(\[|\.)?/g;function Sx(o,e){o.seq.push(e),o.map[e.id]=e}function yC(o,e,i){const s=o.name,l=s.length;for(ep.lastIndex=0;;){const f=ep.exec(s),d=ep.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===l){Sx(i,m===void 0?new vC(h,o,e):new _C(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new xC(h),Sx(i,p)),i=p}}}class Cu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);yC(f,d,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Mx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const SC=37297;let MC=0;function EC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Ex=new ve;function TC(o){Oe._getMatrix(Ex,Oe.workingColorSpace,o);const e=`mat3( ${Ex.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case zu:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Tx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+EC(o.getShaderSource(e),h)}else return f}function bC(o,e){const i=TC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function AC(o,e){let i;switch(e){case wT:i="Linear";break;case DT:i="Reinhard";break;case UT:i="Cineon";break;case NT:i="ACESFilmic";break;case OT:i="AgX";break;case zT:i="Neutral";break;case LT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Eu=new lt;function RC(){Oe.getLuminanceCoefficients(Eu);const o=Eu.x.toFixed(4),e=Eu.y.toFixed(4),i=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function wC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function DC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function hl(o){return o!==""}function bx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ax(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(o){return o.replace(UC,LC)}const NC=new Map;function LC(o,e){let i=xe[e];if(i===void 0){const s=NC.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Yp(i)}const OC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rx(o){return o.replace(OC,zC)}function zC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Cx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function PC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Zx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===lT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function IC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Hu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function FC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Kx:e="ENVMAP_BLENDING_MULTIPLY";break;case RT:e="ENVMAP_BLENDING_MIX";break;case CT:e="ENVMAP_BLENDING_ADD";break}return e}function HC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function GC(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=PC(i),m=IC(i),v=BC(i),p=FC(i),y=HC(i),S=CC(i),b=wC(f),R=l.createProgram();let M,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(hl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(hl).join(`
`),x.length>0&&(x+=`
`)):(M=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),x=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?xe.tonemapping_pars_fragment:"",i.toneMapping!==cr?AC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,bC("linearToOutputTexel",i.outputColorSpace),RC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(hl).join(`
`)),d=Yp(d),d=bx(d,i),d=Ax(d,i),h=Yp(h),h=bx(h,i),h=Ax(h,i),d=Rx(d),h=Rx(h),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===k_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===k_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=N+M+d,A=N+x+h,z=Mx(l,l.VERTEX_SHADER,w),I=Mx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,z),l.attachShader(R,I),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function B(G){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(R)||"",ut=l.getShaderInfoLog(z)||"",ot=l.getShaderInfoLog(I)||"",at=it.trim(),V=ut.trim(),ct=ot.trim();let W=!0,_t=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,z,I);else{const St=Tx(l,z,"vertex"),ft=Tx(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+St+`
`+ft)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(V===""||ct==="")&&(_t=!1);_t&&(G.diagnostics={runnable:W,programLog:at,vertexShader:{log:V,prefix:M},fragmentShader:{log:ct,prefix:x}})}l.deleteShader(z),l.deleteShader(I),q=new Cu(l,R),U=DC(l,R)}let q;this.getUniforms=function(){return q===void 0&&B(this),q};let U;this.getAttributes=function(){return U===void 0&&B(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,SC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=MC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=z,this.fragmentShader=I,this}let VC=0;class kC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new XC(e),i.set(e,s)),s}}class XC{constructor(e){this.id=VC++,this.code=e,this.usedTimes=0}}function jC(o,e,i,s,l,f,d){const h=new ly,g=new kC,m=new Set,v=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,C,G,it,ut){const ot=it.fog,at=ut.geometry,V=U.isMeshStandardMaterial?it.environment:null,ct=(U.isMeshStandardMaterial?i:e).get(U.envMap||V),W=ct&&ct.mapping===Hu?ct.image.height:null,_t=b[U.type];U.precision!==null&&(S=l.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const St=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ft=St!==void 0?St.length:0;let Ut=0;at.morphAttributes.position!==void 0&&(Ut=1),at.morphAttributes.normal!==void 0&&(Ut=2),at.morphAttributes.color!==void 0&&(Ut=3);let Et,L,Y,X;if(_t){const Ae=Yi[_t];Et=Ae.vertexShader,L=Ae.fragmentShader}else Et=U.vertexShader,L=U.fragmentShader,g.update(U),Y=g.getVertexShaderID(U),X=g.getFragmentShaderID(U);const Z=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Nt=ut.isInstancedMesh===!0,Ct=ut.isBatchedMesh===!0,xt=!!U.map,Ft=!!U.matcap,H=!!ct,Ee=!!U.aoMap,Yt=!!U.lightMap,Qt=!!U.bumpMap,Lt=!!U.normalMap,ae=!!U.displacementMap,Ht=!!U.emissiveMap,Ot=!!U.metalnessMap,re=!!U.roughnessMap,fe=U.anisotropy>0,O=U.clearcoat>0,E=U.dispersion>0,tt=U.iridescence>0,mt=U.sheen>0,Tt=U.transmission>0,pt=fe&&!!U.anisotropyMap,Gt=O&&!!U.clearcoatMap,Dt=O&&!!U.clearcoatNormalMap,Jt=O&&!!U.clearcoatRoughnessMap,ne=tt&&!!U.iridescenceMap,At=tt&&!!U.iridescenceThicknessMap,zt=mt&&!!U.sheenColorMap,ie=mt&&!!U.sheenRoughnessMap,qt=!!U.specularMap,Vt=!!U.specularColorMap,pe=!!U.specularIntensityMap,j=Tt&&!!U.transmissionMap,wt=Tt&&!!U.thicknessMap,It=!!U.gradientMap,Kt=!!U.alphaMap,bt=U.alphaTest>0,yt=!!U.alphaHash,ee=!!U.extensions;let he=cr;U.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(he=o.toneMapping);const Xe={shaderID:_t,shaderType:U.type,shaderName:U.name,vertexShader:Et,fragmentShader:L,defines:U.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&ut._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&ut.instanceColor!==null,instancingMorph:Nt&&ut.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Z===null?o.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:co,alphaToCoverage:!!U.alphaToCoverage,map:xt,matcap:Ft,envMap:H,envMapMode:H&&ct.mapping,envMapCubeUVHeight:W,aoMap:Ee,lightMap:Yt,bumpMap:Qt,normalMap:Lt,displacementMap:y&&ae,emissiveMap:Ht,normalMapObjectSpace:Lt&&U.normalMapType===HT,normalMapTangentSpace:Lt&&U.normalMapType===FT,metalnessMap:Ot,roughnessMap:re,anisotropy:fe,anisotropyMap:pt,clearcoat:O,clearcoatMap:Gt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Jt,dispersion:E,iridescence:tt,iridescenceMap:ne,iridescenceThicknessMap:At,sheen:mt,sheenColorMap:zt,sheenRoughnessMap:ie,specularMap:qt,specularColorMap:Vt,specularIntensityMap:pe,transmission:Tt,transmissionMap:j,thicknessMap:wt,gradientMap:It,opaque:U.transparent===!1&&U.blending===ao&&U.alphaToCoverage===!1,alphaMap:Kt,alphaTest:bt,alphaHash:yt,combine:U.combine,mapUv:xt&&R(U.map.channel),aoMapUv:Ee&&R(U.aoMap.channel),lightMapUv:Yt&&R(U.lightMap.channel),bumpMapUv:Qt&&R(U.bumpMap.channel),normalMapUv:Lt&&R(U.normalMap.channel),displacementMapUv:ae&&R(U.displacementMap.channel),emissiveMapUv:Ht&&R(U.emissiveMap.channel),metalnessMapUv:Ot&&R(U.metalnessMap.channel),roughnessMapUv:re&&R(U.roughnessMap.channel),anisotropyMapUv:pt&&R(U.anisotropyMap.channel),clearcoatMapUv:Gt&&R(U.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&R(U.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&R(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&R(U.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&R(U.sheenColorMap.channel),sheenRoughnessMapUv:ie&&R(U.sheenRoughnessMap.channel),specularMapUv:qt&&R(U.specularMap.channel),specularColorMapUv:Vt&&R(U.specularColorMap.channel),specularIntensityMapUv:pe&&R(U.specularIntensityMap.channel),transmissionMapUv:j&&R(U.transmissionMap.channel),thicknessMapUv:wt&&R(U.thicknessMap.channel),alphaMapUv:Kt&&R(U.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Lt||fe),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!at.attributes.uv&&(xt||Kt),fog:!!ot,useFog:U.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:ut.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:xt&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===qe,decodeVideoTextureEmissive:Ht&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===qe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:ee&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function x(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)C.push(G),C.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(N(C,U),w(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function N(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function w(U,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),U.push(h.mask)}function A(U){const C=b[U.type];let G;if(C){const it=Yi[C];G=gb.clone(it.uniforms)}else G=U.uniforms;return G}function z(U,C){let G;for(let it=0,ut=v.length;it<ut;it++){const ot=v[it];if(ot.cacheKey===C){G=ot,++G.usedTimes;break}}return G===void 0&&(G=new GC(o,C,U,f),v.push(G)),G}function I(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function B(U){g.remove(U)}function q(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:A,acquireProgram:z,releaseProgram:I,releaseShaderCache:B,programs:v,dispose:q}}function qC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function YC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function wx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Dx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(p,y,S,b,R,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:b,renderOrder:p.renderOrder,z:R,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=R,x.group=M),e++,x}function h(p,y,S,b,R,M){const x=d(p,y,S,b,R,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(p,y,S,b,R,M){const x=d(p,y,S,b,R,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||YC),s.length>1&&s.sort(y||wx),l.length>1&&l.sort(y||wx)}function v(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:g,finish:v,sort:m}}function WC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new Dx,o.set(s,[d])):l>=f.length?(d=new Dx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function ZC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new We};break;case"SpotLight":i={position:new lt,direction:new lt,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function KC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let QC=0;function JC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function $C(o){const e=new ZC,i=KC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new lt);const l=new lt,f=new vn,d=new vn;function h(m){let v=0,p=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,b=0,R=0,M=0,x=0,N=0,w=0,A=0,z=0,I=0,B=0;m.sort(JC);for(let U=0,C=m.length;U<C;U++){const G=m[U],it=G.color,ut=G.intensity,ot=G.distance,at=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=it.r*ut,p+=it.g*ut,y+=it.b*ut;else if(G.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(G.sh.coefficients[V],ut);B++}else if(G.isDirectionalLight){const V=e.get(G);if(V.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,W=i.get(G);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,s.directionalShadow[S]=W,s.directionalShadowMap[S]=at,s.directionalShadowMatrix[S]=G.shadow.matrix,N++}s.directional[S]=V,S++}else if(G.isSpotLight){const V=e.get(G);V.position.setFromMatrixPosition(G.matrixWorld),V.color.copy(it).multiplyScalar(ut),V.distance=ot,V.coneCos=Math.cos(G.angle),V.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),V.decay=G.decay,s.spot[R]=V;const ct=G.shadow;if(G.map&&(s.spotLightMap[z]=G.map,z++,ct.updateMatrices(G),G.castShadow&&I++),s.spotLightMatrix[R]=ct.matrix,G.castShadow){const W=i.get(G);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,s.spotShadow[R]=W,s.spotShadowMap[R]=at,A++}R++}else if(G.isRectAreaLight){const V=e.get(G);V.color.copy(it).multiplyScalar(ut),V.halfWidth.set(G.width*.5,0,0),V.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=V,M++}else if(G.isPointLight){const V=e.get(G);if(V.color.copy(G.color).multiplyScalar(G.intensity),V.distance=G.distance,V.decay=G.decay,G.castShadow){const ct=G.shadow,W=i.get(G);W.shadowIntensity=ct.intensity,W.shadowBias=ct.bias,W.shadowNormalBias=ct.normalBias,W.shadowRadius=ct.radius,W.shadowMapSize=ct.mapSize,W.shadowCameraNear=ct.camera.near,W.shadowCameraFar=ct.camera.far,s.pointShadow[b]=W,s.pointShadowMap[b]=at,s.pointShadowMatrix[b]=G.shadow.matrix,w++}s.point[b]=V,b++}else if(G.isHemisphereLight){const V=e.get(G);V.skyColor.copy(G.color).multiplyScalar(ut),V.groundColor.copy(G.groundColor).multiplyScalar(ut),s.hemi[x]=V,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=y;const q=s.hash;(q.directionalLength!==S||q.pointLength!==b||q.spotLength!==R||q.rectAreaLength!==M||q.hemiLength!==x||q.numDirectionalShadows!==N||q.numPointShadows!==w||q.numSpotShadows!==A||q.numSpotMaps!==z||q.numLightProbes!==B)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=A+z-I,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=B,q.directionalLength=S,q.pointLength=b,q.spotLength=R,q.rectAreaLength=M,q.hemiLength=x,q.numDirectionalShadows=N,q.numPointShadows=w,q.numSpotShadows=A,q.numSpotMaps=z,q.numLightProbes=B,s.version=QC++)}function g(m,v){let p=0,y=0,S=0,b=0,R=0;const M=v.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const w=m[x];if(w.isDirectionalLight){const A=s.directional[p];A.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),p++}else if(w.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),S++}else if(w.isRectAreaLight){const A=s.rectArea[b];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),d.identity(),f.copy(w.matrixWorld),f.premultiply(M),d.extractRotation(f),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),b++}else if(w.isPointLight){const A=s.point[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(M),y++}else if(w.isHemisphereLight){const A=s.hemi[R];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:h,setupView:g,state:s}}function Ux(o){const e=new $C(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function t3(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new Ux(o),e.set(l,[h])):f>=d.length?(h=new Ux(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const e3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n3=`uniform sampler2D shadow_pass;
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
}`;function i3(o,e,i){let s=new gy;const l=new He,f=new He,d=new Ye,h=new Ab({depthPacking:BT}),g=new Rb,m={},v=i.maxTextureSize,p={[ur]:Wn,[Wn]:ur,[Wi]:Wi},y=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:e3,fragmentShader:n3}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const b=new ts;b.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Oi(b,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zx;let x=this.type;this.render=function(I,B,q){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),it=o.state;it.setBlending(lr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const ut=x!==xa&&this.type===xa,ot=x===xa&&this.type!==xa;for(let at=0,V=I.length;at<V;at++){const ct=I[at],W=ct.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const _t=W.getFrameExtents();if(l.multiply(_t),f.copy(W.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,W.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,W.mapSize.y=f.y)),W.map===null||ut===!0||ot===!0){const ft=this.type!==xa?{minFilter:si,magFilter:si}:{};W.map!==null&&W.map.dispose(),W.map=new $r(l.x,l.y,ft),W.map.texture.name=ct.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const St=W.getViewportCount();for(let ft=0;ft<St;ft++){const Ut=W.getViewport(ft);d.set(f.x*Ut.x,f.y*Ut.y,f.x*Ut.z,f.y*Ut.w),it.viewport(d),W.updateMatrices(ct,ft),s=W.getFrustum(),A(B,q,W.camera,ct,this.type)}W.isPointLightShadow!==!0&&this.type===xa&&N(W,q),W.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(U,C,G)};function N(I,B){const q=e.update(R);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new $r(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(B,null,q,y,R,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(B,null,q,S,R,null)}function w(I,B,q,U){let C=null;const G=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)C=G;else if(C=q.isPointLight===!0?g:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const it=C.uuid,ut=B.uuid;let ot=m[it];ot===void 0&&(ot={},m[it]=ot);let at=ot[ut];at===void 0&&(at=C.clone(),ot[ut]=at,B.addEventListener("dispose",z)),C=at}if(C.visible=B.visible,C.wireframe=B.wireframe,U===xa?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:p[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=o.properties.get(C);it.light=q}return C}function A(I,B,q,U,C){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===xa)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);const ut=e.update(I),ot=I.material;if(Array.isArray(ot)){const at=ut.groups;for(let V=0,ct=at.length;V<ct;V++){const W=at[V],_t=ot[W.materialIndex];if(_t&&_t.visible){const St=w(I,_t,U,C);I.onBeforeShadow(o,I,B,q,ut,St,W),o.renderBufferDirect(q,null,ut,St,I,W),I.onAfterShadow(o,I,B,q,ut,St,W)}}}else if(ot.visible){const at=w(I,ot,U,C);I.onBeforeShadow(o,I,B,q,ut,at,null),o.renderBufferDirect(q,null,ut,at,I,null),I.onAfterShadow(o,I,B,q,ut,at,null)}}const it=I.children;for(let ut=0,ot=it.length;ut<ot;ut++)A(it[ut],B,q,U,C)}function z(I){I.target.removeEventListener("dispose",z);for(const q in m){const U=m[q],C=I.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const a3={[lp]:cp,[up]:hp,[fp]:pp,[so]:dp,[cp]:lp,[hp]:up,[pp]:fp,[dp]:so};function r3(o,e){function i(){let j=!1;const wt=new Ye;let It=null;const Kt=new Ye(0,0,0,0);return{setMask:function(bt){It!==bt&&!j&&(o.colorMask(bt,bt,bt,bt),It=bt)},setLocked:function(bt){j=bt},setClear:function(bt,yt,ee,he,Xe){Xe===!0&&(bt*=he,yt*=he,ee*=he),wt.set(bt,yt,ee,he),Kt.equals(wt)===!1&&(o.clearColor(bt,yt,ee,he),Kt.copy(wt))},reset:function(){j=!1,It=null,Kt.set(-1,0,0,0)}}}function s(){let j=!1,wt=!1,It=null,Kt=null,bt=null;return{setReversed:function(yt){if(wt!==yt){const ee=e.get("EXT_clip_control");yt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),wt=yt;const he=bt;bt=null,this.setClear(he)}},getReversed:function(){return wt},setTest:function(yt){yt?Z(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(yt){It!==yt&&!j&&(o.depthMask(yt),It=yt)},setFunc:function(yt){if(wt&&(yt=a3[yt]),Kt!==yt){switch(yt){case lp:o.depthFunc(o.NEVER);break;case cp:o.depthFunc(o.ALWAYS);break;case up:o.depthFunc(o.LESS);break;case so:o.depthFunc(o.LEQUAL);break;case fp:o.depthFunc(o.EQUAL);break;case dp:o.depthFunc(o.GEQUAL);break;case hp:o.depthFunc(o.GREATER);break;case pp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Kt=yt}},setLocked:function(yt){j=yt},setClear:function(yt){bt!==yt&&(wt&&(yt=1-yt),o.clearDepth(yt),bt=yt)},reset:function(){j=!1,It=null,Kt=null,bt=null,wt=!1}}}function l(){let j=!1,wt=null,It=null,Kt=null,bt=null,yt=null,ee=null,he=null,Xe=null;return{setTest:function(Ae){j||(Ae?Z(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Ae){wt!==Ae&&!j&&(o.stencilMask(Ae),wt=Ae)},setFunc:function(Ae,en,pn){(It!==Ae||Kt!==en||bt!==pn)&&(o.stencilFunc(Ae,en,pn),It=Ae,Kt=en,bt=pn)},setOp:function(Ae,en,pn){(yt!==Ae||ee!==en||he!==pn)&&(o.stencilOp(Ae,en,pn),yt=Ae,ee=en,he=pn)},setLocked:function(Ae){j=Ae},setClear:function(Ae){Xe!==Ae&&(o.clearStencil(Ae),Xe=Ae)},reset:function(){j=!1,wt=null,It=null,Kt=null,bt=null,yt=null,ee=null,he=null,Xe=null}}}const f=new i,d=new s,h=new l,g=new WeakMap,m=new WeakMap;let v={},p={},y=new WeakMap,S=[],b=null,R=!1,M=null,x=null,N=null,w=null,A=null,z=null,I=null,B=new We(0,0,0),q=0,U=!1,C=null,G=null,it=null,ut=null,ot=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ct=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ct>=1):W.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ct>=2);let _t=null,St={};const ft=o.getParameter(o.SCISSOR_BOX),Ut=o.getParameter(o.VIEWPORT),Et=new Ye().fromArray(ft),L=new Ye().fromArray(Ut);function Y(j,wt,It,Kt){const bt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(j,yt),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ee=0;ee<It;ee++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Kt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(wt+ee,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return yt}const X={};X[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),X[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),X[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Z(o.DEPTH_TEST),d.setFunc(so),Qt(!1),Lt(I_),Z(o.CULL_FACE),Ee(lr);function Z(j){v[j]!==!0&&(o.enable(j),v[j]=!0)}function Mt(j){v[j]!==!1&&(o.disable(j),v[j]=!1)}function Nt(j,wt){return p[j]!==wt?(o.bindFramebuffer(j,wt),p[j]=wt,j===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),j===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(j,wt){let It=S,Kt=!1;if(j){It=y.get(wt),It===void 0&&(It=[],y.set(wt,It));const bt=j.textures;if(It.length!==bt.length||It[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,ee=bt.length;yt<ee;yt++)It[yt]=o.COLOR_ATTACHMENT0+yt;It.length=bt.length,Kt=!0}}else It[0]!==o.BACK&&(It[0]=o.BACK,Kt=!0);Kt&&o.drawBuffers(It)}function xt(j){return b!==j?(o.useProgram(j),b=j,!0):!1}const Ft={[qr]:o.FUNC_ADD,[uT]:o.FUNC_SUBTRACT,[fT]:o.FUNC_REVERSE_SUBTRACT};Ft[dT]=o.MIN,Ft[hT]=o.MAX;const H={[pT]:o.ZERO,[mT]:o.ONE,[gT]:o.SRC_COLOR,[sp]:o.SRC_ALPHA,[MT]:o.SRC_ALPHA_SATURATE,[yT]:o.DST_COLOR,[_T]:o.DST_ALPHA,[vT]:o.ONE_MINUS_SRC_COLOR,[op]:o.ONE_MINUS_SRC_ALPHA,[ST]:o.ONE_MINUS_DST_COLOR,[xT]:o.ONE_MINUS_DST_ALPHA,[ET]:o.CONSTANT_COLOR,[TT]:o.ONE_MINUS_CONSTANT_COLOR,[bT]:o.CONSTANT_ALPHA,[AT]:o.ONE_MINUS_CONSTANT_ALPHA};function Ee(j,wt,It,Kt,bt,yt,ee,he,Xe,Ae){if(j===lr){R===!0&&(Mt(o.BLEND),R=!1);return}if(R===!1&&(Z(o.BLEND),R=!0),j!==cT){if(j!==M||Ae!==U){if((x!==qr||A!==qr)&&(o.blendEquation(o.FUNC_ADD),x=qr,A=qr),Ae)switch(j){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case B_:o.blendFunc(o.ONE,o.ONE);break;case F_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case H_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case B_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case F_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}N=null,w=null,z=null,I=null,B.set(0,0,0),q=0,M=j,U=Ae}return}bt=bt||wt,yt=yt||It,ee=ee||Kt,(wt!==x||bt!==A)&&(o.blendEquationSeparate(Ft[wt],Ft[bt]),x=wt,A=bt),(It!==N||Kt!==w||yt!==z||ee!==I)&&(o.blendFuncSeparate(H[It],H[Kt],H[yt],H[ee]),N=It,w=Kt,z=yt,I=ee),(he.equals(B)===!1||Xe!==q)&&(o.blendColor(he.r,he.g,he.b,Xe),B.copy(he),q=Xe),M=j,U=!1}function Yt(j,wt){j.side===Wi?Mt(o.CULL_FACE):Z(o.CULL_FACE);let It=j.side===Wn;wt&&(It=!It),Qt(It),j.blending===ao&&j.transparent===!1?Ee(lr):Ee(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),f.setMask(j.colorWrite);const Kt=j.stencilWrite;h.setTest(Kt),Kt&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ht(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Z(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(j){C!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),C=j)}function Lt(j){j!==sT?(Z(o.CULL_FACE),j!==G&&(j===I_?o.cullFace(o.BACK):j===oT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),G=j}function ae(j){j!==it&&(V&&o.lineWidth(j),it=j)}function Ht(j,wt,It){j?(Z(o.POLYGON_OFFSET_FILL),(ut!==wt||ot!==It)&&(o.polygonOffset(wt,It),ut=wt,ot=It)):Mt(o.POLYGON_OFFSET_FILL)}function Ot(j){j?Z(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function re(j){j===void 0&&(j=o.TEXTURE0+at-1),_t!==j&&(o.activeTexture(j),_t=j)}function fe(j,wt,It){It===void 0&&(_t===null?It=o.TEXTURE0+at-1:It=_t);let Kt=St[It];Kt===void 0&&(Kt={type:void 0,texture:void 0},St[It]=Kt),(Kt.type!==j||Kt.texture!==wt)&&(_t!==It&&(o.activeTexture(It),_t=It),o.bindTexture(j,wt||X[j]),Kt.type=j,Kt.texture=wt)}function O(){const j=St[_t];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{o.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Tt(){try{o.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Gt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(){try{o.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Jt(){try{o.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{o.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{o.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function zt(j){Et.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Et.copy(j))}function ie(j){L.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),L.copy(j))}function qt(j,wt){let It=m.get(wt);It===void 0&&(It=new WeakMap,m.set(wt,It));let Kt=It.get(j);Kt===void 0&&(Kt=o.getUniformBlockIndex(wt,j.name),It.set(j,Kt))}function Vt(j,wt){const Kt=m.get(wt).get(j);g.get(wt)!==Kt&&(o.uniformBlockBinding(wt,Kt,j.__bindingPointIndex),g.set(wt,Kt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,St={},p={},y=new WeakMap,S=[],b=null,R=!1,M=null,x=null,N=null,w=null,A=null,z=null,I=null,B=new We(0,0,0),q=0,U=!1,C=null,G=null,it=null,ut=null,ot=null,Et.set(0,0,o.canvas.width,o.canvas.height),L.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Z,disable:Mt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:xt,setBlending:Ee,setMaterial:Yt,setFlipSided:Qt,setCullFace:Lt,setLineWidth:ae,setPolygonOffset:Ht,setScissorTest:Ot,activeTexture:re,bindTexture:fe,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:tt,texImage2D:ne,texImage3D:At,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:Dt,texStorage3D:Jt,texSubImage2D:mt,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Gt,scissor:zt,viewport:ie,reset:pe}}function s3(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,v=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,E){return S?new OffscreenCanvas(O,E):Tl("canvas")}function R(O,E,tt){let mt=1;const Tt=fe(O);if((Tt.width>tt||Tt.height>tt)&&(mt=tt/Math.max(Tt.width,Tt.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pt=Math.floor(mt*Tt.width),Gt=Math.floor(mt*Tt.height);p===void 0&&(p=b(pt,Gt));const Dt=E?b(pt,Gt):p;return Dt.width=pt,Dt.height=Gt,Dt.getContext("2d").drawImage(O,0,0,pt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+pt+"x"+Gt+")."),Dt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(O,E,tt,mt,Tt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pt=E;if(E===o.RED&&(tt===o.FLOAT&&(pt=o.R32F),tt===o.HALF_FLOAT&&(pt=o.R16F),tt===o.UNSIGNED_BYTE&&(pt=o.R8)),E===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(pt=o.R8UI),tt===o.UNSIGNED_SHORT&&(pt=o.R16UI),tt===o.UNSIGNED_INT&&(pt=o.R32UI),tt===o.BYTE&&(pt=o.R8I),tt===o.SHORT&&(pt=o.R16I),tt===o.INT&&(pt=o.R32I)),E===o.RG&&(tt===o.FLOAT&&(pt=o.RG32F),tt===o.HALF_FLOAT&&(pt=o.RG16F),tt===o.UNSIGNED_BYTE&&(pt=o.RG8)),E===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(pt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(pt=o.RG16UI),tt===o.UNSIGNED_INT&&(pt=o.RG32UI),tt===o.BYTE&&(pt=o.RG8I),tt===o.SHORT&&(pt=o.RG16I),tt===o.INT&&(pt=o.RG32I)),E===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),tt===o.UNSIGNED_INT&&(pt=o.RGB32UI),tt===o.BYTE&&(pt=o.RGB8I),tt===o.SHORT&&(pt=o.RGB16I),tt===o.INT&&(pt=o.RGB32I)),E===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(pt=o.RGBA32UI),tt===o.BYTE&&(pt=o.RGBA8I),tt===o.SHORT&&(pt=o.RGBA16I),tt===o.INT&&(pt=o.RGBA32I)),E===o.RGB&&(tt===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),E===o.RGBA){const Gt=Tt?zu:Oe.getTransfer(mt);tt===o.FLOAT&&(pt=o.RGBA32F),tt===o.HALF_FLOAT&&(pt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(pt=Gt===qe?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function A(O,E){let tt;return O?E===null||E===Jr||E===Sl?tt=o.DEPTH24_STENCIL8:E===ya?tt=o.DEPTH32F_STENCIL8:E===yl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jr||E===Sl?tt=o.DEPTH_COMPONENT24:E===ya?tt=o.DEPTH_COMPONENT32F:E===yl&&(tt=o.DEPTH_COMPONENT16),tt}function z(O,E){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==si&&O.minFilter!==Ni?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function I(O){const E=O.target;E.removeEventListener("dispose",I),q(E),E.isVideoTexture&&v.delete(E)}function B(O){const E=O.target;E.removeEventListener("dispose",B),C(E)}function q(O){const E=s.get(O);if(E.__webglInit===void 0)return;const tt=O.source,mt=y.get(tt);if(mt){const Tt=mt[E.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&U(O),Object.keys(mt).length===0&&y.delete(tt)}s.remove(O)}function U(O){const E=s.get(O);o.deleteTexture(E.__webglTexture);const tt=O.source,mt=y.get(tt);delete mt[E.__cacheKey],d.memory.textures--}function C(O){const E=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Tt=0;Tt<E.__webglFramebuffer[mt].length;Tt++)o.deleteFramebuffer(E.__webglFramebuffer[mt][Tt]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const tt=O.textures;for(let mt=0,Tt=tt.length;mt<Tt;mt++){const pt=s.get(tt[mt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),s.remove(tt[mt])}s.remove(O)}let G=0;function it(){G=0}function ut(){const O=G;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),G+=1,O}function ot(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function at(O,E){const tt=s.get(O);if(O.isVideoTexture&&Ot(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&tt.__version!==O.version){const mt=O.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(tt,O,E);return}}else O.isExternalTexture&&(tt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+E)}function V(O,E){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){X(tt,O,E);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+E)}function ct(O,E){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){X(tt,O,E);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+E)}function W(O,E){const tt=s.get(O);if(O.version>0&&tt.__version!==O.version){Z(tt,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+E)}const _t={[xl]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},St={[si]:o.NEAREST,[PT]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[Th]:o.LINEAR_MIPMAP_NEAREST,[Zr]:o.LINEAR_MIPMAP_LINEAR},ft={[GT]:o.NEVER,[YT]:o.ALWAYS,[VT]:o.LESS,[ry]:o.LEQUAL,[kT]:o.EQUAL,[qT]:o.GEQUAL,[XT]:o.GREATER,[jT]:o.NOTEQUAL};function Ut(O,E){if(E.type===ya&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ni||E.magFilter===Th||E.magFilter===nu||E.magFilter===Zr||E.minFilter===Ni||E.minFilter===Th||E.minFilter===nu||E.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,_t[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,_t[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,_t[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,St[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==nu&&E.minFilter!==Zr||E.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Et(O,E){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",I));const mt=E.source;let Tt=y.get(mt);Tt===void 0&&(Tt={},y.set(mt,Tt));const pt=ot(E);if(pt!==O.__cacheKey){Tt[pt]===void 0&&(Tt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),Tt[pt].usedTimes++;const Gt=Tt[O.__cacheKey];Gt!==void 0&&(Tt[O.__cacheKey].usedTimes--,Gt.usedTimes===0&&U(E)),O.__cacheKey=pt,O.__webglTexture=Tt[pt].texture}return tt}function L(O,E,tt){return Math.floor(Math.floor(O/tt)/E)}function Y(O,E,tt,mt){const pt=O.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,tt,mt,E.data);else{pt.sort((At,zt)=>At.start-zt.start);let Gt=0;for(let At=1;At<pt.length;At++){const zt=pt[Gt],ie=pt[At],qt=zt.start+zt.count,Vt=L(ie.start,E.width,4),pe=L(zt.start,E.width,4);ie.start<=qt+1&&Vt===pe&&L(ie.start+ie.count-1,E.width,4)===Vt?zt.count=Math.max(zt.count,ie.start+ie.count-zt.start):(++Gt,pt[Gt]=ie)}pt.length=Gt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Jt=o.getParameter(o.UNPACK_SKIP_PIXELS),ne=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let At=0,zt=pt.length;At<zt;At++){const ie=pt[At],qt=Math.floor(ie.start/4),Vt=Math.ceil(ie.count/4),pe=qt%E.width,j=Math.floor(qt/E.width),wt=Vt,It=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,j),i.texSubImage2D(o.TEXTURE_2D,0,pe,j,wt,It,tt,mt,E.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ne)}}function X(O,E,tt){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const Tt=Et(O,E),pt=E.source;i.bindTexture(mt,O.__webglTexture,o.TEXTURE0+tt);const Gt=s.get(pt);if(pt.version!==Gt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+tt);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Jt=E.colorSpace===sr?null:Oe.getPrimaries(E.colorSpace),ne=E.colorSpace===sr||Dt===Jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let At=R(E.image,!1,l.maxTextureSize);At=re(E,At);const zt=f.convert(E.format,E.colorSpace),ie=f.convert(E.type);let qt=w(E.internalFormat,zt,ie,E.colorSpace,E.isVideoTexture);Ut(mt,E);let Vt;const pe=E.mipmaps,j=E.isVideoTexture!==!0,wt=Gt.__version===void 0||Tt===!0,It=pt.dataReady,Kt=z(E,At);if(E.isDepthTexture)qt=A(E.format===El,E.type),wt&&(j?i.texStorage2D(o.TEXTURE_2D,1,qt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,qt,At.width,At.height,0,zt,ie,null));else if(E.isDataTexture)if(pe.length>0){j&&wt&&i.texStorage2D(o.TEXTURE_2D,Kt,qt,pe[0].width,pe[0].height);for(let bt=0,yt=pe.length;bt<yt;bt++)Vt=pe[bt],j?It&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Vt.width,Vt.height,zt,ie,Vt.data):i.texImage2D(o.TEXTURE_2D,bt,qt,Vt.width,Vt.height,0,zt,ie,Vt.data);E.generateMipmaps=!1}else j?(wt&&i.texStorage2D(o.TEXTURE_2D,Kt,qt,At.width,At.height),It&&Y(E,At,zt,ie)):i.texImage2D(o.TEXTURE_2D,0,qt,At.width,At.height,0,zt,ie,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){j&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Kt,qt,pe[0].width,pe[0].height,At.depth);for(let bt=0,yt=pe.length;bt<yt;bt++)if(Vt=pe[bt],E.format!==Li)if(zt!==null)if(j){if(It)if(E.layerUpdates.size>0){const ee=ox(Vt.width,Vt.height,E.format,E.type);for(const he of E.layerUpdates){const Xe=Vt.data.subarray(he*ee/Vt.data.BYTES_PER_ELEMENT,(he+1)*ee/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,he,Vt.width,Vt.height,1,zt,Xe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Vt.width,Vt.height,At.depth,zt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,qt,Vt.width,Vt.height,At.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?It&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Vt.width,Vt.height,At.depth,zt,ie,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,qt,Vt.width,Vt.height,At.depth,0,zt,ie,Vt.data)}else{j&&wt&&i.texStorage2D(o.TEXTURE_2D,Kt,qt,pe[0].width,pe[0].height);for(let bt=0,yt=pe.length;bt<yt;bt++)Vt=pe[bt],E.format!==Li?zt!==null?j?It&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Vt.width,Vt.height,zt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?It&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Vt.width,Vt.height,zt,ie,Vt.data):i.texImage2D(o.TEXTURE_2D,bt,qt,Vt.width,Vt.height,0,zt,ie,Vt.data)}else if(E.isDataArrayTexture)if(j){if(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Kt,qt,At.width,At.height,At.depth),It)if(E.layerUpdates.size>0){const bt=ox(At.width,At.height,E.format,E.type);for(const yt of E.layerUpdates){const ee=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,zt,ie,ee)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,ie,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,qt,At.width,At.height,At.depth,0,zt,ie,At.data);else if(E.isData3DTexture)j?(wt&&i.texStorage3D(o.TEXTURE_3D,Kt,qt,At.width,At.height,At.depth),It&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,ie,At.data)):i.texImage3D(o.TEXTURE_3D,0,qt,At.width,At.height,At.depth,0,zt,ie,At.data);else if(E.isFramebufferTexture){if(wt)if(j)i.texStorage2D(o.TEXTURE_2D,Kt,qt,At.width,At.height);else{let bt=At.width,yt=At.height;for(let ee=0;ee<Kt;ee++)i.texImage2D(o.TEXTURE_2D,ee,qt,bt,yt,0,zt,ie,null),bt>>=1,yt>>=1}}else if(pe.length>0){if(j&&wt){const bt=fe(pe[0]);i.texStorage2D(o.TEXTURE_2D,Kt,qt,bt.width,bt.height)}for(let bt=0,yt=pe.length;bt<yt;bt++)Vt=pe[bt],j?It&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,zt,ie,Vt):i.texImage2D(o.TEXTURE_2D,bt,qt,zt,ie,Vt);E.generateMipmaps=!1}else if(j){if(wt){const bt=fe(At);i.texStorage2D(o.TEXTURE_2D,Kt,qt,bt.width,bt.height)}It&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,ie,At)}else i.texImage2D(o.TEXTURE_2D,0,qt,zt,ie,At);M(E)&&x(mt),Gt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Z(O,E,tt){if(E.image.length!==6)return;const mt=Et(O,E),Tt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+tt);const pt=s.get(Tt);if(Tt.version!==pt.__version||mt===!0){i.activeTexture(o.TEXTURE0+tt);const Gt=Oe.getPrimaries(Oe.workingColorSpace),Dt=E.colorSpace===sr?null:Oe.getPrimaries(E.colorSpace),Jt=E.colorSpace===sr||Gt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);const ne=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,zt=[];for(let yt=0;yt<6;yt++)!ne&&!At?zt[yt]=R(E.image[yt],!0,l.maxCubemapSize):zt[yt]=At?E.image[yt].image:E.image[yt],zt[yt]=re(E,zt[yt]);const ie=zt[0],qt=f.convert(E.format,E.colorSpace),Vt=f.convert(E.type),pe=w(E.internalFormat,qt,Vt,E.colorSpace),j=E.isVideoTexture!==!0,wt=pt.__version===void 0||mt===!0,It=Tt.dataReady;let Kt=z(E,ie);Ut(o.TEXTURE_CUBE_MAP,E);let bt;if(ne){j&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,pe,ie.width,ie.height);for(let yt=0;yt<6;yt++){bt=zt[yt].mipmaps;for(let ee=0;ee<bt.length;ee++){const he=bt[ee];E.format!==Li?qt!==null?j?It&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,0,0,he.width,he.height,qt,he.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?It&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,0,0,he.width,he.height,qt,Vt,he.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,pe,he.width,he.height,0,qt,Vt,he.data)}}}else{if(bt=E.mipmaps,j&&wt){bt.length>0&&Kt++;const yt=fe(zt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,pe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){j?It&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,zt[yt].width,zt[yt].height,qt,Vt,zt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pe,zt[yt].width,zt[yt].height,0,qt,Vt,zt[yt].data);for(let ee=0;ee<bt.length;ee++){const Xe=bt[ee].image[yt].image;j?It&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,0,0,Xe.width,Xe.height,qt,Vt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,pe,Xe.width,Xe.height,0,qt,Vt,Xe.data)}}else{j?It&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,qt,Vt,zt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pe,qt,Vt,zt[yt]);for(let ee=0;ee<bt.length;ee++){const he=bt[ee];j?It&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,0,0,qt,Vt,he.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,pe,qt,Vt,he.image[yt])}}}M(E)&&x(o.TEXTURE_CUBE_MAP),pt.__version=Tt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Mt(O,E,tt,mt,Tt,pt){const Gt=f.convert(tt.format,tt.colorSpace),Dt=f.convert(tt.type),Jt=w(tt.internalFormat,Gt,Dt,tt.colorSpace),ne=s.get(E),At=s.get(tt);if(At.__renderTarget=E,!ne.__hasExternalTextures){const zt=Math.max(1,E.width>>pt),ie=Math.max(1,E.height>>pt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,pt,Jt,zt,ie,E.depth,0,Gt,Dt,null):i.texImage2D(Tt,pt,Jt,zt,ie,0,Gt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,Tt,At.__webglTexture,0,ae(E)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,Tt,At.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,E,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const mt=E.depthTexture,Tt=mt&&mt.isDepthTexture?mt.type:null,pt=A(E.stencilBuffer,Tt),Gt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=ae(E);Ht(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,E.width,E.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,pt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,O)}else{const mt=E.textures;for(let Tt=0;Tt<mt.length;Tt++){const pt=mt[Tt],Gt=f.convert(pt.format,pt.colorSpace),Dt=f.convert(pt.type),Jt=w(pt.internalFormat,Gt,Dt,pt.colorSpace),ne=ae(E);tt&&Ht(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Jt,E.width,E.height):Ht(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ne,Jt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Jt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),at(E.depthTexture,0);const Tt=mt.__webglTexture,pt=ae(E);if(E.depthTexture.format===Ml)Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0);else if(E.depthTexture.format===El)Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function xt(O){const E=s.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const mt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const Tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",Tt)};mt.addEventListener("dispose",Tt),E.__depthDisposeCallback=Tt}E.__boundDepthTexture=mt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=O.texture.mipmaps;mt&&mt.length>0?Ct(E.__webglFramebuffer[0],O):Ct(E.__webglFramebuffer,O)}else if(tt){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),Nt(E.__webglDepthbuffer[mt],O,!1);else{const Tt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,pt)}}else{const mt=O.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Nt(E.__webglDepthbuffer,O,!1);else{const Tt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(O,E,tt){const mt=s.get(O);E!==void 0&&Mt(mt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&xt(O)}function H(O){const E=O.texture,tt=s.get(O),mt=s.get(E);O.addEventListener("dispose",B);const Tt=O.textures,pt=O.isWebGLCubeRenderTarget===!0,Gt=Tt.length>1;if(Gt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,d.memory.textures++),pt){tt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer[Dt]=[];for(let Jt=0;Jt<E.mipmaps.length;Jt++)tt.__webglFramebuffer[Dt][Jt]=o.createFramebuffer()}else tt.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)tt.__webglFramebuffer[Dt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let Dt=0,Jt=Tt.length;Dt<Jt;Dt++){const ne=s.get(Tt[Dt]);ne.__webglTexture===void 0&&(ne.__webglTexture=o.createTexture(),d.memory.textures++)}if(O.samples>0&&Ht(O)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Tt.length;Dt++){const Jt=Tt[Dt];tt.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt]);const ne=f.convert(Jt.format,Jt.colorSpace),At=f.convert(Jt.type),zt=w(Jt.internalFormat,ne,At,Jt.colorSpace,O.isXRRenderTarget===!0),ie=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,zt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(tt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Ut(o.TEXTURE_CUBE_MAP,E);for(let Dt=0;Dt<6;Dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Jt=0;Jt<E.mipmaps.length;Jt++)Mt(tt.__webglFramebuffer[Dt][Jt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt);else Mt(tt.__webglFramebuffer[Dt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(E)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Gt){for(let Dt=0,Jt=Tt.length;Dt<Jt;Dt++){const ne=Tt[Dt],At=s.get(ne);let zt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(zt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,At.__webglTexture),Ut(zt,ne),Mt(tt.__webglFramebuffer,O,ne,o.COLOR_ATTACHMENT0+Dt,zt,0),M(ne)&&x(zt)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Dt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,mt.__webglTexture),Ut(Dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Jt=0;Jt<E.mipmaps.length;Jt++)Mt(tt.__webglFramebuffer[Jt],O,E,o.COLOR_ATTACHMENT0,Dt,Jt);else Mt(tt.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,Dt,0);M(E)&&x(Dt),i.unbindTexture()}O.depthBuffer&&xt(O)}function Ee(O){const E=O.textures;for(let tt=0,mt=E.length;tt<mt;tt++){const Tt=E[tt];if(M(Tt)){const pt=N(O),Gt=s.get(Tt).__webglTexture;i.bindTexture(pt,Gt),x(pt),i.unbindTexture()}}}const Yt=[],Qt=[];function Lt(O){if(O.samples>0){if(Ht(O)===!1){const E=O.textures,tt=O.width,mt=O.height;let Tt=o.COLOR_BUFFER_BIT;const pt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(O),Dt=E.length>1;if(Dt)for(let ne=0;ne<E.length;ne++)i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);const Jt=O.texture.mipmaps;Jt&&Jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let ne=0;ne<E.length;ne++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[ne]);const At=s.get(E[ne]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,Tt,o.NEAREST),g===!0&&(Yt.length=0,Qt.length=0,Yt.push(o.COLOR_ATTACHMENT0+ne),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Yt.push(pt),Qt.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Yt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let ne=0;ne<E.length;ne++){i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[ne]);const At=s.get(E[ne]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&g){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ae(O){return Math.min(l.maxSamples,O.samples)}function Ht(O){const E=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(O){const E=d.render.frame;v.get(O)!==E&&(v.set(O,E),O.update())}function re(O,E){const tt=O.colorSpace,mt=O.format,Tt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==co&&tt!==sr&&(Oe.getTransfer(tt)===qe?(mt!==Li||Tt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),E}function fe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=ut,this.resetTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=V,this.setTexture3D=ct,this.setTextureCube=W,this.rebindTextures=Ft,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ht}function o3(o,e){function i(s,l=sr){let f;const d=Oe.getTransfer(l);if(s===Ma)return o.UNSIGNED_BYTE;if(s===im)return o.UNSIGNED_SHORT_4_4_4_4;if(s===am)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ty)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ey)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Jx)return o.BYTE;if(s===$x)return o.SHORT;if(s===yl)return o.UNSIGNED_SHORT;if(s===nm)return o.INT;if(s===Jr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Rl)return o.HALF_FLOAT;if(s===ny)return o.ALPHA;if(s===iy)return o.RGB;if(s===Li)return o.RGBA;if(s===Ml)return o.DEPTH_COMPONENT;if(s===El)return o.DEPTH_STENCIL;if(s===rm)return o.RED;if(s===sm)return o.RED_INTEGER;if(s===ay)return o.RG;if(s===om)return o.RG_INTEGER;if(s===lm)return o.RGBA_INTEGER;if(s===Tu||s===bu||s===Au||s===Ru)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Tu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Tu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Au)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ru)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_p||s===xp||s===yp||s===Sp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===_p)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Mp||s===Ep||s===Tp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Mp||s===Ep)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp||s===Pp||s===Ip||s===Bp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Pp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ip)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Fp||s===Hp||s===Gp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Fp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Hp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Gp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Vp||s===kp||s===Xp||s===jp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Vp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===kp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===jp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Sl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const l3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c3=`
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

}`;class u3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new _y(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Qi({vertexShader:l3,fragmentShader:c3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new ho(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f3 extends fo{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",g=1,m=null,v=null,p=null,y=null,S=null,b=null;const R=typeof XRWebGLBinding<"u",M=new u3,x={},N=i.getContextAttributes();let w=null,A=null;const z=[],I=[],B=new He;let q=null;const U=new Di;U.viewport=new Ye;const C=new Di;C.viewport=new Ye;const G=[U,C],it=new Nb;let ut=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=z[X];return Z===void 0&&(Z=new Yh,z[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=z[X];return Z===void 0&&(Z=new Yh,z[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=z[X];return Z===void 0&&(Z=new Yh,z[X]=Z),Z.getHandSpace()};function at(X){const Z=I.indexOf(X.inputSource);if(Z===-1)return;const Mt=z[Z];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,m||d),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",ct);for(let X=0;X<z.length;X++){const Z=I[X];Z!==null&&(I[X]=null,z[X].disconnect(Z))}ut=null,ot=null,M.reset();for(const X in x)delete x[X];e.setRenderTarget(w),S=null,y=null,p=null,l=null,A=null,Y.stop(),s.isPresenting=!1,e.setPixelRatio(q),e.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){f=X,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(X){m=X},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(w=e.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",V),l.addEventListener("inputsourceschange",ct),N.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(B),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Nt=null,Ct=null;N.depth&&(Ct=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=N.stencil?El:Ml,Nt=N.stencil?Sl:Jr);const xt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(xt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new $r(y.textureWidth,y.textureHeight,{format:Li,type:Ma,depthTexture:new vy(y.textureWidth,y.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Mt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new $r(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await l.requestReferenceSpace(h),Y.setContext(l),Y.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ct(X){for(let Z=0;Z<X.removed.length;Z++){const Mt=X.removed[Z],Nt=I.indexOf(Mt);Nt>=0&&(I[Nt]=null,z[Nt].disconnect(Mt))}for(let Z=0;Z<X.added.length;Z++){const Mt=X.added[Z];let Nt=I.indexOf(Mt);if(Nt===-1){for(let xt=0;xt<z.length;xt++)if(xt>=I.length){I.push(Mt),Nt=xt;break}else if(I[xt]===null){I[xt]=Mt,Nt=xt;break}if(Nt===-1)break}const Ct=z[Nt];Ct&&Ct.connect(Mt)}}const W=new lt,_t=new lt;function St(X,Z,Mt){W.setFromMatrixPosition(Z.matrixWorld),_t.setFromMatrixPosition(Mt.matrixWorld);const Nt=W.distanceTo(_t),Ct=Z.projectionMatrix.elements,xt=Mt.projectionMatrix.elements,Ft=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),Ee=(Ct[9]+1)/Ct[5],Yt=(Ct[9]-1)/Ct[5],Qt=(Ct[8]-1)/Ct[0],Lt=(xt[8]+1)/xt[0],ae=Ft*Qt,Ht=Ft*Lt,Ot=Nt/(-Qt+Lt),re=Ot*-Qt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(Ot),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ct[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const fe=Ft+Ot,O=H+Ot,E=ae-re,tt=Ht+(Nt-re),mt=Ee*H/O*fe,Tt=Yt*H/O*fe;X.projectionMatrix.makePerspective(E,tt,mt,Tt,fe,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ft(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let Z=X.near,Mt=X.far;M.texture!==null&&(M.depthNear>0&&(Z=M.depthNear),M.depthFar>0&&(Mt=M.depthFar)),it.near=C.near=U.near=Z,it.far=C.far=U.far=Mt,(ut!==it.near||ot!==it.far)&&(l.updateRenderState({depthNear:it.near,depthFar:it.far}),ut=it.near,ot=it.far),it.layers.mask=X.layers.mask|6,U.layers.mask=it.layers.mask&3,C.layers.mask=it.layers.mask&5;const Nt=X.parent,Ct=it.cameras;ft(it,Nt);for(let xt=0;xt<Ct.length;xt++)ft(Ct[xt],Nt);Ct.length===2?St(it,U,C):it.projectionMatrix.copy(U.projectionMatrix),Ut(X,it,Nt)};function Ut(X,Z,Mt){Mt===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qp*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(X){g=X,y!==null&&(y.fixedFoveation=X),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=X)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(it)},this.getCameraTexture=function(X){return x[X]};let Et=null;function L(X,Z){if(v=Z.getViewerPose(m||d),b=Z,v!==null){const Mt=v.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Nt=!1;Mt.length!==it.cameras.length&&(it.cameras.length=0,Nt=!0);for(let H=0;H<Mt.length;H++){const Ee=Mt[H];let Yt=null;if(S!==null)Yt=S.getViewport(Ee);else{const Lt=p.getViewSubImage(y,Ee);Yt=Lt.viewport,H===0&&(e.setRenderTargetTextures(A,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(A))}let Qt=G[H];Qt===void 0&&(Qt=new Di,Qt.layers.enable(H),Qt.viewport=new Ye,G[H]=Qt),Qt.matrix.fromArray(Ee.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ee.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),H===0&&(it.matrix.copy(Qt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),Nt===!0&&it.cameras.push(Qt)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const H=p.getDepthInformation(Mt[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Ct&&Ct.includes("camera-access")&&R){e.state.unbindTexture(),p=s.getBinding();for(let H=0;H<Mt.length;H++){const Ee=Mt[H].camera;if(Ee){let Yt=x[Ee];Yt||(Yt=new _y,x[Ee]=Yt);const Qt=p.getCameraImage(Ee);Yt.sourceTexture=Qt}}}}for(let Mt=0;Mt<z.length;Mt++){const Nt=I[Mt],Ct=z[Mt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,Z,m||d)}Et&&Et(X,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),b=null}const Y=new yy;Y.setAnimationLoop(L),this.setAnimationLoop=function(X){Et=X},this.dispose=function(){}}}const Vr=new Ea,d3=new vn;function h3(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,hy(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,N,w,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(M,x):x.isMeshToonMaterial?(f(M,x),p(M,x)):x.isMeshPhongMaterial?(f(M,x),v(M,x)):x.isMeshStandardMaterial?(f(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,A)):x.isMeshMatcapMaterial?(f(M,x),b(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),R(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?g(M,x,N,w):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Wn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Wn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const N=e.get(x),w=N.envMap,A=N.envMapRotation;w&&(M.envMap.value=w,Vr.copy(A),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),M.envMapRotation.value.setFromMatrix4(d3.makeRotationFromEuler(Vr)),M.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,N,w){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*N,M.scale.value=w*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,N){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const N=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function p3(o,e,i,s){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(N,w){const A=w.program;s.uniformBlockBinding(N,A)}function m(N,w){let A=l[N.id];A===void 0&&(b(N),A=v(N),l[N.id]=A,N.addEventListener("dispose",M));const z=w.program;s.updateUBOMapping(N,z);const I=e.render.frame;f[N.id]!==I&&(y(N),f[N.id]=I)}function v(N){const w=p();N.__bindingPointIndex=w;const A=o.createBuffer(),z=N.__size,I=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,z,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,A),A}function p(){for(let N=0;N<h;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const w=l[N.id],A=N.uniforms,z=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let I=0,B=A.length;I<B;I++){const q=Array.isArray(A[I])?A[I]:[A[I]];for(let U=0,C=q.length;U<C;U++){const G=q[U];if(S(G,I,U,z)===!0){const it=G.__offset,ut=Array.isArray(G.value)?G.value:[G.value];let ot=0;for(let at=0;at<ut.length;at++){const V=ut[at],ct=R(V);typeof V=="number"||typeof V=="boolean"?(G.__data[0]=V,o.bufferSubData(o.UNIFORM_BUFFER,it+ot,G.__data)):V.isMatrix3?(G.__data[0]=V.elements[0],G.__data[1]=V.elements[1],G.__data[2]=V.elements[2],G.__data[3]=0,G.__data[4]=V.elements[3],G.__data[5]=V.elements[4],G.__data[6]=V.elements[5],G.__data[7]=0,G.__data[8]=V.elements[6],G.__data[9]=V.elements[7],G.__data[10]=V.elements[8],G.__data[11]=0):(V.toArray(G.__data,ot),ot+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(N,w,A,z){const I=N.value,B=w+"_"+A;if(z[B]===void 0)return typeof I=="number"||typeof I=="boolean"?z[B]=I:z[B]=I.clone(),!0;{const q=z[B];if(typeof I=="number"||typeof I=="boolean"){if(q!==I)return z[B]=I,!0}else if(q.equals(I)===!1)return q.copy(I),!0}return!1}function b(N){const w=N.uniforms;let A=0;const z=16;for(let B=0,q=w.length;B<q;B++){const U=Array.isArray(w[B])?w[B]:[w[B]];for(let C=0,G=U.length;C<G;C++){const it=U[C],ut=Array.isArray(it.value)?it.value:[it.value];for(let ot=0,at=ut.length;ot<at;ot++){const V=ut[ot],ct=R(V),W=A%z,_t=W%ct.boundary,St=W+_t;A+=_t,St!==0&&z-St<ct.storage&&(A+=z-St),it.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=A,A+=ct.storage}}}const I=A%z;return I>0&&(A+=z-I),N.__size=A,N.__cache={},this}function R(N){const w={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(w.boundary=4,w.storage=4):N.isVector2?(w.boundary=8,w.storage=8):N.isVector3||N.isColor?(w.boundary=16,w.storage=12):N.isVector4?(w.boundary=16,w.storage=16):N.isMatrix3?(w.boundary=48,w.storage=48):N.isMatrix4?(w.boundary=64,w.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),w}function M(N){const w=N.target;w.removeEventListener("dispose",M);const A=d.indexOf(w.__bindingPointIndex);d.splice(A,1),o.deleteBuffer(l[w.id]),delete l[w.id],delete f[w.id]}function x(){for(const N in l)o.deleteBuffer(l[N]);d=[],l={},f={}}return{bind:g,update:m,dispose:x}}class m3{constructor(e={}){const{canvas:i=ZT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const b=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const N=[],w=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let z=!1;this._outputColorSpace=xi;let I=0,B=0,q=null,U=-1,C=null;const G=new Ye,it=new Ye;let ut=null;const ot=new We(0);let at=0,V=i.width,ct=i.height,W=1,_t=null,St=null;const ft=new Ye(0,0,V,ct),Ut=new Ye(0,0,V,ct);let Et=!1;const L=new gy;let Y=!1,X=!1;const Z=new vn,Mt=new lt,Nt=new Ye,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Ft(){return q===null?W:1}let H=s;function Ee(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${em}`),i.addEventListener("webglcontextlost",It,!1),i.addEventListener("webglcontextrestored",Kt,!1),i.addEventListener("webglcontextcreationerror",bt,!1),H===null){const $="webgl2";if(H=Ee($,D),H===null)throw Ee($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Yt,Qt,Lt,ae,Ht,Ot,re,fe,O,E,tt,mt,Tt,pt,Gt,Dt,Jt,ne,At,zt,ie,qt,Vt,pe;function j(){Yt=new bR(H),Yt.init(),qt=new o3(H,Yt),Qt=new _R(H,Yt,e,qt),Lt=new r3(H,Yt),Qt.reversedDepthBuffer&&y&&Lt.buffers.depth.setReversed(!0),ae=new CR(H),Ht=new qC,Ot=new s3(H,Yt,Lt,Ht,Qt,qt,ae),re=new yR(A),fe=new TR(A),O=new Ob(H),Vt=new gR(H,O),E=new AR(H,O,ae,Vt),tt=new DR(H,E,O,ae),At=new wR(H,Qt,Ot),Dt=new xR(Ht),mt=new jC(A,re,fe,Yt,Qt,Vt,Dt),Tt=new h3(A,Ht),pt=new WC,Gt=new t3(Yt),ne=new mR(A,re,fe,Lt,tt,S,g),Jt=new i3(A,tt,Qt),pe=new p3(H,ae,Qt,Lt),zt=new vR(H,Yt,ae),ie=new RR(H,Yt,ae),ae.programs=mt.programs,A.capabilities=Qt,A.extensions=Yt,A.properties=Ht,A.renderLists=pt,A.shadowMap=Jt,A.state=Lt,A.info=ae}j();const wt=new f3(A,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=Yt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Yt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(D){D!==void 0&&(W=D,this.setSize(V,ct,!1))},this.getSize=function(D){return D.set(V,ct)},this.setSize=function(D,$,dt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=D,ct=$,i.width=Math.floor(D*W),i.height=Math.floor($*W),dt===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(V*W,ct*W).floor()},this.setDrawingBufferSize=function(D,$,dt){V=D,ct=$,W=dt,i.width=Math.floor(D*dt),i.height=Math.floor($*dt),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(ft)},this.setViewport=function(D,$,dt,ht){D.isVector4?ft.set(D.x,D.y,D.z,D.w):ft.set(D,$,dt,ht),Lt.viewport(G.copy(ft).multiplyScalar(W).round())},this.getScissor=function(D){return D.copy(Ut)},this.setScissor=function(D,$,dt,ht){D.isVector4?Ut.set(D.x,D.y,D.z,D.w):Ut.set(D,$,dt,ht),Lt.scissor(it.copy(Ut).multiplyScalar(W).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(D){Lt.setScissorTest(Et=D)},this.setOpaqueSort=function(D){_t=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,dt=!0){let ht=0;if(D){let et=!1;if(q!==null){const Rt=q.texture.format;et=Rt===lm||Rt===om||Rt===sm}if(et){const Rt=q.texture.type,kt=Rt===Ma||Rt===Jr||Rt===yl||Rt===Sl||Rt===im||Rt===am,jt=ne.getClearColor(),Pt=ne.getClearAlpha(),$t=jt.r,ce=jt.g,oe=jt.b;kt?(b[0]=$t,b[1]=ce,b[2]=oe,b[3]=Pt,H.clearBufferuiv(H.COLOR,0,b)):(R[0]=$t,R[1]=ce,R[2]=oe,R[3]=Pt,H.clearBufferiv(H.COLOR,0,R))}else ht|=H.COLOR_BUFFER_BIT}$&&(ht|=H.DEPTH_BUFFER_BIT),dt&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",It,!1),i.removeEventListener("webglcontextrestored",Kt,!1),i.removeEventListener("webglcontextcreationerror",bt,!1),ne.dispose(),pt.dispose(),Gt.dispose(),Ht.dispose(),re.dispose(),fe.dispose(),tt.dispose(),Vt.dispose(),pe.dispose(),mt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pn),wt.removeEventListener("sessionend",Dn),Ji.stop()};function It(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=ae.autoReset,$=Jt.enabled,dt=Jt.autoUpdate,ht=Jt.needsUpdate,et=Jt.type;j(),ae.autoReset=D,Jt.enabled=$,Jt.autoUpdate=dt,Jt.needsUpdate=ht,Jt.type=et}function bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){const $=D.target;$.removeEventListener("dispose",yt),ee($)}function ee(D){he(D),Ht.remove(D)}function he(D){const $=Ht.get(D).programs;$!==void 0&&($.forEach(function(dt){mt.releaseProgram(dt)}),D.isShaderMaterial&&mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,dt,ht,et,Rt){$===null&&($=Ct);const kt=et.isMesh&&et.matrixWorld.determinant()<0,jt=Ll(D,$,dt,ht,et);Lt.setMaterial(ht,kt);let Pt=dt.index,$t=1;if(ht.wireframe===!0){if(Pt=E.getWireframeAttribute(dt),Pt===void 0)return;$t=2}const ce=dt.drawRange,oe=dt.attributes.position;let Me=ce.start*$t,Be=(ce.start+ce.count)*$t;Rt!==null&&(Me=Math.max(Me,Rt.start*$t),Be=Math.min(Be,(Rt.start+Rt.count)*$t)),Pt!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Pt.count)):oe!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,oe.count));const $e=Be-Me;if($e<0||$e===1/0)return;Vt.setup(et,ht,jt,dt,Pt);let ze,Ue=zt;if(Pt!==null&&(ze=O.get(Pt),Ue=ie,Ue.setIndex(ze)),et.isMesh)ht.wireframe===!0?(Lt.setLineWidth(ht.wireframeLinewidth*Ft()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(et.isLine){let le=ht.linewidth;le===void 0&&(le=1),Lt.setLineWidth(le*Ft()),et.isLineSegments?Ue.setMode(H.LINES):et.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else et.isPoints?Ue.setMode(H.POINTS):et.isSprite&&Ue.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)bl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const le=et._multiDrawStarts,Pe=et._multiDrawCounts,ye=et._multiDrawCount,mn=Pt?O.get(Pt).bytesPerElement:1,Zn=Ht.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<ye;Ne++)Zn.setValue(H,"_gl_DrawID",Ne),Ue.render(le[Ne]/mn,Pe[Ne])}else if(et.isInstancedMesh)Ue.renderInstances(Me,$e,et.count);else if(dt.isInstancedBufferGeometry){const le=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Pe=Math.min(dt.instanceCount,le);Ue.renderInstances(Me,$e,Pe)}else Ue.render(Me,$e)};function Xe(D,$,dt){D.transparent===!0&&D.side===Wi&&D.forceSinglePass===!1?(D.side=Wn,D.needsUpdate=!0,li(D,$,dt),D.side=ur,D.needsUpdate=!0,li(D,$,dt),D.side=Wi):li(D,$,dt)}this.compile=function(D,$,dt=null){dt===null&&(dt=D),x=Gt.get(dt),x.init($),w.push(x),dt.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),D!==dt&&D.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),x.setupLights();const ht=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){const jt=Rt[kt];Xe(jt,dt,et),ht.add(jt)}else Xe(Rt,dt,et),ht.add(Rt)}),x=w.pop(),ht},this.compileAsync=function(D,$,dt=null){const ht=this.compile(D,$,dt);return new Promise(et=>{function Rt(){if(ht.forEach(function(kt){Ht.get(kt).currentProgram.isReady()&&ht.delete(kt)}),ht.size===0){et(D);return}setTimeout(Rt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ae=null;function en(D){Ae&&Ae(D)}function pn(){Ji.stop()}function Dn(){Ji.start()}const Ji=new yy;Ji.setAnimationLoop(en),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(D){Ae=D,wt.setAnimationLoop(D),D===null?Ji.stop():Ji.start()},wt.addEventListener("sessionstart",pn),wt.addEventListener("sessionend",Dn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera($),$=wt.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,$,q),x=Gt.get(D,w.length),x.init($),w.push(x),Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L.setFromProjectionMatrix(Z,Zi,$.reversedDepth),X=this.localClippingEnabled,Y=Dt.init(this.clippingPlanes,X),M=pt.get(D,N.length),M.init(),N.push(M),wt.enabled===!0&&wt.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&mo(Rt,$,-1/0,A.sortObjects)}mo(D,$,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(_t,St),xt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,xt&&ne.addToRenderList(M,D),this.info.render.frame++,Y===!0&&Dt.beginShadows();const dt=x.state.shadowsArray;Jt.render(dt,D,$),Y===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,et=M.transmissive;if(x.setupLights(),$.isArrayCamera){const Rt=$.cameras;if(et.length>0)for(let kt=0,jt=Rt.length;kt<jt;kt++){const Pt=Rt[kt];hr(ht,et,D,Pt)}xt&&ne.render(D);for(let kt=0,jt=Rt.length;kt<jt;kt++){const Pt=Rt[kt];Nl(M,D,Pt,Pt.viewport)}}else et.length>0&&hr(ht,et,D,$),xt&&ne.render(D),Nl(M,D,$);q!==null&&B===0&&(Ot.updateMultisampleRenderTarget(q),Ot.updateRenderTargetMipmap(q)),D.isScene===!0&&D.onAfterRender(A,D,$),Vt.resetDefaultState(),U=-1,C=null,w.pop(),w.length>0?(x=w[w.length-1],Y===!0&&Dt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function mo(D,$,dt,ht){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)dt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||L.intersectsSprite(D)){ht&&Nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Z);const kt=tt.update(D),jt=D.material;jt.visible&&M.push(D,kt,jt,dt,Nt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||L.intersectsObject(D))){const kt=tt.update(D),jt=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Nt.copy(D.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Nt.copy(kt.boundingSphere.center)),Nt.applyMatrix4(D.matrixWorld).applyMatrix4(Z)),Array.isArray(jt)){const Pt=kt.groups;for(let $t=0,ce=Pt.length;$t<ce;$t++){const oe=Pt[$t],Me=jt[oe.materialIndex];Me&&Me.visible&&M.push(D,kt,Me,dt,Nt.z,oe)}}else jt.visible&&M.push(D,kt,jt,dt,Nt.z,null)}}const Rt=D.children;for(let kt=0,jt=Rt.length;kt<jt;kt++)mo(Rt[kt],$,dt,ht)}function Nl(D,$,dt,ht){const et=D.opaque,Rt=D.transmissive,kt=D.transparent;x.setupLightsView(dt),Y===!0&&Dt.setGlobalState(A.clippingPlanes,dt),ht&&Lt.viewport(G.copy(ht)),et.length>0&&$i(et,$,dt),Rt.length>0&&$i(Rt,$,dt),kt.length>0&&$i(kt,$,dt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function hr(D,$,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ht.id]===void 0&&(x.state.transmissionRenderTarget[ht.id]=new $r(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Rl:Ma,minFilter:Zr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Rt=x.state.transmissionRenderTarget[ht.id],kt=ht.viewport||G;Rt.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);const jt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),$t=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(ot),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),xt&&ne.render(dt);const ce=A.toneMapping;A.toneMapping=cr;const oe=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),x.setupLightsView(ht),Y===!0&&Dt.setGlobalState(A.clippingPlanes,ht),$i(D,dt,ht),Ot.updateMultisampleRenderTarget(Rt),Ot.updateRenderTargetMipmap(Rt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,$e=$.length;Be<$e;Be++){const ze=$[Be],Ue=ze.object,le=ze.geometry,Pe=ze.material,ye=ze.group;if(Pe.side===Wi&&Ue.layers.test(ht.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,pr(Ue,dt,ht,le,Pe,ye),Pe.side=mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(Ot.updateMultisampleRenderTarget(Rt),Ot.updateRenderTargetMipmap(Rt))}A.setRenderTarget(jt,Pt,$t),A.setClearColor(ot,at),oe!==void 0&&(ht.viewport=oe),A.toneMapping=ce}function $i(D,$,dt){const ht=$.isScene===!0?$.overrideMaterial:null;for(let et=0,Rt=D.length;et<Rt;et++){const kt=D[et],jt=kt.object,Pt=kt.geometry,$t=kt.group;let ce=kt.material;ce.allowOverride===!0&&ht!==null&&(ce=ht),jt.layers.test(dt.layers)&&pr(jt,$,dt,Pt,ce,$t)}}function pr(D,$,dt,ht,et,Rt){D.onBeforeRender(A,$,dt,ht,et,Rt),D.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(A,$,dt,ht,D,Rt),et.transparent===!0&&et.side===Wi&&et.forceSinglePass===!1?(et.side=Wn,et.needsUpdate=!0,A.renderBufferDirect(dt,$,ht,et,D,Rt),et.side=ur,et.needsUpdate=!0,A.renderBufferDirect(dt,$,ht,et,D,Rt),et.side=Wi):A.renderBufferDirect(dt,$,ht,et,D,Rt),D.onAfterRender(A,$,dt,ht,et,Rt)}function li(D,$,dt){$.isScene!==!0&&($=Ct);const ht=Ht.get(D),et=x.state.lights,Rt=x.state.shadowsArray,kt=et.state.version,jt=mt.getParameters(D,et.state,Rt,$,dt),Pt=mt.getProgramCacheKey(jt);let $t=ht.programs;ht.environment=D.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(D.isMeshStandardMaterial?fe:re).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",yt),$t=new Map,ht.programs=$t);let ce=$t.get(Pt);if(ce!==void 0){if(ht.currentProgram===ce&&ht.lightsStateVersion===kt)return Ta(D,jt),ce}else jt.uniforms=mt.getUniforms(D),D.onBeforeCompile(jt,A),ce=mt.acquireProgram(jt,Pt),$t.set(Pt,ce),ht.uniforms=jt.uniforms;const oe=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(oe.clippingPlanes=Dt.uniform),Ta(D,jt),ht.needsLights=Ol(D),ht.lightsStateVersion=kt,ht.needsLights&&(oe.ambientLightColor.value=et.state.ambient,oe.lightProbe.value=et.state.probe,oe.directionalLights.value=et.state.directional,oe.directionalLightShadows.value=et.state.directionalShadow,oe.spotLights.value=et.state.spot,oe.spotLightShadows.value=et.state.spotShadow,oe.rectAreaLights.value=et.state.rectArea,oe.ltc_1.value=et.state.rectAreaLTC1,oe.ltc_2.value=et.state.rectAreaLTC2,oe.pointLights.value=et.state.point,oe.pointLightShadows.value=et.state.pointShadow,oe.hemisphereLights.value=et.state.hemi,oe.directionalShadowMap.value=et.state.directionalShadowMap,oe.directionalShadowMatrix.value=et.state.directionalShadowMatrix,oe.spotShadowMap.value=et.state.spotShadowMap,oe.spotLightMatrix.value=et.state.spotLightMatrix,oe.spotLightMap.value=et.state.spotLightMap,oe.pointShadowMap.value=et.state.pointShadowMap,oe.pointShadowMatrix.value=et.state.pointShadowMatrix),ht.currentProgram=ce,ht.uniformsList=null,ce}function mr(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Cu.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Ta(D,$){const dt=Ht.get(D);dt.outputColorSpace=$.outputColorSpace,dt.batching=$.batching,dt.batchingColor=$.batchingColor,dt.instancing=$.instancing,dt.instancingColor=$.instancingColor,dt.instancingMorph=$.instancingMorph,dt.skinning=$.skinning,dt.morphTargets=$.morphTargets,dt.morphNormals=$.morphNormals,dt.morphColors=$.morphColors,dt.morphTargetsCount=$.morphTargetsCount,dt.numClippingPlanes=$.numClippingPlanes,dt.numIntersection=$.numClipIntersection,dt.vertexAlphas=$.vertexAlphas,dt.vertexTangents=$.vertexTangents,dt.toneMapping=$.toneMapping}function Ll(D,$,dt,ht,et){$.isScene!==!0&&($=Ct),Ot.resetTextureUnits();const Rt=$.fog,kt=ht.isMeshStandardMaterial?$.environment:null,jt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:co,Pt=(ht.isMeshStandardMaterial?fe:re).get(ht.envMap||kt),$t=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ce=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),oe=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Be=!!dt.morphAttributes.color;let $e=cr;ht.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&($e=A.toneMapping);const ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,le=Ht.get(ht),Pe=x.state.lights;if(Y===!0&&(X===!0||D!==C)){const an=D===C&&ht.id===U;Dt.setState(ht,D,an)}let ye=!1;ht.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Pe.state.version||le.outputColorSpace!==jt||et.isBatchedMesh&&le.batching===!1||!et.isBatchedMesh&&le.batching===!0||et.isBatchedMesh&&le.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&le.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&le.instancing===!1||!et.isInstancedMesh&&le.instancing===!0||et.isSkinnedMesh&&le.skinning===!1||!et.isSkinnedMesh&&le.skinning===!0||et.isInstancedMesh&&le.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&le.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&le.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&le.instancingMorph===!1&&et.morphTexture!==null||le.envMap!==Pt||ht.fog===!0&&le.fog!==Rt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Dt.numPlanes||le.numIntersection!==Dt.numIntersection)||le.vertexAlphas!==$t||le.vertexTangents!==ce||le.morphTargets!==oe||le.morphNormals!==Me||le.morphColors!==Be||le.toneMapping!==$e||le.morphTargetsCount!==Ue)&&(ye=!0):(ye=!0,le.__version=ht.version);let mn=le.currentProgram;ye===!0&&(mn=li(ht,$,et));let Zn=!1,Ne=!1,ba=!1;const Ke=mn.getUniforms(),Pn=le.uniforms;if(Lt.useProgram(mn.program)&&(Zn=!0,Ne=!0,ba=!0),ht.id!==U&&(U=ht.id,Ne=!0),Zn||C!==D){Lt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ke.setValue(H,"projectionMatrix",D.projectionMatrix),Ke.setValue(H,"viewMatrix",D.matrixWorldInverse);const Un=Ke.map.cameraPosition;Un!==void 0&&Un.setValue(H,Mt.setFromMatrixPosition(D.matrixWorld)),Qt.logarithmicDepthBuffer&&Ke.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ke.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,Ne=!0,ba=!0)}if(et.isSkinnedMesh){Ke.setOptional(H,et,"bindMatrix"),Ke.setOptional(H,et,"bindMatrixInverse");const an=et.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ke.setValue(H,"boneTexture",an.boneTexture,Ot))}et.isBatchedMesh&&(Ke.setOptional(H,et,"batchingTexture"),Ke.setValue(H,"batchingTexture",et._matricesTexture,Ot),Ke.setOptional(H,et,"batchingIdTexture"),Ke.setValue(H,"batchingIdTexture",et._indirectTexture,Ot),Ke.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&Ke.setValue(H,"batchingColorTexture",et._colorsTexture,Ot));const ln=dt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&At.update(et,dt,mn),(Ne||le.receiveShadow!==et.receiveShadow)&&(le.receiveShadow=et.receiveShadow,Ke.setValue(H,"receiveShadow",et.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Pn.envMap.value=Pt,Pn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(Pn.envMapIntensity.value=$.environmentIntensity),Ne&&(Ke.setValue(H,"toneMappingExposure",A.toneMappingExposure),le.needsLights&&Xu(Pn,ba),Rt&&ht.fog===!0&&Tt.refreshFogUniforms(Pn,Rt),Tt.refreshMaterialUniforms(Pn,ht,W,ct,x.state.transmissionRenderTarget[D.id]),Cu.upload(H,mr(le),Pn,Ot)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Cu.upload(H,mr(le),Pn,Ot),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ke.setValue(H,"center",et.center),Ke.setValue(H,"modelViewMatrix",et.modelViewMatrix),Ke.setValue(H,"normalMatrix",et.normalMatrix),Ke.setValue(H,"modelMatrix",et.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const an=ht.uniformsGroups;for(let Un=0,es=an.length;Un<es;Un++){const zi=an[Un];pe.update(zi,mn),pe.bind(zi,mn)}}return mn}function Xu(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Ol(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(D,$,dt){const ht=Ht.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Ht.get(D.texture).__webglTexture=$,Ht.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const dt=Ht.get(D);dt.__webglFramebuffer=$,dt.__useDefaultFramebuffer=$===void 0};const go=H.createFramebuffer();this.setRenderTarget=function(D,$=0,dt=0){q=D,I=$,B=dt;let ht=!0,et=null,Rt=!1,kt=!1;if(D){const Pt=Ht.get(D);if(Pt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Pt.__webglFramebuffer===void 0)Ot.setupRenderTarget(D);else if(Pt.__hasExternalTextures)Ot.rebindTextures(D,Ht.get(D.texture).__webglTexture,Ht.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const oe=D.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&Ht.has(oe)&&(D.width!==oe.image.width||D.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(D)}}const $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(kt=!0);const ce=Ht.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?et=ce[$][dt]:et=ce[$],Rt=!0):D.samples>0&&Ot.useMultisampledRTT(D)===!1?et=Ht.get(D).__webglMultisampledFramebuffer:Array.isArray(ce)?et=ce[dt]:et=ce,G.copy(D.viewport),it.copy(D.scissor),ut=D.scissorTest}else G.copy(ft).multiplyScalar(W).floor(),it.copy(Ut).multiplyScalar(W).floor(),ut=Et;if(dt!==0&&(et=go),Lt.bindFramebuffer(H.FRAMEBUFFER,et)&&ht&&Lt.drawBuffers(D,et),Lt.viewport(G),Lt.scissor(it),Lt.setScissorTest(ut),Rt){const Pt=Ht.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pt.__webglTexture,dt)}else if(kt){const Pt=$;for(let $t=0;$t<D.textures.length;$t++){const ce=Ht.get(D.textures[$t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+$t,ce.__webglTexture,dt,Pt)}}else if(D!==null&&dt!==0){const Pt=Ht.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,dt)}U=-1},this.readRenderTargetPixels=function(D,$,dt,ht,et,Rt,kt,jt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ht.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Pt){Lt.bindFramebuffer(H.FRAMEBUFFER,Pt);try{const $t=D.textures[jt],ce=$t.format,oe=$t.type;if(!Qt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ht&&dt>=0&&dt<=D.height-et&&(D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+jt),H.readPixels($,dt,ht,et,qt.convert(ce),qt.convert(oe),Rt))}finally{const $t=q!==null?Ht.get(q).__webglFramebuffer:null;Lt.bindFramebuffer(H.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(D,$,dt,ht,et,Rt,kt,jt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ht.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Pt)if($>=0&&$<=D.width-ht&&dt>=0&&dt<=D.height-et){Lt.bindFramebuffer(H.FRAMEBUFFER,Pt);const $t=D.textures[jt],ce=$t.format,oe=$t.type;if(!Qt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+jt),H.readPixels($,dt,ht,et,qt.convert(ce),qt.convert(oe),0);const Be=q!==null?Ht.get(q).__webglFramebuffer:null;Lt.bindFramebuffer(H.FRAMEBUFFER,Be);const $e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await KT(H,$e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer(Me),H.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,dt=0){const ht=Math.pow(2,-dt),et=Math.floor(D.image.width*ht),Rt=Math.floor(D.image.height*ht),kt=$!==null?$.x:0,jt=$!==null?$.y:0;Ot.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,dt,0,0,kt,jt,et,Rt),Lt.unbindTexture()};const gr=H.createFramebuffer(),ju=H.createFramebuffer();this.copyTextureToTexture=function(D,$,dt=null,ht=null,et=0,Rt=null){Rt===null&&(et!==0?(bl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=et,et=0):Rt=0);let kt,jt,Pt,$t,ce,oe,Me,Be,$e;const ze=D.isCompressedTexture?D.mipmaps[Rt]:D.image;if(dt!==null)kt=dt.max.x-dt.min.x,jt=dt.max.y-dt.min.y,Pt=dt.isBox3?dt.max.z-dt.min.z:1,$t=dt.min.x,ce=dt.min.y,oe=dt.isBox3?dt.min.z:0;else{const ln=Math.pow(2,-et);kt=Math.floor(ze.width*ln),jt=Math.floor(ze.height*ln),D.isDataArrayTexture?Pt=ze.depth:D.isData3DTexture?Pt=Math.floor(ze.depth*ln):Pt=1,$t=0,ce=0,oe=0}ht!==null?(Me=ht.x,Be=ht.y,$e=ht.z):(Me=0,Be=0,$e=0);const Ue=qt.convert($.format),le=qt.convert($.type);let Pe;$.isData3DTexture?(Ot.setTexture3D($,0),Pe=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ot.setTexture2DArray($,0),Pe=H.TEXTURE_2D_ARRAY):(Ot.setTexture2D($,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),ba=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,$t),H.pixelStorei(H.UNPACK_SKIP_ROWS,ce),H.pixelStorei(H.UNPACK_SKIP_IMAGES,oe);const Ke=D.isDataArrayTexture||D.isData3DTexture,Pn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const ln=Ht.get(D),an=Ht.get($),Un=Ht.get(ln.__renderTarget),es=Ht.get(an.__renderTarget);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let zi=0;zi<Pt;zi++)Ke&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get(D).__webglTexture,et,oe+zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,Rt,$e+zi)),H.blitFramebuffer($t,ce,kt,jt,Me,Be,kt,jt,H.DEPTH_BUFFER_BIT,H.NEAREST);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||Ht.has(D)){const ln=Ht.get(D),an=Ht.get($);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,gr),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ju);for(let Un=0;Un<Pt;Un++)Ke?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,et,oe+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,et),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Rt,$e+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Rt),et!==0?H.blitFramebuffer($t,ce,kt,jt,Me,Be,kt,jt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(Pe,Rt,Me,Be,$e+Un,$t,ce,kt,jt):H.copyTexSubImage2D(Pe,Rt,Me,Be,$t,ce,kt,jt);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Pe,Rt,Me,Be,$e,kt,jt,Pt,Ue,le,ze.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,Rt,Me,Be,$e,kt,jt,Pt,Ue,ze.data):H.texSubImage3D(Pe,Rt,Me,Be,$e,kt,jt,Pt,Ue,le,ze):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Be,kt,jt,Ue,le,ze.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,Me,Be,ze.width,ze.height,Ue,ze.data):H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Be,kt,jt,Ue,le,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ba),Rt===0&&$.generateMipmaps&&H.generateMipmap(Pe),Lt.unbindTexture()},this.initRenderTarget=function(D){Ht.get(D).__webglFramebuffer===void 0&&Ot.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ot.setTextureCube(D,0):D.isData3DTexture?Ot.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ot.setTexture2DArray(D,0):Ot.setTexture2D(D,0),Lt.unbindTexture()},this.resetState=function(){I=0,B=0,q=null,Lt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Wp=6371.0088;function fr(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function g3(o,e=1){const i=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(i)+(Math.log(s)-Math.log(i))*fr((2400-o)/1750))}const wi=120,v3=3.55;function Nx(o,e){const i=Math.ceil(wi*e),s=Array.from({length:2*i+1},(d,h)=>(1-((h-i)/i)**2)**3),l=s.reduce((d,h)=>d+h),f=o.length-1;return o.map((d,h)=>{let g=0;for(let m=0;m<s.length;m++)g+=s[m]*o[Math.max(0,Math.min(f,h+m-i))];return g/l})}const by=o=>Math.min(1,o*.22);function _3(o,e,i,s,l){if(!o.length)return()=>e;const f=Math.ceil(l*wi),d=Math.log(e),h=new Float64Array(f+1),g=new Float64Array(f+1).fill(1/0),m=s/o.reduce((x,N)=>x+N.weight,0);let v=0;for(const x of o){const N=v;v+=x.weight*m;const w=Math.log(g3(x.length,i));for(let A=Math.round(N*wi);A<Math.round(v*wi);A++){h[A]=w;const z=(A/wi-N)/(v-N);g[A]=w+.45+1.1*(2*z-1)**2}}h.fill(h[Math.round(s*wi)-1],Math.round(s*wi));const p=Nx(h,.49),y=by(s);for(let x=0;x<=f;x++){const N=x/wi,w=fr(N/y),A=fr((l-N)/(l-s));p[x]=Math.min(p[x],g[x]),p[x]=d+(p[x]-d)*w*A}const S=.34,b=Math.ceil(S*wi);p.fill(d,0,b+1),p.fill(d,f-b);const R=v3/wi;for(let x=b;x<=f-b;x++){const N=R*Math.min(x-b,f-b-x);p[x]=Math.max(p[x],d-N)}for(let x=1;x<=f;x++)p[x]=Math.min(p[x],p[x-1]+R);for(let x=f-1;x>=0;x--)p[x]=Math.min(p[x],p[x+1]+R);const M=Nx(p,S);return x=>{if(x<=0||x>=l)return e;const N=x*wi,w=Math.floor(N);return Math.exp(M[w]+(N-w)*(M[w+1]-M[w]))}}function Lx(o,e){const i=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+i)}const no={left:-123.48,top:39.16,width:2.32,height:2.56},dl={left:-122.5,top:37.84,width:.16,height:.16},hm=[{key:"bay",outer:no,photo:"bay.webp",left:-122.86,top:38.12,width:.84,height:.84},{key:"kii",photo:"kii.jpg",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",photo:"alishan.jpg",left:120.11,top:23.99,width:.94,height:1.35}];function Al(o,e,i,s=0){return i>=o.left-s&&i<=o.left+o.width+s&&e<=o.top+s&&e>=o.top-o.height-s}function Ox(o,e,i=.6){return hm.find(s=>Al(s.outer??s,o,e,i))}const pm=2450,Ay=[{file:"great-lakes.webp",left:-90,top:52,width:19,height:27},{file:"east-asia.webp",left:111,top:42,width:34,height:28}],Ry=[{file:"erie.webp",left:-83,top:43,width:4,height:3},{file:"taiwan.webp",left:119,top:26,width:4,height:4},{file:"kansai.webp",left:133,top:36,width:4,height:3}];function x3(o){const e=(i,s)=>fr(Math.log(i/o)/Math.log(i/s));return{overview:e(pm,820),area:e(1750,290),detail:e(270,42)}}function y3(o,e){const i=(s,l,f)=>e.some((d,h)=>d<=l&&(Al(s,o[h][0],o[h][1],f)||Al(s,o[h+1][0],o[h+1][1],f)));return[...Ay.filter(s=>i(s,900,1)),...Ry.filter(s=>i(s,520,.6))]}function S3(o,e,i,s){for(const l of o){const f=Math.abs((i-l.left-l.width/2+540)%360-180)-l.width/2,d=Math.abs(e-l.top+l.height/2)-l.height/2,h=Math.max(0,f,d);if(h<s)return{layer:l,opacity:fr(1-h/s)}}}const M3="© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium",np=180/Math.PI,Cy="./terrain/";async function Iu(o){const e=await new xy().loadAsync(Cy+o);return e.flipY=!1,e.anisotropy=2,e}async function E3(o){const e=hm.find(S=>S.key===o),i=new Image;i.src=Cy+o+".png",await i.decode();const s=i.naturalWidth,l=i.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=l;const d=f.getContext("2d");d.drawImage(i,0,0);const h=d.getImageData(0,0,s,l).data,g=new Uint8Array(s*l);for(let S=0;S<g.length;S++)g[S]=h[4*S];f.width=f.height=1;const m=new Mb(g,s,l,rm);m.magFilter=m.minFilter=Ni,o==="world"&&(m.wrapS=xl),m.needsUpdate=!0;const v=new Ye(-180,90,360,180);!e&&o!=="world"&&v.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;e&&(v.set(e.left,e.top,e.width,e.height),p=await Iu(e.photo).catch(()=>{}));const y=o==="bay"?await Iu("bay-wide.webp").catch(()=>{}):void 0;return{samples:g,width:s,height:l,map:m,bounds:v,photo:p,wide:y}}function ip(o,e,i,s=0){const{width:l,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-i)/d.w,v=d.z===360?1:fr(Math.min(g,1-g,m,1-m)*12);if(!v)return s;const p=g*l-.5,y=Math.max(0,Math.min(f-1,m*f-.5)),S=Math.floor(p),b=Math.floor(y),R=(S+l)%l,M=(S+1)%l,x=b*l,N=Math.min(b+1,f-1)*l,w=p-S,A=y-b,z=(h[x+R]*(1-w)+h[x+M]*w)*(1-A)+(h[N+R]*(1-w)+h[N+M]*w)*A;return s+(z*z/7290-s)*v}const wy=`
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
`,T3=wy+`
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
}`,b3=wy+`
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
}`;function A3(o,e){const i=new Map,s=new Map;let l=new Set;const f=new Map,d=new my,h=new Vu,g=new ho(2,2,320,320),m={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},overviewMap:{value:o},areaMap:{value:o},overviewBox:{value:new Ye},areaBox:{value:new Ye},overviewWeight:{value:0},areaWeight:{value:0},detailWeight:{value:0},detail:{value:o},aerial:{value:o},wide:{value:o},hasWide:{value:!1},hasDetail:{value:!1},wideBox:{value:new Ye(no.left,no.top,no.width,no.height)},aerialBox:{value:new Ye(dl.left,dl.top,dl.width,dl.height)},aerialMix:{value:0},tileBox:{value:new Ye},regionBox:{value:new Ye},east:{value:new lt},north:{value:new lt},front:{value:new lt},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},v=new Qi({uniforms:m,vertexShader:T3,fragmentShader:b3,side:Wi}),p=new Oi(g,v);p.frustumCulled=!1,d.add(p);let y=!1;function S(N){N.map.dispose(),N.photo?.dispose(),N.aerial?.dispose(),N.wide?.dispose()}function b(N){if(!i.has(N)){if(!f.has(N)){const w=E3(N).then(A=>{if(y){S(A);return}if(e.initTexture(A.map),A.photo&&e.initTexture(A.photo),A.wide&&e.initTexture(A.wide),i.set(N,A),i.size>9+hm.length){const z=[...i.keys()].find(I=>/^\d+$/.test(I));S(i.get(z)),i.delete(z)}}).catch(()=>{console.warn("Terrain layer unavailable",N)}).finally(()=>f.delete(N));f.set(N,w)}return f.get(N)}}function R(N){if(!(!l.has(N)||s.has(N)))return f.has(N)||f.set(N,Iu(N).then(w=>{y||!l.has(N)?w.dispose():(e.initTexture(w),s.set(N,w))}).catch(()=>console.warn("Regional imagery unavailable",N)).finally(()=>f.delete(N))),f.get(N)}async function M(N,w){const A=new Set,z=new Set;let I=!1;for(let C=0;C<w.length;C++)if(!(w[C]>900))for(const{place:[,,G,it]}of N.slice(C,C+2)){const ut=Ox(G,it);ut&&(ut.key!=="bay"||w[C]<240&&Al(no,G,it))&&z.add(ut.key),w[C]<24&&Al(dl,G,it,.05)&&(I=!0),A.size<8&&A.add(Lx(G,it))}const B=y3(N.map(({place:C})=>[C[2],C[3]]),w);l=new Set(B.map(C=>C.file));for(const[C,G]of s)l.has(C)||(G.dispose(),s.delete(C));if(!A.size)return;const q=[...["world",...z,...A].map(C=>()=>b(C)),...B.map(({file:C})=>()=>R(C))];for(let C=0;C<q.length;C+=2)await Promise.all(q.slice(C,C+2).map(G=>G()));const U=i.get("bay");U&&I&&!U.aerial&&(f.has("sf")||f.set("sf",Iu("sf.webp").then(C=>{if(y)return C.dispose();e.initTexture(C),U.aerial=C}).catch(()=>console.warn("Aerial imagery unavailable")).finally(()=>f.delete("sf"))),await f.get("sf"))}function x(N,w,A,z,I,B,q){const U=i.get("world"),C=Math.min(z.x,z.y),G=Math.max(z.x,z.y),it=C*2*Wp;if(!U||it>=pm)return null;const ut=i.get(Lx(I,B))||U,ot=Ox(I,B,Math.max(.6,G*np*2.7)),at=i.get(ot?.key||"")||U,V=x3(it),ct=at.wide?1:V.detail,W=(xt,Ft)=>{let H=ip(U,xt,Ft);return ut!==U&&(H=ip(ut,xt,Ft,H)),at!==U&&ct>0&&(H+=(ip(at,xt,Ft,H)-H)*ct),H},_t=fr(Math.log(1650/it)/Math.log(1650/145)),St=q?_t*.74:0,ft=q?_t*Math.min(7,1.26+it*.027)/Wp:0,Ut=it/1300,Et=(2*W(B,I)+W(B+Ut,I)+W(B-Ut,I)+W(B,I+Ut)+W(B,I-Ut))/6,L=q?_t/(G*5.5):0,Y=m;Y.east.value.copy(w),Y.north.value.copy(A),Y.front.value.copy(N),Y.extent.value.copy(z),Y.worldDEM.value=U.map,Y.tileDEM.value=ut.map,Y.regionDEM.value=at.map,Y.tileBox.value.copy(ut.bounds),Y.regionBox.value.copy(at.bounds);function X(xt,Ft,H,Ee){const Yt=S3(xt,I,B,Ft),Qt=Yt&&s.get(Yt.layer.file);if(Ee.value=Qt||o,!Yt||!Qt)return 0;const{left:Lt,top:ae,width:Ht,height:Ot}=Yt.layer;return H.set(Lt,ae,Ht,Ot),Yt.opacity}Y.overviewWeight.value=X(Ay,14,Y.overviewBox.value,Y.overviewMap)*V.overview,Y.areaWeight.value=X(Ry,4.5,Y.areaBox.value,Y.areaMap)*V.area,Y.detailWeight.value=ct,Y.detail.value=at.photo||o,Y.hasWide.value=!!at.wide,Y.hasDetail.value=!!at.photo,Y.wide.value=at.wide||o,Y.aerial.value=at.aerial||o,Y.aerialMix.value=at.aerial?fr((32-it)/19):0,Y.strength.value=ft,Y.tilt.value=St,Y.datum.value=Et,Y.perspective.value=L,Y.depthScale.value=5*G,Y.blend.value=_t,e.render(d,h);const Z=Math.cos(St),Mt=Math.sin(St),Nt=xt=>W(Math.atan2(xt.x,xt.z)*np,Math.asin(Math.max(-1,Math.min(1,xt.y/xt.length())))*np);return{height:Nt,project:(xt,Ft,H,Ee)=>{const Yt=xt.length(),Lt=((Ee??Nt(xt))-Et)*ft+Math.max(0,Yt-1)*_t,ae=1/Math.max(.35,1-(-H*Mt+Lt*Z)*L);return{x:Ft*ae,y:(H*Z+Lt*Mt)*ae}}}}return{prepare:M,render:x,dispose(){y=!0,s.forEach(N=>N.dispose()),s.clear(),i.forEach(S),i.clear(),g.dispose(),v.dispose()}}}const Dy={ratio:"9:16",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},R3=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,jr={lon:0,lat:0,zoom:1},or=Math.PI/180,dr=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function Zp(o){return o=dr(o),o*o*(3-2*o)}function Kr(o,e){const i=Math.cos(o*or);return new lt(i*Math.sin(e*or),Math.sin(o*or),i*Math.cos(e*or))}const C3=o=>Kr(o[2],o[3]);function rr(o,e,i){const s=new lt().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new lt(1,0,0):new lt(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*dr(i))}function Uy(o,e){let i=0,s=o.length;for(;i+1<s;){const l=i+s>>1;o[l]<=e?i=l:s=l}return i}function w3(o,e){const i=jx(o,e),s=o.map(m=>C3(m.place));let l=s.reduce((m,v)=>m.add(v),new lt).normalize();l.length()<.5&&(l=s[0]||Kr(24,-22)),s.length>1&&l.dot(s[0])<.18&&(l=rr(s[0],s[1],.5));let f=Math.max(0,...s.map(m=>l.angleTo(m)));for(const m of o)if(m.mode==="Drive"&&m.road)for(const[v,p]of m.road.points)f=Math.max(f,l.angleTo(Kr(v,p)));const d=s.length>1&&f<.22&&f>0,h=d?Math.min(1450,.51/f):1;if(s.length>1&&!d){const m=rr(s[0],s[1],.5),v=rr(l,m,.51),p=Kr(Math.asin(dr(v.y,-1,1))/or*.61,Math.atan2(v.x,v.z)/or);p.dot(s[0])>.2&&p.dot(s[1])>.2&&(l=p)}return{legs:o.slice(1).map((m,v)=>{const p=s[v],y=s[v+1],S=tm(o[v],m),b=m.mode==="Flight"?Math.min(.2,S/36e3):0,R=m.mode==="Drive"?m.road:void 0,M=R?R.at.map(z=>z/S):Array.from({length:97},(z,I)=>I/96),x=z=>rr(p,y,z).multiplyScalar(1+b*Math.sin(Math.PI*z)),N=R?R.points.map(([z,I])=>Kr(z,I)):M.map(x),w=R?z=>{if(z<=0)return p.clone();if(z>=1)return y.clone();const I=Uy(M,z);return rr(N[I],N[I+1],(z-M[I])/(M[I+1]-M[I]))}:x;return{a:p,b:y,length:S,path:w,samples:N,ground:R?w:z=>rr(p,y,z),fractions:M,dest:m,weight:i.frames[v]}}),points:s,center:l,overviewZoom:h,stops:o,total:Xx(o),timing:i}}function Kp(o,e,i){let s=dr(e,0,i)*30+1e-8,l=0;for(;l<o.legs.length-1&&s>=o.legs[l].weight;)s-=o.legs[l++].weight;const f=o.legs[l],d=f?dr(s/f.weight):0;return{index:l,leg:f,t:Zp(d)*.7+d*.3}}function D3(o,e,i,s){const{center:l,legs:f,overviewZoom:d}=o,h=_3(f,d,e,i,s),g=by(i);return m=>{if(!f.length||m<=0||m>=s)return{aim:l,zoom:d};const v=h(m),p=new lt;for(let w=-8;w<=8;w++){const A=dr(m+w*.034,0,i),{leg:z,t:I}=Kp(o,A,i),B=(1-(w/9)**2)**3;p.addScaledVector(z.ground(I),B)}p.normalize();const{leg:y,t:S}=Kp(o,m,i),b=y.ground(S),R=b.angleTo(p)*v/.52,M=rr(b,p,R<1e-6?1:Math.tanh(R)/R),N=(1-Zp(m/g)*Zp((s-m)/(s-i)))*Math.min(1,d/v);return{aim:rr(M,l,N),zoom:v}}}const U3={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      gl_FragColor=vec4(mix(ground,col,smoothstep(${pm.toFixed(1)},4650.,span)),1.);
    }`};function N3(o,e,i,s,l){o.save(),o.translate(e,i),o.rotate(s),o.scale(l/60,l/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ar(o,e,i,s,l,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+l+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=l*.36,o.shadowOffsetY=l*.08,o.fillText(e,i,s,f),o.restore()}function L3(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const O3=L3();async function z3(){const o=new m3({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=S=>new xy().loadAsync("./"+S),[i,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);i.wrapS=s.wrapS=xl,i.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const l=A3(i,o),f={earth:{value:i},cloud:{value:s},east:{value:new lt},north:{value:new lt},front:{value:new lt},extent:{value:new He}},d=new my,h=new Vu,g=new ho(2,2),m=new Qi({...U3,uniforms:f}),v=new Oi(g,m);v.frustumCulled=!1,d.add(v);let p;function y(S,b,R,M,x=!1,N=jr){const w=S.getContext("2d",{alpha:!1}),A=S.width,z=S.height,I=A/2,B=z/2,{stops:q,legs:U,points:C}=b,{end:G,duration:it}=b.timing,ut=Kp(b,M,it),{index:ot,leg:at}=ut,V=x?.46:ut.t;(!p||p.route!==b||p.detail!==R.detail||p.end!==G)&&(p={route:b,detail:R.detail,end:G,sample:D3(b,R.detail,it,G)});const{aim:ct,zoom:W}=p.sample(x?0:M),_t=Math.atan2(ct.x,ct.z)/or+N.lon,St=dr(Math.asin(dr(ct.y,-1,1))/or+N.lat,-89.98,89.98),ft=f.front.value.copy(Kr(St,_t)),Ut=f.east.value.copy(Kr(0,_t+90)),Et=f.north.value.crossVectors(ft,Ut).normalize(),Y=x&&R.ratio==="16:9"?Math.min(A*.89,z*.835):Math.min(A,z),X=Y/600,Z=Y*(A<z?.434:.459)*W*N.zoom;if(f.extent.value.set(I/Z,B/Z),(o.domElement.width!==A||o.domElement.height!==z)&&o.setSize(A,z,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");S.dataset.zoom=String(W);const Mt=l.render(ft,Ut,Et,f.extent.value,St,_t,R.terrain);Mt||o.render(d,h);const Nt=(Ot,re)=>{const fe=Ot.dot(Ut),O=Ot.dot(Et),E=Ot.dot(ft);if(Mt&&E>0&&Math.abs(fe)<4*f.extent.value.x&&Math.abs(O)<4*f.extent.value.y){const tt=Mt.project(Ot,fe,O,re);return{x:I+Z*tt.x,y:B-Z*tt.y,z:E}}return{x:I+Z*fe,y:B-Z*O,z:E}};if(w.drawImage(o.domElement,0,0,A,z),w.save(),W<3)for(const[Ot,re,fe,O]of O3){const E=Ot*A,tt=re*z;if((E-I)**2+(tt-B)**2<Z*Z*1.01)continue;w.fillStyle=O>.6?"#d4ecff":"#a0c9ff",w.globalAlpha=.16+O*.62;const mt=X*(.35+fe*1.2);w.fillRect(E,tt,mt,mt)}w.restore();const Ct=M>=G&&R.summary&&!x,xt=x||M>=it,Ft=R.color,H=Mt?C.map(Mt.height):[],Ee=(Ot,re,fe)=>Nt(Ot,Mt&&U[re].dest.mode==="Flight"?H[re]*(1-fe)+H[re+1]*fe:void 0),Yt=at?Ee(at.path(V),ot,V):null;w.lineJoin="round",w.lineCap="round";for(let Ot=0;Ot<U.length;Ot++){const re=U[Ot];if(!xt&&Ot>ot)break;w.save(),w.globalAlpha=xt||Ot===ot?1:.74,w.beginPath();let fe=!1;const O=!xt&&Ot===ot?Uy(re.fractions,V):re.samples.length-1;if(W>10&&Math.min(ft.angleTo(re.a),ft.angleTo(re.b))>re.length/Wp+5*Math.max(f.extent.value.x,f.extent.value.y)){w.restore();continue}for(let E=0;E<=O;E++){const tt=Ee(re.samples[E],Ot,re.fractions[E]);if(tt.z<0){fe=!1;continue}fe?w.lineTo(tt.x,tt.y):w.moveTo(tt.x,tt.y),fe=!0}O<re.samples.length-1&&Yt&&fe&&Yt.z>0&&w.lineTo(Yt.x,Yt.y),re.dest.mode==="Hike"&&w.setLineDash([3*X,5*X]),w.strokeStyle="rgba(6,10,25,.6)",w.lineWidth=4.8*X,w.stroke(),w.strokeStyle=Ft,w.shadowColor=Ft,w.shadowBlur=6*X,w.lineWidth=3.1*X,w.stroke(),w.restore()}const Qt=C.map(Ot=>Nt(Ot)),Lt=[],ae=new Set,Ht=Array.from(C.keys()).reverse();xt||Ht.sort((Ot,re)=>Math.abs(Ot-ot-1)-Math.abs(re-ot-1));for(const Ot of Ht){const{x:re,y:fe,z:O}=Qt[Ot];if(O<0||!xt&&Ot>ot+1||re<0||fe<0||re>A||fe>z||(w.save(),w.shadowBlur=6*X,w.shadowColor="#04112c",w.beginPath(),w.arc(re,fe,6*X,0,Math.PI*2),w.fillStyle=Ft,w.fill(),w.lineWidth=2.6*X,w.strokeStyle="#fff",w.stroke(),w.restore(),!R.labels||Ct||!xt&&Ot<ot||Lt.length>=10))continue;const E=Eh(q[Ot].place),tt=q[Ot].place,mt=[E,tt[2],tt[3]].join("|");if(ae.has(mt))continue;const Tt=(A<z?23:18)*X;w.font="700 "+Tt+"px Inter, sans-serif";const pt=Math.min(w.measureText(E).width/2,A*.18)+9*X,Gt=Tt*.87,Dt=re<I?-1:1,Jt=[[Dt*(pt+7*X),0],[0,-Gt-12*X],[0,Gt+12*X],[-Dt*(pt+7*X),0]];for(const[ne,At]of Jt){const zt=re+ne,ie=fe+At;if(!(zt<pt+X*5||zt>A-pt-X*5||ie<Gt||ie>z-Gt)&&!Lt.some(qt=>Math.abs(zt-qt.x)<pt+qt.dx&&Math.abs(ie-qt.y)<Gt+qt.dy)&&!Qt.some(qt=>qt.z>=0&&Math.abs(zt-qt.x)<pt+4*X&&Math.abs(ie-qt.y)<Gt)){ae.add(mt),Lt.push({x:zt,y:ie,dx:pt,dy:Gt}),w.save(),w.fillStyle="rgba(6,16,35,.84)",w.beginPath(),w.roundRect(zt-pt,ie-Gt,2*pt,2*Gt,8*X),w.fill(),w.restore(),ar(w,E,zt,ie,Tt,2*pt-14*X);break}}}if(Yt&&at&&Yt.z>0&&(!xt||x)){const Ot=Ee(at.path(Math.min(1,V+.005)),ot,Math.min(1,V+.005)),re=Ee(at.path(Math.max(0,V-.005)),ot,Math.max(0,V-.005)),fe=Math.atan2(Ot.y-re.y,Ot.x-re.x);at.dest.mode==="Flight"?N3(w,Yt.x,Yt.y,fe,X*53):ar(w,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[at.dest.mode],Yt.x,Yt.y,X*40,X*60)}if(at&&!x&&R.caption&&!xt){const Ot=w.createLinearGradient(0,0,0,z);Ot.addColorStop(0,"#0108197d"),Ot.addColorStop(.19,"#01081900"),Ot.addColorStop(.7,"#01081900"),Ot.addColorStop(1,"#010819a6"),w.fillStyle=Ot,w.fillRect(0,0,A,z);const re=kx(at.dest.date,!0);re&&ar(w,re.toUpperCase(),I,z*.072,X*16,A*.8),ar(w,Eh(q[ot].place)+"  →  "+Eh(at.dest.place),I,z*.86,X*26,A*.9),ar(w,at.dest.mode+"   ·   "+Nu(at.length*V)+" km",I,z*.916,X*17,A*.86)}Ct&&(w.fillStyle="rgba(4,12,29,.50)",w.fillRect(0,0,A,z),ar(w,R.title||"My journey",I,B-45*X,X*47,A*.86),ar(w,Nu(b.total)+" km",I,B+17*X,X*31,A*.85),ar(w,q.length+" stops    ·    "+U.length+" legs",I,B+62*X,X*20,A*.8))}return{draw:y,prepare(S){return l.prepare(S.stops,S.legs.map(b=>b.length))},dispose(){l.dispose(),g.dispose(),m.dispose(),i.dispose(),s.dispose(),o.dispose()}}}function P3({stops:o,config:e,setConfig:i,onReady:s,blocked:l,planning:f}){const d=Zt.useRef(null),h=Zt.useRef(null),[g,m]=Zt.useState(),[v,p]=Zt.useState(""),[[y,S],b]=Zt.useState([0,0]),[R,M]=Zt.useState(!1),[x,N]=Zt.useState(!1),[w,A]=Zt.useState(0),[z,I]=Zt.useState(!0),[B,q]=Zt.useState(jr),[U,C]=Zt.useState(""),[G,it]=Zt.useState(),ut=Zt.useRef(null),ot=Zt.useMemo(()=>w3(o,{seconds:e.seconds,summary:e.summary}),[o,e.seconds,e.summary]),at=R3(e),{seconds:V}=e,ct=!!g&&o.length>=2&&!l&&!f&&G===ot;Zt.useEffect(()=>{if(!g)return;let ft=!0;return g.prepare(ot).then(()=>{ft&&it(ot)}),()=>{ft=!1}},[g,ot]),Zt.useEffect(()=>{let ft=!0,Ut;return z3().then(Et=>{ft?(m(Et),s(Et),Ut=Et):Et.dispose()}).catch(()=>p("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{ft=!1,Ut?.dispose()}},[]),Zt.useEffect(()=>{const ft=h.current,Ut=new ResizeObserver(()=>{const{width:Et,height:L}=ft.getBoundingClientRect(),Y=Et<620?96:126,X=Math.min(Et-16,(L-Y)*at),Z=Math.max(80,Math.round(X));b(z&&at>1?[Math.round(Et),Math.round(L)]:[Z,Math.round(Z/at)])});return Ut.observe(ft),()=>Ut.disconnect()},[at,z]),Zt.useEffect(()=>{N(!1),I(!0),q(jr),A(0)},[ot,V]),Zt.useEffect(()=>{l&&(N(!1),C(""))},[l]),Zt.useEffect(()=>{if(!g||!d.current||!y||l)return;const ft=d.current,Ut=Math.min(2,devicePixelRatio,1920/y,1920/S),Et=Math.round(y*Ut),L=Math.round(S*Ut);(ft.width!==Et||ft.height!==L)&&(ft.width=Et,ft.height=L);try{g.draw(ft,ot,e,w,z,B)}catch(Y){p(Y.message)}},[g,ot,y,S,e,w,z,B,l,G]),Zt.useEffect(()=>{if(!x)return;let ft=0;const Ut=performance.now()-w*1e3,Et=L=>{const Y=Math.min(V,(L-Ut)/1e3);A(Y),Y>=V?N(!1):ft=requestAnimationFrame(Et)};return ft=requestAnimationFrame(Et),()=>cancelAnimationFrame(ft)},[x,V]);function W(){ct&&(x||(w>=V&&A(0),I(!1),q(jr)),N(!x))}Zt.useEffect(()=>{function ft(Et){Et.key==="Escape"&&(U?C(""):M(!1)),Et.code==="Space"&&Et.target===document.body&&ct&&!document.querySelector("dialog[open]")&&(Et.preventDefault(),W())}const Ut=Et=>{Et.target.closest(".tools")||C("")};return document.addEventListener("keydown",ft),document.addEventListener("pointerdown",Ut),()=>{document.removeEventListener("keydown",ft),document.removeEventListener("pointerdown",Ut)}});function _t(ft){C(U===ft?"":ft)}function St(ft){i({...e,...ft}),C("")}return P.jsxs("section",{ref:h,className:"stage "+(at<1?"vertical ":"")+(R?"expanded":""),"aria-label":"Video preview",children:[P.jsxs("div",{className:"tools",children:[P.jsxs("div",{className:"pop",children:[P.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":U==="ratio",onClick:()=>_t("ratio"),children:[at===1?P.jsx(jE,{}):at>1?P.jsx(UE,{}):P.jsx(LE,{}),e.ratio,P.jsx(wu,{})]}),U==="ratio"&&P.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((ft,Ut)=>P.jsxs("button",{onClick:()=>St({ratio:ft}),children:[["Landscape","Portrait","Square"][Ut]," ",ft," ",e.ratio===ft&&P.jsx(ml,{})]},ft))})]}),P.jsxs("div",{className:"pop",children:[P.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":U==="duration",onClick:()=>_t("duration"),children:[P.jsx(eE,{}),V===60?"1 min":V+"s",P.jsx(wu,{})]}),U==="duration"&&P.jsx("div",{className:"dropdown durations",children:QE.map(ft=>P.jsxs("button",{"aria-label":ft+" seconds","aria-pressed":V===ft,onClick:()=>St({seconds:ft}),children:[ft===60?"1 min":ft+"s"," ",V===ft&&P.jsx(ml,{})]},ft))})]}),P.jsxs("div",{className:"pop last",children:[P.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":U==="style",onClick:()=>_t("style"),children:[P.jsx(GE,{}),P.jsx("span",{children:"Customize"})]}),U==="style"&&P.jsxs("div",{className:"dropdown right settings",children:[P.jsx("b",{children:"Route color"}),P.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((ft,Ut)=>P.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][Ut],onClick:()=>i({...e,color:ft}),style:{background:ft},children:ft===e.color&&P.jsx(ml,{})},ft))}),P.jsxs("label",{children:["Local zoom",P.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:ft=>i({...e,detail:Number(ft.target.value)}),children:[P.jsx("option",{value:"0.65",children:"Wide"}),P.jsx("option",{value:"1",children:"Close"}),P.jsx("option",{value:"1.35",children:"Extra close"})]})]}),P.jsxs("label",{children:["3D terrain",P.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>i({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((ft,Ut)=>P.jsxs("label",{children:[["Place labels","Travel details","End card"][Ut],P.jsx("input",{type:"checkbox",checked:e[ft],onChange:()=>i({...e,[ft]:!e[ft]})})]},ft)),e.summary&&P.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:ft=>i({...e,title:ft.target.value})}),P.jsx("button",{className:"done",onClick:()=>C(""),children:"Done"})]})]})]}),P.jsx("canvas",{ref:d,"aria-label":"Animated globe. Drag to look around.",className:at<1?"portrait":z&&at>1?"poster":"",style:{width:y,height:S},onPointerDown:ft=>{!ct&&o.length>0||(N(!1),ut.current=[ft.clientX,ft.clientY],ft.currentTarget.setPointerCapture(ft.pointerId))},onLostPointerCapture:()=>ut.current=null,onPointerMove:ft=>{if(!ut.current)return;const[Ut,Et]=ut.current;ut.current=[ft.clientX,ft.clientY];const L=140/Math.min(y,S)/Number(ft.currentTarget.dataset.zoom||1);q(Y=>({...Y,lon:Y.lon-(ft.clientX-Ut)*L,lat:Math.min(145,Math.max(-145,Y.lat+(ft.clientY-Et)*L))}))}}),g&&(f||G!==ot)&&!l&&P.jsxs("div",{className:"terrain-status",children:[P.jsx(N_,{className:"spin"}),f?"Finding roads":"Loading terrain"]}),(!g||v)&&P.jsx("div",{className:"loading",children:v||P.jsxs(P.Fragment,{children:[P.jsx(N_,{className:"spin"}),"Loading globe"]})}),(B!==jr||!z&&!x)&&P.jsxs("button",{className:"glass reset",onClick:()=>{q(jr),I(!0),N(!1),A(0)},children:[P.jsx(Gx,{}),"Reset view"]}),P.jsxs("div",{className:"player",children:[P.jsx("button",{className:"play",onClick:W,"aria-label":x?"Pause":"Play",disabled:!ct,children:x?P.jsx(TE,{fill:"currentColor"}):P.jsx(CE,{fill:"currentColor"})}),P.jsxs("div",{className:"timer",children:[O_(w)," ",P.jsx("span",{children:"/"})," ",P.jsx("span",{children:O_(V)})]}),P.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:V,step:1/30,value:w,disabled:!ct,style:{background:"linear-gradient(90deg,white "+w/V*100+"%,#ffffff40 0)"},onChange:ft=>{N(!1),q(jr),I(!1),A(+ft.target.value)}}),P.jsx("button",{className:"icon","aria-label":R?"Exit full screen":"Full screen",onClick:()=>M(!R),children:R?P.jsx(ME,{}):P.jsx(yE,{})})]})]})}const zx=[AE,YE,j1,uE,FE,G1,F1],Ny="wayfare.editor.1";function I3(){try{const o=JSON.parse(localStorage.getItem(Ny)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=_l)return o}catch{}return{stops:Fu,config:Dy}}const Px=I3();function Ly({p:o}){const[e,i]=Zt.useState(!1);return o[1]&&!e?P.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>i(!0)}):P.jsx(Du,{className:"pin"})}function pl({title:o,children:e,close:i}){const s=Zt.useRef(null);return Zt.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),P.jsx("dialog",{ref:s,onCancel:l=>{l.preventDefault(),i()},onClick:l=>{l.target===s.current&&i()},"aria-label":o,children:P.jsxs("div",{className:"modal",children:[P.jsxs("div",{className:"between",children:[P.jsx("h2",{children:o}),P.jsx("button",{className:"icon","aria-label":"Close",onClick:i,children:P.jsx(Vx,{})})]}),e]})})}function B3({stop:o,choose:e,ready:i}){const[s,l]=Zt.useState(""),[f,d]=Zt.useState(o?.date||""),[h,g]=Zt.useState(0),[m,v]=Zt.useState(!!o&&gl(o.place)),[p,y]=Zt.useState(o?Ou(o.place):""),[S,b]=Zt.useState(o?vl(o.place):""),[R,M]=Zt.useState(""),x=Zt.useRef(""),N=s?Wx(s):[...o?[o.place]:[],...Fu.map(A=>A.place).filter(A=>A[0]!==o?.place[0])],w=A=>e({place:A,date:f,mode:o?.mode||"Flight",speed:o?.speed??1});return P.jsxs(P.Fragment,{children:[P.jsxs("div",{className:"choice picker-choice",children:[P.jsxs("button",{className:m?"":"on","aria-pressed":!m,onClick:()=>v(!1),children:[P.jsx(L_,{}),"Search"]}),P.jsxs("button",{className:m?"on":"","aria-pressed":m,onClick:()=>{if(!m&&s.trim()&&s!==x.current){x.current=s;const A=N[0];if(A&&gl(A))y(Ou(A)),b(vl(A));else{const[z,I]=s.split("@");y(z.trim()),b(I?.trim()||"")}M("")}v(!0)},children:[P.jsx(Du,{}),"GPS coordinates"]})]}),m?P.jsxs("form",{className:"gps",onChange:()=>M(""),onSubmit:A=>{A.preventDefault();try{w(ap(p,S))}catch(z){M(z.message)}},children:[P.jsxs("label",{children:["Place name (optional)",P.jsx("input",{"data-focus":!0,autoFocus:!0,autoComplete:"off",value:p,onChange:A=>y(A.target.value),placeholder:"16th St. Mission, US"})]}),P.jsxs("label",{children:["Latitude, longitude",P.jsx("input",{required:!0,autoComplete:"off",value:S,onChange:A=>b(A.target.value),placeholder:"37.765062, -122.419694","aria-describedby":"gps-help"})]}),P.jsx("small",{id:"gps-help",children:"Paste decimal coordinates from a map. Use a minus sign for south or west."}),R&&P.jsx("p",{className:"error",role:"alert",children:R}),P.jsxs("label",{className:"datefield",children:["Arrival date (optional)",P.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),P.jsxs("button",{className:"primary wide",type:"submit",children:[P.jsx(Du,{}),o?"Save changes":"Add GPS stop"]})]}):P.jsxs(P.Fragment,{children:[P.jsxs("div",{className:"search",children:[P.jsx(L_,{}),P.jsx("input",{"data-focus":!0,placeholder:"City, airport code or landmark",autoComplete:"off",value:s,"aria-label":"Search places",onChange:A=>{l(A.target.value),g(0)},onKeyDown:A=>{if(A.key==="Enter"&&N[h]&&w(N[h]),A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();const z=Math.max(0,Math.min(N.length-1,h+(A.key==="ArrowDown"?1:-1)));g(z),document.getElementById("hit"+z)?.scrollIntoView({block:"nearest"})}}})]}),P.jsxs("label",{className:"datefield",children:["Arrival date (optional)",P.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),P.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),P.jsxs("div",{className:"results",children:[N.map((A,z)=>P.jsxs("button",{id:"hit"+z,className:h===z?"picked":"",onClick:()=>w(A),children:[P.jsx(Ly,{p:A},A[1]),P.jsxs("div",{children:[P.jsxs("strong",{children:[A[0]," ",A[5]&&" · "+A[5]]}),P.jsx("span",{children:gl(A)?vl(A):(A[6]?A[6]+", ":A[4]?A[4]+", ":"")+Jp(A[1])})]}),P.jsx(Hx,{})]},z+A[0])),!N.length&&P.jsx("p",{children:i==="loading"?"Loading cities…":i==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Choose GPS coordinates above to place this stop."})]}),P.jsxs("p",{className:"hint",children:["You can also paste a name and coordinates here, like ",P.jsx("b",{children:"Mt Fuji @ 35.36, 138.73"}),"."]})]})]})}function F3({renderer:o,stops:e,config:i,close:s}){const[l,f]=Zt.useState(1080),[d,h]=Zt.useState(-1),[g,m]=Zt.useState(""),[v,p]=Zt.useState(),y=Zt.useRef(null),S=Zt.useRef("");Zt.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(S.current)},[]);async function b(){m(""),h(0);const x=new AbortController;y.current=x;try{await document.fonts.ready;const{renderMovie:N}=await v1(async()=>{const{renderMovie:z}=await import("./export-BwY3Gw-0.js");return{renderMovie:z}},[],import.meta.url),{blob:w,type:A}=await N(o,e,i,l,x.signal,h);if(x.signal.aborted)return;S.current=URL.createObjectURL(w),p({url:S.current,type:A,size:w.size})}catch(N){x.signal.aborted||(m(N.message||"Export failed. Try 720p."),h(-1))}}const R=i.ratio==="16:9",M=l===1080?1920:1280;return P.jsxs(pl,{title:v?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[P.jsxs("p",{children:[R?M:l," × ",i.ratio==="9:16"?M:l,"  ·  ",i.seconds," ","seconds  ·  30 fps"]}),v?P.jsxs(P.Fragment,{children:[P.jsx("video",{controls:!0,playsInline:!0,src:v.url}),P.jsxs("a",{className:"primary wide",download:"wayfare-"+l+"p."+v.type,href:v.url,children:[P.jsx(Fx,{})," Download ",v.type.toUpperCase()," · ",(v.size/1e6).toFixed(1)," MB"]})]}):d<0?P.jsxs(P.Fragment,{children:[P.jsx("div",{className:"choice",children:[1080,720].map(x=>P.jsxs("button",{onClick:()=>f(x),className:l===x?"on":"",children:[x,"p ",x===1080?"Full HD":"HD"]},x))}),P.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&P.jsx("p",{className:"error",role:"alert",children:g}),P.jsxs("button",{className:"primary wide",onClick:b,children:["Create video ",P.jsx(Bx,{})]})]}):P.jsxs(P.Fragment,{children:[P.jsx("progress",{value:d,max:"1"}),P.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),P.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function H3(){const[o,e]=Zt.useState(Px.stops),[i,s]=Zt.useState({...Dy,...Px.config}),{routed:l,planning:f,unavailable:d}=rT(o),h=Zt.useMemo(()=>jx(l,i),[l,i.seconds,i.summary]),[g,m]=Zt.useState(),[v,p]=Zt.useState("loading"),[y,S]=Zt.useState(""),[b,R]=Zt.useState(""),[M,x]=Zt.useState(0),[N,w]=Zt.useState(!1),[A,z]=Zt.useState(""),[I,B]=Zt.useState(""),[q,U]=Zt.useState(""),C=Zt.useRef(-1),G=Zt.useRef(null),[it,ut]=Zt.useState(!0);Zt.useEffect(()=>{eT().then(()=>p("ok")).catch(()=>p("failed"))},[]),Zt.useEffect(()=>{try{localStorage.setItem(Ny,JSON.stringify({stops:o,config:i}))}catch{ut(!1)}},[o,i]),Zt.useEffect(()=>{function Et(Y){Y.target.closest("[data-popup]")||R("")}const L=Y=>{Y.key==="Escape"&&R("")};return document.addEventListener("pointerdown",Et),document.addEventListener("keydown",L),()=>{document.removeEventListener("pointerdown",Et),document.removeEventListener("keydown",L)}},[]);function ot(Et=""){R(""),U(""),S(Et)}function at(Et){R(b===Et?"":Et)}function V(Et){e(Et),R(""),w(!1),B(""),z(""),ot()}function ct(Et){x(Et),ot("search")}function W(Et,L){const Y=o.slice();Y[Et]=L,e(Y),R("")}function _t(Et,L){if(Et<0||L<0||L>=o.length||Et===L)return;const Y=[...o];Y.splice(L,0,...Y.splice(Et,1)),e(Y),R("")}async function St(Et){try{await navigator.clipboard.writeText(Et),U("Copied"),setTimeout(()=>U(""),2200)}catch{document.querySelector("dialog textarea")?.select(),U("Selected — use Copy")}}const ft=P.jsxs("button",{className:"ai",onClick:()=>ot("ai"),children:[P.jsx("span",{className:"magic",children:P.jsx(kE,{})}),P.jsxs("span",{children:[P.jsx("strong",{children:"Get AI prompt"}),P.jsx("small",{children:"Turn travel notes into an itinerary"})]}),P.jsx(Z1,{})]}),Ut=()=>ot();return P.jsxs(P.Fragment,{children:[P.jsxs("header",{children:[P.jsxs("div",{className:"brand",children:[P.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),P.jsxs("div",{className:"actions",children:[P.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>ot("help"),children:[P.jsx(Q1,{}),P.jsx("span",{children:"How it works"})]}),P.jsxs("button",{className:"primary export",disabled:!g||o.length<2||f,onClick:()=>ot("export"),children:[P.jsx(Fx,{}),"Export video"]})]})]}),P.jsxs("main",{children:[P.jsxs("aside",{children:[P.jsxs("div",{className:"head",children:[P.jsxs("div",{className:"between",children:[P.jsx("h1",{children:"Your itinerary"}),P.jsxs("div",{className:"pop","data-popup":!0,children:[P.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>at("options"),children:P.jsx(sE,{})}),b==="options"&&P.jsxs("div",{className:"dropdown right",children:[P.jsxs("button",{onClick:()=>ot("text"),disabled:!o.length,children:[P.jsx(lE,{}),"View as text"]}),P.jsxs("button",{onClick:()=>ot("reset"),children:[P.jsx(Gx,{}),"Restore example"]}),P.jsxs("button",{onClick:()=>ot("clear"),disabled:!o.length,children:[P.jsx(ZE,{}),"Clear itinerary"]})]})]})]}),P.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",P.jsx("i",{}),f?"Finding roads…":Nu(Xx(l))+" km"]}),P.jsxs("div",{className:"choice",children:[P.jsxs("button",{className:N?"":"on",onClick:()=>w(!1),children:[P.jsx(gE,{}),"Manual"]}),P.jsxs("button",{className:N?"on":"",onClick:()=>w(!0),children:[P.jsx($1,{}),"Paste itinerary"]})]})]}),P.jsx("div",{className:"scroll",ref:G,children:N?P.jsxs("div",{className:"paste",children:[P.jsx("h3",{children:"Paste your route"}),P.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",P.jsx("button",{className:"inline",onClick:()=>ot("ai"),children:"AI prompt"}),"."]}),P.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+rp,value:A,onChange:Et=>{z(Et.target.value),B("")}}),P.jsxs("div",{className:"between",children:[P.jsx("button",{className:"link",onClick:()=>{z(rp),B("")},children:"Use example"}),P.jsx("button",{className:"link",onClick:()=>{z(eu(o)),B("")},children:"Use current stops"})]}),I&&P.jsx("p",{className:"error",role:"alert",children:I}),P.jsxs("button",{className:"primary wide",disabled:!A.trim()||v==="loading",onClick:()=>{try{V(iT(A))}catch(Et){B(Et.message)}},children:["Replace itinerary ",P.jsx(Bx,{})]}),P.jsxs("p",{className:"hint",children:["For a custom stop, use ",P.jsx("b",{children:"Name @ latitude, longitude"}),". For example",P.jsx("br",{}),P.jsx("b",{children:"| 16th St. Mission, US @ 37.765062, -122.419694 | Train"})]})]}):P.jsxs(P.Fragment,{children:[!o.length&&P.jsxs("div",{className:"empty",children:[P.jsx(Du,{}),P.jsx("h3",{children:"Where are you starting?"}),P.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),P.jsx("div",{className:"route",children:o.map((Et,L)=>{const Y=Et.place,X=zx[Uu.indexOf(Et.mode)];return P.jsxs("div",{className:"stop",onDragOver:Z=>Z.preventDefault(),onDrop:Z=>{Z.preventDefault(),_t(C.current,L),C.current=-1},children:[L>0&&P.jsxs("div",{className:"leg",children:[P.jsxs("div",{className:"pop","data-popup":!0,children:[P.jsxs("button",{className:"travel",title:Et.mode==="Drive"?l[L].road?"Approximate highway route · "+Nu(l[L].road.length)+" km":f?"Finding roads…":"Direct line for a short or unmatched drive":void 0,"aria-label":"Travel to "+Y[0],onClick:()=>at("leg"+L),children:[P.jsx(X,{}),Et.mode==="Drive"?P.jsxs("span",{className:"drive-mode",children:["Drive",P.jsx("small",{children:l[L].road?"Roads":f?"…":"Direct"})]}):Et.mode,P.jsx(wu,{})]}),b==="leg"+L&&P.jsx("div",{className:"dropdown methods "+(L>=3?"up":""),children:Uu.map((Z,Mt)=>{const Nt=zx[Mt];return P.jsxs("button",{onClick:()=>W(L,{...Et,mode:Z}),children:[P.jsx(Nt,{}),Z,Z===Et.mode&&P.jsx(ml,{})]},Z)})})]}),P.jsx("span",{className:"leg-divider"}),P.jsxs("label",{className:"speed "+((Et.speed??1)!==1?"adjusted":""),title:"Speed relative to other legs. The total video length stays fixed.",children:[P.jsx(dE,{}),Et.speed??1,"×",P.jsx(wu,{}),P.jsx("select",{"aria-label":"Speed to "+Y[0]+" (leg "+L+")",value:Et.speed??1,onChange:Z=>W(L,{...Et,speed:Number(Z.target.value)}),children:Bu.map(Z=>P.jsxs("option",{value:Z,children:[Z,"×"]},Z))})]}),P.jsx("span",{className:"leg-time",title:h.frames[L-1]+" frames at 30 fps",children:h.frames[L-1]<3?h.frames[L-1]+"f":(h.frames[L-1]/30).toFixed(1)+"s"})]}),P.jsxs("div",{className:"entry",children:[P.jsxs("div",{className:"pop handle","data-popup":!0,children:[P.jsx("button",{draggable:!0,"aria-label":"Move "+Y[0],title:"Drag or move stop",onClick:()=>at("move"+L),onDragStart:Z=>{C.current=L,Z.dataTransfer.setData("text/plain",String(L))},onDragEnd:()=>C.current=-1,children:P.jsx(pE,{})}),b==="move"+L&&P.jsxs("div",{className:"dropdown "+(L>=3?"up":""),children:[P.jsxs("button",{disabled:!L,onClick:()=>_t(L,L-1),children:[P.jsx(I1,{}),"Move up"]}),P.jsxs("button",{disabled:L===o.length-1,onClick:()=>_t(L,L+1),children:[P.jsx(O1,{}),"Move down"]})]})]}),P.jsxs("button",{className:"place",onClick:()=>ct(L),children:[P.jsx(Ly,{p:Y},Y[1]),P.jsxs("div",{children:[P.jsxs("strong",{children:[Y[0],Y[5]?" · "+Y[5]:""]}),P.jsx("span",{children:gl(Y)?vl(Y):Jp(Y[1])})]})]}),P.jsxs("label",{className:"date",title:"Edit arrival date",children:[P.jsx(k1,{}),kx(Et.date)||"Date",P.jsx("input",{type:"date",value:Et.date,"aria-label":Y[0]+" date",onClick:Z=>{try{Z.currentTarget.showPicker()}catch{}},onChange:Z=>W(L,{...Et,date:Z.target.value})})]}),P.jsx("button",{className:"icon remove","aria-label":"Remove "+Y[0],onClick:()=>e(o.filter((Z,Mt)=>L!==Mt)),children:P.jsx(Vx,{})})]})]},L)})}),P.jsxs("button",{className:"add",disabled:o.length>=_l,onClick:()=>ct(o.length),children:[P.jsx(Hx,{}),o.length>=_l?"120 stop limit":"Add stop"]})]})}),P.jsxs("div",{className:"foot",children:[ft,d&&P.jsx("small",{children:"Road data unavailable. Drives use direct lines."}),!it&&P.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),P.jsx(P3,{stops:l,planning:f,config:i,setConfig:s,onReady:m,blocked:y==="export"})]}),y==="search"&&P.jsx(pl,{title:M===o.length?"Add stop":"Edit stop",close:Ut,children:P.jsx(B3,{ready:v,stop:o[M],choose:Et=>{const L=M===o.length;W(M,Et),Ut(),L&&requestAnimationFrame(()=>G.current?.scrollTo({top:G.current.scrollHeight,behavior:"smooth"}))}})}),(y==="ai"||y==="text")&&P.jsxs(pl,{title:y==="ai"?"Get AI prompt":"Your itinerary as text",close:Ut,children:[P.jsx("p",{children:y==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),P.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:Et=>Et.currentTarget.select(),value:y==="ai"?P_:eu(o)}),P.jsxs("div",{className:"buttons",children:[P.jsx("button",{className:"secondary",onClick:()=>{y==="text"&&z(eu(o)),w(!0),Ut(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),P.jsxs("button",{className:"primary",onClick:()=>St(y==="ai"?P_:eu(o)),children:[q?P.jsx(ml,{}):P.jsx(iE,{}),q||(y==="ai"?"Copy prompt":"Copy text")]})]})]}),y==="help"&&P.jsxs(pl,{title:"How it works",close:Ut,children:[P.jsx("h3",{children:"1. Build your route"}),P.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them. A slower speed gives that leg more time within the selected duration. Changing every speed by the same factor leaves the timing unchanged."}),P.jsxs("p",{children:["For a station, trailhead or other precise stop, choose ",P.jsx("b",{children:"GPS coordinates"})," when adding or editing a stop. You can also paste ",P.jsx("b",{children:"Name, US @ latitude, longitude"}),". The country code is optional. The coordinates stay in your browser and are included when you copy the itinerary."]}),P.jsx("h3",{children:"2. Preview your journey"}),P.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Choose Drive for an estimated highway route between cities. Roads are simplified and do not account for traffic, closures or turn restrictions. Drives under 25 km, unmatched drives and other modes use direct arcs. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),P.jsx("h3",{children:"3. Download your video"}),P.jsx("p",{children:"New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),P.jsxs("p",{className:"privacy",children:[P.jsx(IE,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),P.jsxs("small",{children:["Imagery by NASA Earth Observatory, USDA and USGS The National Map, with modified Copernicus Sentinel data (2026). ",M3,". Terrain from NOAA ETOPO and Mapzen."," ",P.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",P.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",P.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),P.jsx("button",{className:"primary wide",onClick:Ut,children:"Got it"})]}),(y==="clear"||y==="reset")&&P.jsxs(pl,{title:y==="clear"?"Clear itinerary?":"Restore example?",close:Ut,children:[P.jsx("p",{children:"This will replace all stops and any text you have pasted."}),P.jsxs("div",{className:"buttons",children:[P.jsx("button",{className:"secondary",onClick:Ut,children:"Cancel"}),P.jsx("button",{className:"primary",onClick:()=>V(y==="clear"?[]:Fu),children:y==="clear"?"Clear itinerary":"Restore example"})]})]}),y==="export"&&g&&P.jsx(F3,{renderer:g,config:i,stops:l,close:Ut})]})}R1.createRoot(document.getElementById("root")).render(P.jsx(H3,{}));export{R3 as a,Ry as b,w3 as i,y3 as l,M3 as w};
