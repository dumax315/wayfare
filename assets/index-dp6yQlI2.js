(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();const LM="modulepreload",OM=function(o,n){return new URL(o,n).href},tv={},zM=function(n,a,s){let u=Promise.resolve();if(a&&a.length>0){let m=function(x){return Promise.all(x.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");u=m(a.map(x=>{if(x=OM(x,s),x in tv)return;tv[x]=!0;const p=x.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let b=d.length-1;b>=0;b--){const R=d[b];if(R.href===x&&(!p||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${y}`))return;const M=document.createElement("link");if(M.rel=p?"stylesheet":LM,p||(M.as="script"),M.crossOrigin="",M.href=x,g&&M.setAttribute("nonce",g),document.head.appendChild(M),p)return new Promise((b,R)=>{M.addEventListener("load",b),M.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${x}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return u.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return n().catch(f)})};var ah={exports:{}},tl={};var ev;function PM(){if(ev)return tl;ev=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return tl.Fragment=n,tl.jsx=a,tl.jsxs=a,tl}var nv;function IM(){return nv||(nv=1,ah.exports=PM()),ah.exports}var B=IM(),rh={exports:{}},ce={};var iv;function BM(){if(iv)return ce;iv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,v={};function O(I,ht,tt){this.props=I,this.context=ht,this.refs=v,this.updater=tt||R}O.prototype.isReactComponent={},O.prototype.setState=function(I,ht){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ht,"setState")},O.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function N(){}N.prototype=O.prototype;function D(I,ht,tt){this.props=I,this.context=ht,this.refs=v,this.updater=tt||R}var V=D.prototype=new N;V.constructor=D,S(V,O.prototype),V.isPureReactComponent=!0;var F=Array.isArray;function P(){}var j={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(I,ht,tt){var rt=tt.ref;return{$$typeof:o,type:I,key:ht,ref:rt!==void 0?rt:null,props:tt}}function k(I,ht){return C(I.type,ht,I.props)}function nt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function ct(I){var ht={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(tt){return ht[tt]})}var pt=/\/+/g;function ot(I,ht){return typeof I=="object"&&I!==null&&I.key!=null?ct(""+I.key):ht.toString(36)}function H(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(P,P):(I.status="pending",I.then(function(ht){I.status==="pending"&&(I.status="fulfilled",I.value=ht)},function(ht){I.status==="pending"&&(I.status="rejected",I.reason=ht)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function ut(I,ht,tt,rt,mt){var Ut=typeof I;(Ut==="undefined"||Ut==="boolean")&&(I=null);var At=!1;if(I===null)At=!0;else switch(Ut){case"bigint":case"string":case"number":At=!0;break;case"object":switch(I.$$typeof){case o:case n:At=!0;break;case x:return At=I._init,ut(At(I._payload),ht,tt,rt,mt)}}if(At)return mt=mt(I),At=rt===""?"."+ot(I,0):rt,F(mt)?(tt="",At!=null&&(tt=At.replace(pt,"$&/")+"/"),ut(mt,ht,tt,"",function(z){return z})):mt!=null&&(nt(mt)&&(mt=k(mt,tt+(mt.key==null||I&&I.key===mt.key?"":(""+mt.key).replace(pt,"$&/")+"/")+At)),ht.push(mt)),1;At=0;var Et=rt===""?".":rt+":";if(F(I))for(var Gt=0;Gt<I.length;Gt++)rt=I[Gt],Ut=Et+ot(rt,Gt),At+=ut(rt,ht,tt,Ut,mt);else if(Gt=b(I),typeof Gt=="function")for(I=Gt.call(I),Gt=0;!(rt=I.next()).done;)rt=rt.value,Ut=Et+ot(rt,Gt++),At+=ut(rt,ht,tt,Ut,mt);else if(Ut==="object"){if(typeof I.then=="function")return ut(H(I),ht,tt,rt,mt);throw ht=String(I),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return At}function Y(I,ht,tt){if(I==null)return I;var rt=[],mt=0;return ut(I,rt,"","",function(Ut){return ht.call(tt,Ut,mt++)}),rt}function q(I){if(I._status===-1){var ht=I._result,tt=ht();tt.then(function(rt){(I._status===0||I._status===-1)&&(I._status=1,I._result=rt,tt.status===void 0&&(tt.status="fulfilled",tt.value=rt))},function(rt){(I._status===0||I._status===-1)&&(I._status=2,I._result=rt,tt.status===void 0&&(tt.status="rejected",tt.reason=rt))}),I._status===-1&&(I._status=0,I._result=tt)}if(I._status===1)return I._result.default;throw I._result}var at=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function yt(I){var ht=j.T,tt={};tt.types=ht!==null?ht.types:null,j.T=tt;try{var rt=I(),mt=j.S;mt!==null&&mt(tt,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(P,at)}catch(Ut){at(Ut)}finally{ht!==null&&tt.types!==null&&(ht.types=tt.types),j.T=ht}}function Jt(I){var ht=j.T;if(ht!==null){var tt=ht.types;tt===null?ht.types=[I]:tt.indexOf(I)===-1&&tt.push(I)}else yt(Jt.bind(null,I))}var Wt={map:Y,forEach:function(I,ht,tt){Y(I,function(){ht.apply(this,arguments)},tt)},count:function(I){var ht=0;return Y(I,function(){ht++}),ht},toArray:function(I){return Y(I,function(ht){return ht})||[]},only:function(I){if(!nt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ce.Activity=p,ce.Children=Wt,ce.Component=O,ce.Fragment=a,ce.Profiler=u,ce.PureComponent=D,ce.StrictMode=s,ce.Suspense=g,ce.ViewTransition=y,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=j,ce.__COMPILER_RUNTIME={__proto__:null,c:function(I){return j.H.useMemoCache(I)}},ce.addTransitionType=Jt,ce.cache=function(I){return function(){return I.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(I,ht,tt){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var rt=S({},I.props),mt=I.key;if(ht!=null)for(Ut in ht.key!==void 0&&(mt=""+ht.key),ht)!w.call(ht,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ht.ref===void 0||(rt[Ut]=ht[Ut]);var Ut=arguments.length-2;if(Ut===1)rt.children=tt;else if(1<Ut){for(var At=Array(Ut),Et=0;Et<Ut;Et++)At[Et]=arguments[Et+2];rt.children=At}return C(I.type,mt,rt)},ce.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},ce.createElement=function(I,ht,tt){var rt,mt={},Ut=null;if(ht!=null)for(rt in ht.key!==void 0&&(Ut=""+ht.key),ht)w.call(ht,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(mt[rt]=ht[rt]);var At=arguments.length-2;if(At===1)mt.children=tt;else if(1<At){for(var Et=Array(At),Gt=0;Gt<At;Gt++)Et[Gt]=arguments[Gt+2];mt.children=Et}if(I&&I.defaultProps)for(rt in At=I.defaultProps,At)mt[rt]===void 0&&(mt[rt]=At[rt]);return C(I,Ut,mt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(I){return{$$typeof:h,render:I}},ce.isValidElement=nt,ce.lazy=function(I){return{$$typeof:x,_payload:{_status:-1,_result:I},_init:q}},ce.memo=function(I,ht){return{$$typeof:m,type:I,compare:ht===void 0?null:ht}},ce.startTransition=yt,ce.unstable_useCacheRefresh=function(){return j.H.useCacheRefresh()},ce.use=function(I){return j.H.use(I)},ce.useActionState=function(I,ht,tt){return j.H.useActionState(I,ht,tt)},ce.useCallback=function(I,ht){return j.H.useCallback(I,ht)},ce.useContext=function(I){return j.H.useContext(I)},ce.useDebugValue=function(){},ce.useDeferredValue=function(I,ht){return j.H.useDeferredValue(I,ht)},ce.useEffect=function(I,ht){return j.H.useEffect(I,ht)},ce.useEffectEvent=function(I){return j.H.useEffectEvent(I)},ce.useId=function(){return j.H.useId()},ce.useImperativeHandle=function(I,ht,tt){return j.H.useImperativeHandle(I,ht,tt)},ce.useInsertionEffect=function(I,ht){return j.H.useInsertionEffect(I,ht)},ce.useLayoutEffect=function(I,ht){return j.H.useLayoutEffect(I,ht)},ce.useMemo=function(I,ht){return j.H.useMemo(I,ht)},ce.useOptimistic=function(I,ht){return j.H.useOptimistic(I,ht)},ce.useReducer=function(I,ht,tt){return j.H.useReducer(I,ht,tt)},ce.useRef=function(I){return j.H.useRef(I)},ce.useState=function(I){return j.H.useState(I)},ce.useSyncExternalStore=function(I,ht,tt){return j.H.useSyncExternalStore(I,ht,tt)},ce.useTransition=function(){return j.H.useTransition()},ce.version="19.3.1",ce}var av;function Op(){return av||(av=1,rh.exports=BM()),rh.exports}var re=Op(),sh={exports:{}},el={},oh={exports:{}},lh={};var rv;function FM(){return rv||(rv=1,(function(o){function n(H,ut){var Y=H.length;H.push(ut);t:for(;0<Y;){var q=Y-1>>>1,at=H[q];if(0<u(at,ut))H[q]=ut,H[Y]=at,Y=q;else break t}}function a(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var ut=H[0],Y=H.pop();if(Y!==ut){H[0]=Y;t:for(var q=0,at=H.length,yt=at>>>1;q<yt;){var Jt=2*(q+1)-1,Wt=H[Jt],I=Jt+1,ht=H[I];if(0>u(Wt,Y))I<at&&0>u(ht,Wt)?(H[q]=ht,H[I]=Y,q=I):(H[q]=Wt,H[Jt]=Y,q=Jt);else if(I<at&&0>u(ht,Y))H[q]=ht,H[I]=Y,q=I;else break t}}return ut}function u(H,ut){var Y=H.sortIndex-ut.sortIndex;return Y!==0?Y:H.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],x=1,p=null,y=3,M=!1,b=!1,R=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(H){for(var ut=a(m);ut!==null;){if(ut.callback===null)s(m);else if(ut.startTime<=H)s(m),ut.sortIndex=ut.expirationTime,n(g,ut);else break;ut=a(m)}}function V(H){if(R=!1,D(H),!b)if(a(g)!==null)b=!0,F||(F=!0,nt());else{var ut=a(m);ut!==null&&ot(V,ut.startTime-H)}}var F=!1,P=-1,j=5,w=-1;function C(){return S?!0:!(o.unstable_now()-w<j)}function k(){if(S=!1,F){var H=o.unstable_now();w=H;var ut=!0;try{t:{b=!1,R&&(R=!1,O(P),P=-1),M=!0;var Y=y;try{e:{for(D(H),p=a(g);p!==null&&!(p.expirationTime>H&&C());){var q=p.callback;if(typeof q=="function"){p.callback=null,y=p.priorityLevel;var at=q(p.expirationTime<=H);if(H=o.unstable_now(),typeof at=="function"){p.callback=at,D(H),ut=!0;break e}p===a(g)&&s(g),D(H)}else s(g);p=a(g)}if(p!==null)ut=!0;else{var yt=a(m);yt!==null&&ot(V,yt.startTime-H),ut=!1}}break t}finally{p=null,y=Y,M=!1}ut=void 0}}finally{ut?nt():F=!1}}}var nt;if(typeof N=="function")nt=function(){N(k)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,pt=ct.port2;ct.port1.onmessage=k,nt=function(){pt.postMessage(null)}}else nt=function(){v(k,0)};function ot(H,ut){P=v(function(){H(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(H){H.callback=null},o.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<H?Math.floor(1e3/H):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(H){switch(y){case 1:case 2:case 3:var ut=3;break;default:ut=y}var Y=y;y=ut;try{return H()}finally{y=Y}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(H,ut){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=y;y=H;try{return ut()}finally{y=Y}},o.unstable_scheduleCallback=function(H,ut,Y){var q=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?q+Y:q):Y=q,H){case 1:var at=-1;break;case 2:at=250;break;case 5:at=1073741823;break;case 4:at=1e4;break;default:at=5e3}return at=Y+at,H={id:x++,callback:ut,priorityLevel:H,startTime:Y,expirationTime:at,sortIndex:-1},Y>q?(H.sortIndex=Y,n(m,H),a(g)===null&&H===a(m)&&(R?(O(P),P=-1):R=!0,ot(V,Y-q))):(H.sortIndex=at,n(g,H),b||M||(b=!0,F||(F=!0,nt()))),H},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(H){var ut=y;return function(){var Y=y;y=ut;try{return H.apply(this,arguments)}finally{y=Y}}}})(lh)),lh}var sv;function HM(){return sv||(sv=1,oh.exports=FM()),oh.exports}var uh={exports:{}},wn={};var ov;function GM(){if(ov)return wn;ov=1;var o=Op();function n(x){var p="https://react.dev/errors/"+x;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+x+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,p,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:x,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,p){if(x==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(x){return{$$typeof:f,_reason:x}},wn.createPortal=function(x,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(x,p,null,y)},wn.flushSync=function(x){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,x)return x()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(x,p){typeof x=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(x,p))},wn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},wn.preinit=function(x,p){if(typeof x=="string"&&p&&typeof p.as=="string"){var y=p.as,M=m(y,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(x,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):y==="script"&&s.d.X(x,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(x,p){if(typeof x=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(x,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(x)},wn.preload=function(x,p){if(typeof x=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,M=m(y,p.crossOrigin);s.d.L(x,y,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(x,p){if(typeof x=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(x,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(x)},wn.requestFormReset=function(x){s.d.r(x)},wn.unstable_batchedUpdates=function(x,p){return x(p)},wn.useFormState=function(x,p,y){return g.H.useFormState(x,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var lv;function VM(){if(lv)return uh.exports;lv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),uh.exports=GM(),uh.exports}var uv;function kM(){if(uv)return el;uv=1;var o=HM(),n=Op(),a=VM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===r)return g(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var _=!1,T=l.child;T;){if(T===i){_=!0,i=l,r=c;break}if(T===r){_=!0,r=l,i=c;break}T=T.sibling}if(!_){for(T=c.child;T;){if(T===i){_=!0,i=c,r=l;break}if(T===r){_=!0,r=c,i=l;break}T=T.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function x(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=x(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=y(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,O=null;function N(t,e,i){return t===i?!0:t===e?(v=t,!0):!1}function D(t,e,i){return t===i?(O=t,!1):t===e?(O!==null&&(v=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var P=Object.assign,j=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ot=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),q=Symbol.for("react.memo"),at=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),Wt=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),tt=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var mt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case ct:return"Profiler";case nt:return"StrictMode";case ut:return"Suspense";case Y:return"SuspenseList";case yt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ot:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case H:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case q:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case at:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var At=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},xe=[],oe=-1;function $t(t){return{current:t}}function zt(t){0>oe||(t.current=xe[oe],xe[oe]=null,oe--)}function Lt(t,e){oe++,xe[oe]=t.current,t.current=e}var Ct=$t(null),te=$t(null),Me=$t(null),ge=$t(null);function U(t,e){switch(Lt(Me,e),Lt(te,t),Lt(Ct,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?u0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=u0(e),t=c0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}zt(Ct),Lt(Ct,t)}function E(){zt(Ct),zt(te),zt(Me)}function $(t){var e=t.memoizedState;e!==null&&(zs._currentValue=e.memoizedState,Lt(ge,t)),e=Ct.current;var i=c0(e,t.type);e!==i&&(Lt(te,t),Lt(Ct,i))}function _t(t){te.current===t&&(zt(Ct),zt(te)),ge.current===t&&(zt(ge),zs._currentValue=z)}var Mt,gt;function jt(t){if(Mt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Mt=e&&e[1]||"",gt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+gt}var bt=!1;function kt(t,e){if(!t||bt)return"";bt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Pt){var W=Pt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Pt){W=Pt}xt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){W=Pt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Pt){if(Pt&&W&&typeof Pt.stack=="string")return[Pt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],T=c[1];if(_&&T){var L=_.split(`
`),K=T.split(`
`);for(l=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===L.length||l===K.length)for(r=L.length-1,l=K.length-1;1<=r&&0<=l&&L[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(L[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||L[r]!==K[l]){var st=`
`+L[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{bt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?jt(i):""}function Xt(t,e){switch(t.tag){case 26:case 27:case 5:return jt(t.type);case 16:return jt("Lazy");case 13:return t.child!==e&&e!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return kt(t.type,!1);case 11:return kt(t.type.render,!1);case 1:return kt(t.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function wt(t){try{var e="",i=null;do e+=Xt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,le=o.unstable_scheduleCallback,ee=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,de=o.unstable_requestPaint,X=o.unstable_now,Dt=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,St=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,fe=o.log,Xe=o.unstable_setDisableYieldValue,Ae=null,tn=null;function pn(t){if(typeof fe=="function"&&Xe(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ae,t)}catch{}}var Dn=Math.clz32?Math.clz32:bl,Zi=Math.log,uo=Math.LN2;function bl(t){return t>>>=0,t===0?32:31-(Zi(t)/uo|0)|0}var fr=256,Ki=262144,dr=4194304;function oi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~c,r!==0?l=oi(r):(_&=T,_!==0?l=oi(_):i||(i=T&~t,i!==0&&(l=oi(i))))):(T=r&~c,T!==0?l=oi(T):_!==0?l=oi(_):i||(i=r&~t,i!==0&&(l=oi(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ea(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Al(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Dn(i),l=1<<r;e|=t[r],i&=~l}return e}function Uc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rl(){var t=dr;return dr<<=1,(dr&62914560)===0&&(dr=4194304),t}function co(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function pr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Nc(t,e,i,r,l,c){var _=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var T=t.entanglements,L=t.expirationTimes,K=t.hiddenUpdates;for(i=_&~i;0<i;){var st=31-Dn(i),xt=1<<st;T[st]=0,L[st]=-1;var W=K[st];if(W!==null)for(K[st]=null,st=0;st<W.length;st++){var it=W[st];it!==null&&(it.lane&=-536870913)}i&=~xt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Dn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Q(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function ft(t,e){var i=e&-e;return i=(i&42)!==0?1:dt(i),(i&(t.suspendedLanes|e))!==0?0:i}function dt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:Y0(t.type))}function Ft(t,e){var i=Gt.p;try{return Gt.p=t,e()}finally{Gt.p=i}}var Vt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Vt,Zt="__reactProps$"+Vt,se="__reactContainer$"+Vt,ie="__reactEvents$"+Vt,Ee="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,Je="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ue="__reactLoad$"+Vt;function ae(t){delete t[Nt],delete t[Zt],delete t[Ee],delete t[Be]}function Pe(t){var e;if(e=t[Nt])return e;for(var i=t.parentNode;i;){if(e=i[se]||i[Nt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=R0(t);t!==null;){if(i=t[Nt])return i;t=R0(t)}return e}t=i,i=t.parentNode}return null}function ye(t){if(t=t[Nt]||t[se]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function mn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Zn(t){var e=t[Je];return e||(e=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ne(t){t[ze]=!0}function Ta(t){t[Ue]=void 0}var Ze=new Set,zn={};function ln(t,e){nn(t,e),nn(t+"Capture",e)}function nn(t,e){for(zn[t]=e,t=0;t<e.length;t++)Ze.add(e[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Jr={},Ni={};function Jx(t){return It.call(Ni,t)?!0:It.call(Jr,t)?!1:Un.test(t)?Ni[t]=!0:(Jr[t]=!0,!1)}var Le=!1;function Zp(){var t=Le;return Le=!1,t}function Cl(t,e,i){if(Jx(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function wl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Qi(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function $x(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,c.call(this,_)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Lc(t){if(!t._valueTracker){var e=Kp(t)?"checked":"value";t._valueTracker=$x(t,e,""+t[e])}}function Qp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Kp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var ty=/[\n"\\]/g;function li(t){return t.replace(ty,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Oc(t,e,i,r,l,c,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),e!=null?_==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kn(e)):t.value!==""+Kn(e)&&(t.value=""+Kn(e)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),e!=null?_==="number"&&t.value==e?zc(t,Kn(t.value)):zc(t,Kn(e)):i!=null?zc(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+Kn(T):t.removeAttribute("name")}function Jp(t,e,i,r,l,c,_,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Lc(t);return}i=i!=null?""+Kn(i):"",e=e!=null?""+Kn(e):i,T||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Lc(t)}function zc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function $r(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function $p(t,e,i){if(e!=null&&(e=""+Kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Kn(i):""}function tm(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Lc(t)}function ts(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var ey=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function em(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||ey.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function nm(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(em(t,l,r),Le=!0)}else for(var c in e)e.hasOwnProperty(c)&&em(t,c,e[c])}function Pc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ny=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return iy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Li(){}var Ic=null;function Bc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var es=null,ns=null;function im(t){var e=ye(t);if(e&&(t=e.stateNode)){var i=t[Zt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Oc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+li(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Zt]||null;if(!l)throw Error(s(90));Oc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Qp(r)}break t;case"textarea":$p(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&$r(t,!!i.multiple,e,!1)}}}var Fc=!1;function am(t,e,i){if(Fc)return t(e,i);Fc=!0;try{var r=t(e);return r}finally{if(Fc=!1,(es!==null||ns!==null)&&(Du(),es&&(e=es,t=ns,ns=es=null,im(e),t)))for(e=0;e<t.length;e++)im(t[e])}}function fo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Zt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(Ji)try{var ho={};Object.defineProperty(ho,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",ho,ho),window.removeEventListener("test",ho,ho)}catch{Hc=!1}var ba=null,Gc=null,Ul=null;function rm(){if(Ul)return Ul;var t,e=Gc,i=e.length,r,l="value"in ba?ba.value:ba.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var _=i-t;for(r=1;r<=_&&e[i-r]===l[c-r];r++);return Ul=l.slice(t,1<r?1-r:void 0)}function Nl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function sm(){return!1}function Pn(t){function e(i,r,l,c,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(i=t[T],this[T]=i?i(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ll:sm,this.isPropagationStopped=sm,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Pn(Aa),po=P({},Aa,{view:0,detail:0}),ay=Pn(po),Vc,kc,mo,zl=P({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==mo&&(mo&&t.type==="mousemove"?(Vc=t.screenX-mo.screenX,kc=t.screenY-mo.screenY):kc=Vc=0,mo=t),Vc)},movementY:function(t){return"movementY"in t?t.movementY:kc}}),om=Pn(zl),ry=P({},zl,{dataTransfer:0}),sy=Pn(ry),oy=P({},po,{relatedTarget:0}),Xc=Pn(oy),ly=P({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),uy=Pn(ly),cy=P({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fy=Pn(cy),dy=P({},Aa,{data:0}),lm=Pn(dy),hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},py={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},my={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=my[t])?!!e[t]:!1}function qc(){return gy}var _y=P({},po,{key:function(t){if(t.key){var e=hy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?py[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vy=Pn(_y),xy=P({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),um=Pn(xy),yy=P({},Aa,{submitter:0}),Sy=Pn(yy),My=P({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),Ey=Pn(My),Ty=P({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),by=Pn(Ty),Ay=P({},zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ry=Pn(Ay),Cy=P({},Aa,{newState:0,oldState:0,source:0}),wy=Pn(Cy),Dy=[9,13,27,32],jc=Ji&&"CompositionEvent"in window,go=null;Ji&&"documentMode"in document&&(go=document.documentMode);var Uy=Ji&&"TextEvent"in window&&!go,cm=Ji&&(!jc||go&&8<go&&11>=go),fm=" ",dm=!1;function hm(t,e){switch(t){case"keyup":return Dy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var is=!1;function Ny(t,e){switch(t){case"compositionend":return pm(e);case"keypress":return e.which!==32?null:(dm=!0,fm);case"textInput":return t=e.data,t===fm&&dm?null:t;default:return null}}function Ly(t,e){if(is)return t==="compositionend"||!jc&&hm(t,e)?(t=rm(),Ul=Gc=ba=null,is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return cm&&e.locale!=="ko"?null:e.data;default:return null}}var Oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Oy[t.type]:e==="textarea"}function gm(t,e,i,r){es?ns?ns.push(r):ns=[r]:es=r,e=Pu(e,"onChange"),0<e.length&&(i=new Ol("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var _o=null,vo=null;function zy(t){i0(t,0)}function Pl(t){var e=mn(t);if(Qp(e))return t}function _m(t,e){if(t==="change")return e}var vm=!1;if(Ji){var Yc;if(Ji){var Wc="oninput"in document;if(!Wc){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),Wc=typeof xm.oninput=="function"}Yc=Wc}else Yc=!1;vm=Yc&&(!document.documentMode||9<document.documentMode)}function ym(){_o&&(_o.detachEvent("onpropertychange",Sm),vo=_o=null)}function Sm(t){if(t.propertyName==="value"&&Pl(vo)){var e=[];gm(e,vo,t,Bc(t)),am(zy,e)}}function Py(t,e,i){t==="focusin"?(ym(),_o=e,vo=i,_o.attachEvent("onpropertychange",Sm)):t==="focusout"&&ym()}function Iy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pl(vo)}function By(t,e){if(t==="click")return Pl(e)}function Fy(t,e){if(t==="input"||t==="change")return Pl(e)}function Hy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:Hy;function xo(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!It.call(e,l)||!Qn(t[l],e[l]))return!1}return!0}function Zc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Em(t,e){var i=Mm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=Mm(i)}}function Tm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Tm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Zc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Zc(t.document)}return e}function Kc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Gy=Ji&&"documentMode"in document&&11>=document.documentMode,as=null,Qc=null,yo=null,Jc=!1;function Am(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Jc||as==null||as!==Zc(r)||(r=as,"selectionStart"in r&&Kc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yo&&xo(yo,r)||(yo=r,r=Pu(Qc,"onSelect"),0<r.length&&(e=new Ol("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=as)))}function mr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var rs={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},$c={},Rm={};Ji&&(Rm=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function gr(t){if($c[t])return $c[t];if(!rs[t])return t;var e=rs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Rm)return $c[t]=e[i];return t}var Cm=gr("animationend"),wm=gr("animationiteration"),Dm=gr("animationstart"),Vy=gr("transitionrun"),ky=gr("transitionstart"),Xy=gr("transitioncancel"),Um=gr("transitionend"),Nm=new Map,tf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tf.push("scrollEnd");function xi(t,e){Nm.set(t,e),ln(e,[t])}var qy=0;function $i(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ei.identifierPrefix;var i=qy++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Lm(t){if(t==null||typeof t=="string")return t;var e=null,i=bs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ta(t,e){return t=Lm(t),e=Lm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],ss=0,ef=0;function Bl(){for(var t=ss,e=ef=ss=0;e<t;){var i=ui[e];ui[e++]=null;var r=ui[e];ui[e++]=null;var l=ui[e];ui[e++]=null;var c=ui[e];if(ui[e++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}c!==0&&Om(i,l,c)}}function Fl(t,e,i,r){ui[ss++]=t,ui[ss++]=e,ui[ss++]=i,ui[ss++]=r,ef|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function nf(t,e,i,r){return Fl(t,e,i,r),Hl(t)}function _r(t,e){return Fl(t,null,null,e),Hl(t)}function Om(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Dn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Hl(t){if(50<Vo)throw Vo=0,wu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var os={};function jy(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,e,i,r){return new jy(t,e,i,r)}function af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ea(t,e){var i=t.alternate;return i===null?(i=Vn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function zm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Gl(t,e,i,r,l,c){var _=0;if(r=t,typeof r=="function")af(r)&&(_=1);else if(typeof r=="string")_=yM(t,i,Ct.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case yt:return t=Vn(31,i,e,l),t.elementType=yt,t.lanes=c,t;case k:return vr(i.children,l,c,e);case nt:_=8,l|=24;break;case ct:return t=Vn(12,i,e,l|2),t.elementType=ct,t.lanes=c,t;case ut:return t=Vn(13,i,e,l),t.elementType=ut,t.lanes=c,t;case Y:return t=Vn(19,i,e,l),t.elementType=Y,t.lanes=c,t;case Jt:case I:return t=l|32,t=Vn(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ot:_=10;break t;case pt:_=9;break t;case H:_=11;break t;case q:_=14;break t;case at:_=16,r=null;break t}_=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Vn(_,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function vr(t,e,i,r){return t=Vn(7,t,r,e),t.lanes=i,t}function rf(t,e,i){return t=Vn(6,t,null,e),t.lanes=i,t}function Pm(t){var e=Vn(18,null,null,0);return e.stateNode=t,e}function sf(t,e,i){return e=Vn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Im=new WeakMap;function ci(t,e){if(typeof t=="object"&&t!==null){var i=Im.get(t);return i!==void 0?i:(e={value:t,source:e,stack:wt(e)},Im.set(t,e),e)}return{value:t,source:e,stack:wt(e)}}var ls=[],us=0,Vl=null,So=0,fi=[],di=0,Ra=null,Oi=1,zi="";function na(t,e){ls[us++]=So,ls[us++]=Vl,Vl=t,So=e}function Bm(t,e,i){fi[di++]=Oi,fi[di++]=zi,fi[di++]=Ra,Ra=t;var r=Oi;t=zi;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var c=32-Dn(e)+l;if(30<c){var _=l-l%5;c=(r&(1<<_)-1).toString(32),r>>=_,l-=_,Oi=1<<32-Dn(e)+l|i<<l|r,zi=c+t}else Oi=1<<c|i<<l|r,zi=t}function kl(t){t.return!==null&&(na(t,1),Bm(t,1,0))}function of(t){for(;t===Vl;)Vl=ls[--us],ls[us]=null,So=ls[--us],ls[us]=null;for(;t===Ra;)Ra=fi[--di],fi[di]=null,zi=fi[--di],fi[di]=null,Oi=fi[--di],fi[di]=null}function Fm(t,e){fi[di++]=Oi,fi[di++]=zi,fi[di++]=Ra,Oi=e.id,zi=e.overflow,Ra=t}var yn=null,Ke=null,Se=!1,Ca=null,hi=!1,lf=Error(s(519));function wa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(ci(e,t)),lf}function Hm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Nt]=t,e[Zt]=r,i){case"dialog":be("cancel",e),be("close",e);break;case"iframe":case"object":case"embed":be("load",e);break;case"video":case"audio":for(i=0;i<Xo.length;i++)be(Xo[i],e);break;case"source":be("error",e);break;case"img":case"image":case"link":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"input":be("invalid",e),Jp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",e);break;case"textarea":be("invalid",e),tm(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||o0(e.textContent,i)?(r.popover!=null&&(be("beforetoggle",e),be("toggle",e)),r.onScroll!=null&&be("scroll",e),r.onScrollEnd!=null&&be("scrollend",e),r.onClick!=null&&(e.onclick=Li),e=!0):e=!1,e||wa(t,!0)}function Xl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:yn=yn.return}}function cs(t){if(t!==yn)return!1;if(!Se)return Xl(t),Se=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Bd(t.type,t.memoizedProps)),i=!i),i&&Ke&&wa(t),Xl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=A0(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=A0(t)}else e===27?(e=Ke,qa(t.type)?(t=Yd,Yd=null,Ke=t):Ke=e):Ke=yn?mi(t.stateNode.nextSibling):null;return!0}function xr(){Ke=yn=null,Se=!1}function uf(){var t=Ca;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Ca=null),t}function Mo(t){Ca===null?Ca=[t]:Ca.push(t)}var cf=$t(null),yr=null,ia=null;function Da(t,e,i){Lt(cf,e._currentValue),e._currentValue=i}function aa(t){t._currentValue=cf.current,zt(cf)}function ql(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function ff(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var _=l.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=l;for(var L=0;L<e.length;L++)if(T.context===e[L]){c.lanes|=i,T=c.alternate,T!==null&&(T.lanes|=i),ql(c.return,i,t),r||(_=null);break t}c=T.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,c=_.alternate,c!==null&&(c.lanes|=i),ql(_,i,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),ql(l.return,i,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Sr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=l.type;Qn(l.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(l===ge.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}l=l.return}return t!==null&&ff(e,t,i,r),e.flags|=262144,t!==null}function jl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){yr=t,ia=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Gm(yr,t)}function Yl(t,e){return yr===null&&Mr(t),Gm(t,e)}function Gm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ia===null){if(t===null)throw Error(s(308));ia=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ia=ia.next=e;return i}var Yy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},Wy=o.unstable_scheduleCallback,Zy=o.unstable_NormalPriority,un={$$typeof:ot,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new Yy,data:new Map,refCount:0}}function Eo(t){t.refCount--,t.refCount===0&&Wy(Zy,function(){t.controller.abort()})}function Vm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var To=null;function Ky(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var bo=null,hf=0,Er=0,fs=null;function Qy(t,e){if(bo===null){var i=bo=[];hf=0,Er=wd(),fs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return hf++,e.then(km,km),e}function km(){if(--hf===0&&(To=null,bo!==null)){fs!==null&&(fs.status="fulfilled");var t=bo;bo=null,Er=0,fs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Jy(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Xm=Et.S;Et.S=function(t,e){if(P_=X(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Qy(t,e),To!==null)for(var i=ws;i!==null;)Vm(i,To),i=i.next;if(i=t.types,i!==null){for(var r=ws;r!==null;)Vm(r,i),r=r.next;if(Er!==0){r=To,r===null&&(r=To=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Xm!==null&&Xm(t,e)};var Tr=$t(null);function pf(){var t=Tr.current;return t!==null?t:We.pooledCache}function Wl(t,e){e===null?Lt(Tr,Tr.current):Lt(Tr,e.pool)}function qm(){var t=pf();return t===null?null:{parent:un._currentValue,pool:t}}var ds=Error(s(460)),mf=Error(s(474)),Zl=Error(s(542)),Kl={then:function(){}};function jm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ym(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Li,Li),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Zm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Li,Li);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Zm(t),t}throw Ar=e,ds}}function br(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,ds):i}}var Ar=null;function Wm(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function Zm(t){if(t===ds||t===Zl)throw Error(s(483))}var hs=null,Ao=0;function Ql(t){var e=Ao;return Ao+=1,hs===null&&(hs=[]),Ym(hs,t,e)}function Ua(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Jl(t,e){throw e.$$typeof===j?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Km(t){function e(Z,G){if(t){var et=Z.deletions;et===null?(Z.deletions=[G],Z.flags|=16):et.push(G)}}function i(Z,G){if(!t)return null;for(;G!==null;)e(Z,G),G=G.sibling;return null}function r(Z){for(var G=new Map;Z!==null;)Z.key===null?G.set(Z.index,Z):G.set(Z.key,Z),Z=Z.sibling;return G}function l(Z,G){return Z=ea(Z,G),Z.index=0,Z.sibling=null,Z}function c(Z,G,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<G?(Z.flags|=2,G):et):(Z.flags|=134217730,G)):(Z.flags|=1048576,G)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function T(Z,G,et,vt){return G===null||G.tag!==6?(G=rf(et,Z.mode,vt),G.return=Z,G):(G=l(G,et),G.return=Z,G)}function L(Z,G,et,vt){var qt=et.type;return qt===k?(Z=st(Z,G,et.props.children,vt,et.key),Ua(Z,et),Z):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===at&&br(qt)===G.type)?(G=l(G,et.props),Ua(G,et),G.return=Z,G):(G=Gl(et.type,et.key,et.props,null,Z.mode,vt),Ua(G,et),G.return=Z,G)}function K(Z,G,et,vt){return G===null||G.tag!==4||G.stateNode.containerInfo!==et.containerInfo||G.stateNode.implementation!==et.implementation?(G=sf(et,Z.mode,vt),G.return=Z,G):(G=l(G,et.children||[]),G.return=Z,G)}function st(Z,G,et,vt,qt){return G===null||G.tag!==7?(G=vr(et,Z.mode,vt,qt),G.return=Z,G):(G=l(G,et),G.return=Z,G)}function xt(Z,G,et){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=rf(""+G,Z.mode,et),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case w:return et=Gl(G.type,G.key,G.props,null,Z.mode,et),Ua(et,G),et.return=Z,et;case C:return G=sf(G,Z.mode,et),G.return=Z,G;case at:return G=br(G),xt(Z,G,et)}if(At(G)||rt(G))return G=vr(G,Z.mode,et,null),G.return=Z,G;if(typeof G.then=="function")return xt(Z,Ql(G),et);if(G.$$typeof===ot)return xt(Z,Yl(Z,G),et);Jl(Z,G)}return null}function W(Z,G,et,vt){var qt=G!==null?G.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return qt!==null?null:T(Z,G,""+et,vt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case w:return et.key===qt?L(Z,G,et,vt):null;case C:return et.key===qt?K(Z,G,et,vt):null;case at:return et=br(et),W(Z,G,et,vt)}if(At(et)||rt(et))return qt!==null?null:st(Z,G,et,vt,null);if(typeof et.then=="function")return W(Z,G,Ql(et),vt);if(et.$$typeof===ot)return W(Z,G,Yl(Z,et),vt);Jl(Z,et)}return null}function it(Z,G,et,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return Z=Z.get(et)||null,T(G,Z,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case w:return Z=Z.get(vt.key===null?et:vt.key)||null,L(G,Z,vt,qt);case C:return Z=Z.get(vt.key===null?et:vt.key)||null,K(G,Z,vt,qt);case at:return vt=br(vt),it(Z,G,et,vt,qt)}if(At(vt)||rt(vt))return Z=Z.get(et)||null,st(G,Z,vt,qt,null);if(typeof vt.then=="function")return it(Z,G,et,Ql(vt),qt);if(vt.$$typeof===ot)return it(Z,G,et,Yl(G,vt),qt);Jl(G,vt)}return null}function Pt(Z,G,et,vt){for(var qt=null,Ce=null,ne=G,ue=G=0,dn=null;ne!==null&&ue<et.length;ue++){ne.index>ue?(dn=ne,ne=null):dn=ne.sibling;var De=W(Z,ne,et[ue],vt);if(De===null){ne===null&&(ne=dn);break}t&&ne&&De.alternate===null&&e(Z,ne),G=c(De,G,ue),Ce===null?qt=De:Ce.sibling=De,Ce=De,ne=dn}if(ue===et.length)return i(Z,ne),Se&&na(Z,ue),qt;if(ne===null){for(;ue<et.length;ue++)ne=xt(Z,et[ue],vt),ne!==null&&(G=c(ne,G,ue),Ce===null?qt=ne:Ce.sibling=ne,Ce=ne);return Se&&na(Z,ue),qt}for(ne=r(ne);ue<et.length;ue++)dn=it(ne,Z,ue,et[ue],vt),dn!==null&&(t&&(De=dn.alternate,De!==null&&ne.delete(De.key===null?ue:De.key)),G=c(dn,G,ue),Ce===null?qt=dn:Ce.sibling=dn,Ce=dn);return t&&ne.forEach(function(Ka){return e(Z,Ka)}),Se&&na(Z,ue),qt}function Kt(Z,G,et,vt){if(et==null)throw Error(s(151));for(var qt=null,Ce=null,ne=G,ue=G=0,dn=null,De=et.next();ne!==null&&!De.done;ue++,De=et.next()){ne.index>ue?(dn=ne,ne=null):dn=ne.sibling;var Ka=W(Z,ne,De.value,vt);if(Ka===null){ne===null&&(ne=dn);break}t&&ne&&Ka.alternate===null&&e(Z,ne),G=c(Ka,G,ue),Ce===null?qt=Ka:Ce.sibling=Ka,Ce=Ka,ne=dn}if(De.done)return i(Z,ne),Se&&na(Z,ue),qt;if(ne===null){for(;!De.done;ue++,De=et.next())De=xt(Z,De.value,vt),De!==null&&(G=c(De,G,ue),Ce===null?qt=De:Ce.sibling=De,Ce=De);return Se&&na(Z,ue),qt}for(ne=r(ne);!De.done;ue++,De=et.next())De=it(ne,Z,ue,De.value,vt),De!==null&&(t&&(dn=De.alternate,dn!==null&&ne.delete(dn.key===null?ue:dn.key)),G=c(De,G,ue),Ce===null?qt=De:Ce.sibling=De,Ce=De);return t&&ne.forEach(function(NM){return e(Z,NM)}),Se&&na(Z,ue),qt}function pe(Z,G,et,vt){if(typeof et=="object"&&et!==null&&et.type===k&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case w:t:{for(var qt=et.key;G!==null;){if(G.key===qt){if(qt=et.type,qt===k){if(G.tag===7){i(Z,G.sibling),vt=l(G,et.props.children),Ua(vt,et),vt.return=Z,Z=vt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===at&&br(qt)===G.type){i(Z,G.sibling),vt=l(G,et.props),Ua(vt,et),vt.return=Z,Z=vt;break t}i(Z,G);break}else e(Z,G);G=G.sibling}et.type===k?(vt=vr(et.props.children,Z.mode,vt,et.key),Ua(vt,et),vt.return=Z,Z=vt):(vt=Gl(et.type,et.key,et.props,null,Z.mode,vt),Ua(vt,et),vt.return=Z,Z=vt)}return _(Z);case C:t:{for(qt=et.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===et.containerInfo&&G.stateNode.implementation===et.implementation){i(Z,G.sibling),vt=l(G,et.children||[]),vt.return=Z,Z=vt;break t}else{i(Z,G);break}else e(Z,G);G=G.sibling}vt=sf(et,Z.mode,vt),vt.return=Z,Z=vt}return _(Z);case at:return et=br(et),pe(Z,G,et,vt)}if(At(et))return Pt(Z,G,et,vt);if(rt(et)){if(qt=rt(et),typeof qt!="function")throw Error(s(150));return et=qt.call(et),Kt(Z,G,et,vt)}if(typeof et.then=="function")return pe(Z,G,Ql(et),vt);if(et.$$typeof===ot)return pe(Z,G,Yl(Z,et),vt);Jl(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,G!==null&&G.tag===6?(i(Z,G.sibling),vt=l(G,et),vt.return=Z,Z=vt):(i(Z,G),vt=rf(et,Z.mode,vt),vt.return=Z,Z=vt),_(Z)):i(Z,G)}return function(Z,G,et,vt){try{Ao=0;var qt=pe(Z,G,et,vt);return hs=null,qt}catch(ne){if(ne===ds||ne===Zl)throw ne;var Ce=Vn(29,ne,null,Z.mode);return Ce.lanes=vt,Ce.return=Z,Ce}}}var Rr=Km(!0),Qm=Km(!1),Na=!1;function gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _f(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Oa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Hl(t),Om(t,null,i),e}return Fl(t,r,e,i),Hl(t)}function Ro(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Q(t,i)}}function vf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=_:c=c.next=_,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var xf=!1;function Co(){if(xf){var t=fs;if(t!==null)throw t}}function wo(t,e,i,r){xf=!1;var l=t.updateQueue;Na=!1;var c=l.firstBaseUpdate,_=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var L=T,K=L.next;L.next=null,_===null?c=K:_.next=K,_=L;var st=t.alternate;st!==null&&(st=st.updateQueue,T=st.lastBaseUpdate,T!==_&&(T===null?st.firstBaseUpdate=K:T.next=K,st.lastBaseUpdate=L))}if(c!==null){var xt=l.baseState;_=0,st=K=L=null,T=c;do{var W=T.lane&-536870913,it=W!==T.lane;if(it?(Re&W)===W:(r&W)===W){W!==0&&W===Er&&(xf=!0),st!==null&&(st=st.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Pt=t,Kt=T;W=e;var pe=i;switch(Kt.tag){case 1:if(Pt=Kt.payload,typeof Pt=="function"){xt=Pt.call(pe,xt,W);break t}xt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Kt.payload,W=typeof Pt=="function"?Pt.call(pe,xt,W):Pt,W==null)break t;xt=P({},xt,W);break t;case 2:Na=!0}}W=T.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[W]:it.push(W))}else it={lane:W,tag:T.tag,payload:T.payload,callback:T.callback,next:null},st===null?(K=st=it,L=xt):st=st.next=it,_|=W;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;it=T,T=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);st===null&&(L=xt),l.baseState=L,l.firstBaseUpdate=K,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),Ga|=_,t.lanes=_,t.memoizedState=xt}}function Jm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function $m(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Jm(i[t],e)}var za=$t(null),$l=$t(0);function tg(t,e){t=ua,Lt($l,t),Lt(za,e),ua=t|e.baseLanes}function yf(){Lt($l,ua),Lt(za,za.current)}function Sf(){ua=$l.current,zt(za),zt($l)}var bn=$t(null),Nn=null;function Pa(t){var e=t.alternate;Lt(An,An.current&1),Lt(bn,t),Nn===null&&(e===null||za.current!==null||e.memoizedState!==null)&&(Nn=t)}function Mf(t){Lt(An,An.current),Lt(bn,t),Nn===null&&(Nn=t)}function eg(t){t.tag===22?(Lt(An,An.current),Lt(bn,t),Nn===null&&(Nn=t)):Ia()}function Ia(){Lt(An,An.current),Lt(bn,bn.current)}function Jn(t){zt(bn),Nn===t&&(Nn=null),zt(An)}var An=$t(0);function Do(t,e){Lt(bn,bn.current),Lt(An,e)}function Ef(t){zt(An),zt(bn),Nn===t&&(Nn=null)}function tu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||qd(i)||jd(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ra=0,he=null,qe=null,cn=null,eu=!1,ps=!1,Cr=!1,nu=0,Uo=0,ms=null,$y=0;function an(){throw Error(s(321))}function Tf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Qn(t[i],e[i]))return!1;return!0}function bf(t,e,i,r,l,c){return ra=c,he=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?Bg:Fg,Cr=!1,c=i(r,l),Cr=!1,ps&&(c=ig(e,i,r,l)),ng(t),c}function ng(t){Et.H=uu;var e=qe!==null&&qe.next!==null;if(ra=0,cn=qe=he=null,eu=!1,Uo=0,ms=null,e)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&jl(t)&&(fn=!0))}function ig(t,e,i,r){he=t;var l=0;do{if(ps&&(ms=null),Uo=0,ps=!1,25<=l)throw Error(s(301));if(l+=1,cn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=oS,c=e(i,r)}while(ps);return c}function tS(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?No(e):e,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(he.flags|=1024),e}function Af(){var t=nu!==0;return nu=0,t}function Rf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Cf(t){if(eu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}eu=!1}ra=0,cn=qe=he=null,ps=!1,Uo=nu=0,ms=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?he.memoizedState=cn=t:cn=cn.next=t,cn}function sn(){if(qe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var e=cn===null?he.memoizedState:cn.next;if(e!==null)cn=e,qe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},cn===null?he.memoizedState=cn=t:cn=cn.next=t}return cn}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(t){var e=Uo;return Uo+=1,ms===null&&(ms=[]),t=Ym(ms,t,e),e=he,(cn===null?e.memoizedState:cn.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?Bg:Fg),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return No(t);if(t.$$typeof===ht)return;if(t.$$typeof===ot)return Tn(t)}throw Error(s(438,String(t)))}function wf(t){var e=null,i=he.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=iu(),he.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Wt;return e.index++,i}function sa(t,e){return typeof e=="function"?e(t):e}function ru(t){var e=sn();return Df(e,qe,t)}function Df(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var _=l.next;l.next=c.next,c.next=_}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var T=_=null,L=null,K=e,st=!1;do{var xt=K.lane&-536870913;if(xt!==K.lane?(Re&xt)===xt:(ra&xt)===xt){var W=K.revertLane;if(W===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),xt===Er&&(st=!0);else if((ra&W)===W){K=K.next,W===Er&&(st=!0);continue}else xt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},L===null?(T=L=xt,_=c):L=L.next=xt,he.lanes|=W,Ga|=W;xt=K.action,Cr&&i(c,xt),c=K.hasEagerState?K.eagerState:i(c,xt)}else W={lane:xt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},L===null?(T=L=W,_=c):L=L.next=W,he.lanes|=xt,Ga|=xt;K=K.next}while(K!==null&&K!==e);if(L===null?_=c:L.next=T,!Qn(c,t.memoizedState)&&(fn=!0,st&&(i=fs,i!==null)))throw i;t.memoizedState=c,t.baseState=_,t.baseQueue=L,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Uf(t){var e=sn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do c=t(c,_.action),_=_.next;while(_!==l);Qn(c,e.memoizedState)||(fn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function ag(t,e,i){var r=he,l=sn(),c=Se;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var _=!Qn((qe||l).memoizedState,i);if(_&&(l.memoizedState=i,fn=!0),l=l.queue,Of(og.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||_||cn!==null&&(cn.memoizedState.tag&1)!==0,gs(t?9:8,{destroy:void 0},sg.bind(null,r,l,i,e),null),t){if(r.flags|=2048,We===null)throw Error(s(349));c||(ra&127)!==0||rg(r,e,i)}return i}function rg(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=he.updateQueue,e===null?(e=iu(),he.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function sg(t,e,i,r){e.value=i,e.getSnapshot=r,lg(e)&&ug(t)}function og(t,e,i){return i(function(){lg(e)&&ug(t)})}function lg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Qn(t,i)}catch{return!0}}function ug(t){var e=_r(t,2);e!==null&&jn(e,t,2)}function Nf(t){var e=In();if(typeof t=="function"){var i=t;if(t=i(),Cr){pn(!0);try{i()}finally{pn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e}function cg(t,e,i,r){return t.baseState=i,Df(t,qe,typeof r=="function"?r:sa)}function eS(t,e,i,r,l){if(lu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,fg(e,c)):(c.next=i.next,e.pending=i.next=c)}}function fg(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,_={};_.types=c!==null?c.types:null,Et.T=_;try{var T=i(l,r),L=Et.S;L!==null&&L(_,T),dg(t,e,T)}catch(K){Lf(t,e,K)}finally{c!==null&&_.types!==null&&(c.types=_.types),Et.T=c}}else try{c=i(l,r),dg(t,e,c)}catch(K){Lf(t,e,K)}}function dg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){hg(t,e,r)},function(r){return Lf(t,e,r)}):hg(t,e,i)}function hg(t,e,i){e.status="fulfilled",e.value=i,pg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,fg(t,i)))}function Lf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,pg(e),e=e.next;while(e!==r)}t.action=null}function pg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function mg(t,e){return e}function gg(t,e){if(Se){var i=We.formState;if(i!==null){t:{var r=he;if(Se){if(Ke){e:{for(var l=Ke,c=hi;l.nodeType!==8;){if(!c){l=null;break e}if(l=mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ke=mi(l.nextSibling),r=l.data==="F!";break t}}wa(r)}r=!1}r&&(e=i[0])}}return i=In(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mg,lastRenderedState:e},i.queue=r,i=zg.bind(null,he,r),r.dispatch=i,r=Nf(!1),c=Ff.bind(null,he,!1,r.queue),r=In(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=eS.bind(null,he,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function _g(t){var e=sn();return vg(e,qe,t)}function vg(t,e,i){if(e=Df(t,e,mg)[0],t=ru(sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=No(e)}catch(_){throw _===ds?Zl:_}else r=e;e=sn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(he.flags|=2048,gs(9,{destroy:void 0},nS.bind(null,l,i),null)),[r,c,t]}function nS(t,e){t.action=e}function xg(t){var e=sn(),i=qe;if(i!==null)return vg(e,i,t);sn(),e=e.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function gs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=he.updateQueue,e===null&&(e=iu(),he.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function yg(){return sn().memoizedState}function su(t,e,i,r){var l=In();he.flags|=t,l.memoizedState=gs(1|e,{destroy:void 0},i,r===void 0?null:r)}function ou(t,e,i,r){var l=sn();r=r===void 0?null:r;var c=l.memoizedState.inst;qe!==null&&r!==null&&Tf(r,qe.memoizedState.deps)?l.memoizedState=gs(e,c,i,r):(he.flags|=t,l.memoizedState=gs(1|e,c,i,r))}function Sg(t,e){su(8390656,8,t,e)}function Of(t,e){ou(2048,8,t,e)}function iS(t){he.flags|=4;var e=he.updateQueue;if(e===null)e=iu(),he.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function Mg(t){var e=sn().memoizedState;return iS({ref:e,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Eg(t,e){return ou(4,2,t,e)}function Tg(t,e){return ou(4,4,t,e)}function bg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ag(t,e,i){i=i!=null?i.concat([t]):null,ou(4,4,bg.bind(null,e,t),i)}function zf(){}function Rg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Tf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Cg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Tf(e,r[1]))return r[0];if(r=t(),Cr){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,e],r}function Pf(t,e,i){return i===void 0||(ra&1073741824)!==0&&(Re&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=B_(),he.lanes|=t,Ga|=t,i)}function wg(t,e,i,r){return Qn(i,e)?i:za.current!==null?(t=Pf(t,i,r),Qn(t,e)||(fn=!0),t):(ra&106)===0||(ra&1073741824)!==0&&(Re&261930)===0?(fn=!0,t.memoizedState=i):(t=B_(),he.lanes|=t,Ga|=t,e)}function Dg(t,e,i,r,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var _=Et.T,T={};T.types=_!==null?_.types:null,Et.T=T,Ff(t,!1,e,i);try{var L=l(),K=Et.S;if(K!==null&&K(T,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var st=Jy(L,r);Lo(t,e,st,ni(t))}else Lo(t,e,r,ni(t))}catch(xt){Lo(t,e,{then:function(){},status:"rejected",reason:xt},ni())}finally{Gt.p=c,_!==null&&T.types!==null&&(_.types=T.types),Et.T=_}}function aS(){}function If(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Ug(t).queue;Dg(t,l,e,z,i===null?aS:function(){return Ng(t),i(r)})}function Ug(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:z},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Ng(t){var e=Ug(t);e.next===null&&(e=t.alternate.memoizedState),Lo(t,e.next.queue,{},ni())}function Bf(){return Tn(zs)}function Lg(){return sn().memoizedState}function Og(){return sn().memoizedState}function rS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ni();t=La(i);var r=Oa(e,t,i);r!==null&&(jn(r,e,i),Ro(r,e,i)),e={cache:df()},t.payload=e;return}e=e.return}}function sS(t,e,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},lu(t)?Pg(e,i):(i=nf(t,e,i,r),i!==null&&(jn(i,t,r),Ig(i,e,r)))}function zg(t,e,i){var r=ni();Lo(t,e,i,r)}function Lo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(lu(t))Pg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var _=e.lastRenderedState,T=c(_,i);if(l.hasEagerState=!0,l.eagerState=T,Qn(T,_))return Fl(t,e,l,0),We===null&&Bl(),!1}catch{}if(i=nf(t,e,l,r),i!==null)return jn(i,t,r),Ig(i,e,r),!0}return!1}function Ff(t,e,i,r){if(r={lane:2,revertLane:wd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(e)throw Error(s(479))}else e=nf(t,i,r,2),e!==null&&jn(e,t,2)}function lu(t){var e=t.alternate;return t===he||e!==null&&e===he}function Pg(t,e){ps=eu=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Ig(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Q(t,i)}}var uu={readContext:Tn,use:au,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Bg={readContext:Tn,use:au,useCallback:function(t,e){return In().memoizedState=[t,e===void 0?null:e],t},useContext:Tn,useEffect:Sg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,su(4194308,4,bg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return su(4194308,4,t,e)},useInsertionEffect:function(t,e){su(4,2,t,e)},useMemo:function(t,e){var i=In();e=e===void 0?null:e;var r=t();if(Cr){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=In();if(i!==void 0){var l=i(e);if(Cr){pn(!0);try{i(e)}finally{pn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=sS.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var e=In();return t={current:t},e.memoizedState=t},useState:function(t){t=Nf(t);var e=t.queue,i=zg.bind(null,he,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:zf,useDeferredValue:function(t,e){var i=In();return Pf(i,t,e)},useTransition:function(){var t=Nf(!1);return t=Dg.bind(null,he,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=he,l=In();if(Se){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),We===null)throw Error(s(349));(Re&127)!==0||rg(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,Sg(og.bind(null,r,c,t),[t]),r.flags|=2048,gs(9,{destroy:void 0},sg.bind(null,r,c,i,e),null),i},useId:function(){var t=In(),e=We.identifierPrefix;if(Se){var i=zi,r=Oi;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=nu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=$y++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Bf,useFormState:gg,useActionState:gg,useOptimistic:function(t){var e=In();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Ff.bind(null,he,!0,i),i.dispatch=e,[t,e]},useMemoCache:wf,useCacheRefresh:function(){return In().memoizedState=rS.bind(null,he)},useEffectEvent:function(t){var e=In(),i={impl:t};return e.memoizedState=i,function(){if((Ie&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Fg={readContext:Tn,use:au,useCallback:Rg,useContext:Tn,useEffect:Of,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:ru,useRef:yg,useState:function(){return ru(sa)},useDebugValue:zf,useDeferredValue:function(t,e){var i=sn();return wg(i,qe.memoizedState,t,e)},useTransition:function(){var t=ru(sa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:No(t),e]},useSyncExternalStore:ag,useId:Lg,useHostTransitionStatus:Bf,useFormState:_g,useActionState:_g,useOptimistic:function(t,e){var i=sn();return cg(i,qe,t,e)},useMemoCache:wf,useCacheRefresh:Og,useEffectEvent:Mg},oS={readContext:Tn,use:au,useCallback:Rg,useContext:Tn,useEffect:Of,useImperativeHandle:Ag,useInsertionEffect:Eg,useLayoutEffect:Tg,useMemo:Cg,useReducer:Uf,useRef:yg,useState:function(){return Uf(sa)},useDebugValue:zf,useDeferredValue:function(t,e){var i=sn();return qe===null?Pf(i,t,e):wg(i,qe.memoizedState,t,e)},useTransition:function(){var t=Uf(sa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:No(t),e]},useSyncExternalStore:ag,useId:Lg,useHostTransitionStatus:Bf,useFormState:xg,useActionState:xg,useOptimistic:function(t,e){var i=sn();return qe!==null?cg(i,qe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:wf,useCacheRefresh:Og,useEffectEvent:Mg};function Hf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:P({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Gf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ni(),l=La(r);l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(jn(e,t,r),Ro(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ni(),l=La(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(jn(e,t,r),Ro(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ni(),r=La(i);r.tag=2,e!=null&&(r.callback=e),e=Oa(t,r,i),e!==null&&(jn(e,t,i),Ro(e,t,i))}};function Hg(t,e,i,r,l,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):e.prototype&&e.prototype.isPureReactComponent?!xo(i,r)||!xo(l,c):!0}function Gg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Gf.enqueueReplaceState(e,e.state,null)}function wr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Vg(t){Il(t)}function kg(t){console.error(t)}function Xg(t){Il(t)}function cu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function qg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Vf(t,e,i){return i=La(i),i.tag=3,i.payload={element:null},i.callback=function(){cu(t,e)},i}function jg(t){return t=La(t),t.tag=3,t}function Yg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){qg(e,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){qg(e,i,r),typeof l!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function lS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Sr(e,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Uu():i.alternate===null&&rn===0&&(rn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Kl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Ad(t,r,l)),!1;case 22:return i.flags|=65536,r===Kl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Ad(t,r,l)),!1}throw Error(s(435,i.tag))}return Ad(t,r,l),Uu(),!1}if(Se)return e=bn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==lf&&(t=Error(s(422),{cause:r}),Mo(ci(t,i)))):(r!==lf&&(e=Error(s(423),{cause:r}),Mo(ci(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=ci(r,i),l=Vf(t.stateNode,r,l),vf(t,l),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=ci(c,i),Go===null?Go=[c]:Go.push(c),rn!==4&&(rn=2),e===null)return!0;r=ci(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Vf(i.stateNode,r,t),vf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Va===null||!Va.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=jg(l),Yg(l,t,i,r),vf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var kf=Error(s(461)),fn=!1;function gn(t,e,i,r){e.child=t===null?Qm(e,null,i,r):Rr(e,t.child,i,r)}function Wg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Mr(e),r=bf(t,e,i,_,c,l),T=Af(),t!==null&&!fn?(Rf(t,e,l),oa(t,e,l)):(Se&&T&&kl(e),e.flags|=1,gn(t,e,r,l),e.child)}function Zg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!af(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Kg(t,e,c,r,l)):(t=Gl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Qf(t,l)){var _=c.memoizedProps;if(i=i.compare,i=i!==null?i:xo,i(_,r)&&t.ref===e.ref)return oa(t,e,l)}return e.flags|=1,t=ea(c,r),t.ref=e.ref,t.return=e,e.child=t}function Kg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(xo(c,r)&&t.ref===e.ref)if(fn=!1,e.pendingProps=r=c,Qf(t,l))(t.flags&131072)!==0&&(fn=!0);else return e.lanes=t.lanes,oa(t,e,l)}return Xf(t,e,i,r,l)}function Qg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Jg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Wl(e,c!==null?c.cachePool:null),c!==null?tg(e,c):yf(),eg(e);else return r=e.lanes=536870912,Jg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Wl(e,c.cachePool),tg(e,c),Ia(),e.memoizedState=null):(t!==null&&Wl(e,null),yf(),Ia());return gn(t,e,l,i),e.child}function Oo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Jg(t,e,i,r,l){var c=pf();return c=c===null?null:{parent:un._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Wl(e,null),yf(),eg(e),t!==null&&Sr(t,e,r,!0),e.childLanes=l,null}function fu(t,e){return e=du({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function $g(t,e,i){return Rr(e,t.child,null,i),t=fu(e,e.pendingProps),t.flags|=2,Jn(e),e.memoizedState=null,t}function uS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=fu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Oo(null,t);if(Mf(e),(t=Ke)?(t=b0(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Pm(t),i.return=e,e.child=i,yn=e,Ke=null)):t=null,t===null)throw wa(e);return e.lanes=536870912,null}return fu(e,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Mf(e),l)if(e.flags&256)e.flags&=-257,e=$g(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(fn||Sr(t,e,i,!1),l=(i&t.childLanes)!==0,fn||l){if(za.current===null){if(r=We,r!==null&&(_=ft(r,i),_!==0&&_!==c.retryLane))throw c.retryLane=_,_r(t,_),jn(r,t,_),kf;Uu()}e=$g(t,e,i)}else t=c.treeContext,Ke=mi(_.nextSibling),yn=e,Se=!0,Ca=null,hi=!1,t!==null&&Fm(e,t),e=fu(e,r),e.flags|=134221824;return e}return t=ea(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function _s(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Xf(t,e,i,r,l){return Mr(e),i=bf(t,e,i,r,void 0,l),r=Af(),t!==null&&!fn?(Rf(t,e,l),oa(t,e,l)):(Se&&r&&kl(e),e.flags|=1,gn(t,e,i,l),e.child)}function t_(t,e,i,r,l,c){return Mr(e),e.updateQueue=null,i=ig(e,r,i,l),ng(t),r=Af(),t!==null&&!fn?(Rf(t,e,c),oa(t,e,c)):(Se&&r&&kl(e),e.flags|=1,gn(t,e,i,c),e.child)}function e_(t,e,i,r,l){if(Mr(e),e.stateNode===null){var c=os,_=i.contextType;typeof _=="object"&&_!==null&&(c=Tn(_)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Gf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},gf(e),_=i.contextType,c.context=typeof _=="object"&&_!==null?Tn(_):os,c.state=e.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Hf(e,i,_,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Gf.enqueueReplaceState(c,c.state,null),wo(e,r,c,l),Co(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var T=e.memoizedProps,L=wr(i,T);c.props=L;var K=c.context,st=i.contextType;_=os,typeof st=="object"&&st!==null&&(_=Tn(st));var xt=i.getDerivedStateFromProps;st=typeof xt=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=e.pendingProps!==T,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||K!==_)&&Gg(e,c,r,_),Na=!1;var W=e.memoizedState;c.state=W,wo(e,r,c,l),Co(),K=e.memoizedState,T||W!==K||Na?(typeof xt=="function"&&(Hf(e,i,xt,r),K=e.memoizedState),(L=Na||Hg(e,i,L,r,W,K,_))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=K),c.props=r,c.state=K,c.context=_,r=L):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,_f(t,e),_=e.memoizedProps,st=wr(i,_),c.props=st,xt=e.pendingProps,W=c.context,K=i.contextType,L=os,typeof K=="object"&&K!==null&&(L=Tn(K)),T=i.getDerivedStateFromProps,(K=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==xt||W!==L)&&Gg(e,c,r,L),Na=!1,W=e.memoizedState,c.state=W,wo(e,r,c,l),Co();var it=e.memoizedState;_!==xt||W!==it||Na||t!==null&&t.dependencies!==null&&jl(t.dependencies)?(typeof T=="function"&&(Hf(e,i,T,r),it=e.memoizedState),(st=Na||Hg(e,i,st,r,W,it,L)||t!==null&&t.dependencies!==null&&jl(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,L)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=it),c.props=r,c.state=it,c.context=L,r=st):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,_s(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Rr(e,t.child,null,l),e.child=Rr(e,null,i,l)):gn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=oa(t,e,l),t}function n_(t,e,i,r){return xr(),e.flags|=256,gn(t,e,i,r),e.child}var qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(t){return{baseLanes:t,cachePool:qm()}}function Yf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ei),t}function i_(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),_&&(l=!0,e.flags&=-129),_=(e.flags&32)!==0,e.flags&=-33,t===null){if(Se){if(l?Pa(e):Ia(),(t=Ke)?(t=b0(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Pm(t),i.return=e,e.child=i,yn=e,Ke=null)):t=null,t===null)throw wa(e);return jd(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ia(),l=e.mode,c=du({mode:"hidden",children:c},l),r=vr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=jf(i),r.childLanes=Yf(t,_,i),e.memoizedState=qf,Oo(null,r)):(Pa(e),Wf(e,c))}var T=t.memoizedState;if(T!==null){var L=T.dehydrated;if(L!==null)return cS(t,e,c,_,r,L,T,i)}return l?(Ia(),l=r.fallback,c=e.mode,T=t.child,L=T.sibling,r=ea(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,L!==null?l=ea(L,l):(l=vr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Oo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=jf(i):(c=l.cachePool,c!==null?(T=un._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=qm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Yf(t,_,i),e.memoizedState=qf,Oo(t.child,r)):(Pa(e),i=t.child,t=i.sibling,i=ea(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(_=e.deletions,_===null?(e.deletions=[t],e.flags|=16):_.push(t)),e.child=i,e.memoizedState=null,i)}function Wf(t,e){return e=du({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function du(t,e){return t=Vn(22,t,null,e),t.lanes=0,t}function hu(t,e,i){return Rr(e,t.child,null,i),t=Wf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cS(t,e,i,r,l,c,_,T){if(i)return e.flags&256?(Pa(e),e.flags&=-257,hu(t,e,T)):e.memoizedState!==null?(Ia(),e.child=t.child,e.flags|=128,null):(Ia(),c=l.fallback,_=e.mode,l=du({mode:"visible",children:l.children},_),c=vr(c,_,T,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Rr(e,t.child,null,T),l=e.child,l.memoizedState=jf(T),l.childLanes=Yf(t,r,T),e.memoizedState=qf,Oo(null,l));if(Pa(e),jd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Mo({value:l,source:null,stack:null})),hu(t,e,T)}if(fn||Sr(t,e,T,!1),r=(T&t.childLanes)!==0,fn||r){if(za.current!==null)return hu(t,e,T);if(r=We,r!==null&&(l=ft(r,T),l!==0&&l!==_.retryLane))throw _.retryLane=l,_r(t,l),jn(r,t,l),kf;return qd(c)||Uu(),hu(t,e,T)}return qd(c)?(e.flags|=192,e.child=t.child,null):(t=_.treeContext,Ke=mi(c.nextSibling),yn=e,Se=!0,Ca=null,hi=!1,t!==null&&Fm(e,t),e=Wf(e,l.children),e.flags|=134221824,e)}function a_(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),ql(t.return,e,i)}function r_(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&tu(i)===null&&(e=t),t=t.sibling}return e}function pu(t,e,i,r,l,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(_.isBackwards=e,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=c)}function Zf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Kf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var _=An.current;if(e.flags&128)return Do(e,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,e.flags|=128):_&=1,Do(e,_),l==="backwards"&&t!==null?(Zf(t),gn(t,e,r,i),Zf(t)):gn(t,e,r,i),r=Se?So:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&a_(t,i,e);else if(t.tag===19)a_(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=r_(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Zf(e)),pu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&tu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}pu(e,!0,i,null,c,r);break;case"together":pu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=r_(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),pu(e,!1,l,i,c,r)}return e.child}function s_(t,e,i){var r=e.pendingProps;return Da(e,e.type,r.value),gn(t,e,r.children,i),e.child}function oa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ga|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Sr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ea(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ea(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Qf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&jl(t)))}function fS(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),Da(e,un,t.memoizedState.cache),xr();break;case 27:case 5:$(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:Da(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Mf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Pa(e),e.flags|=128,null;r=Sr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?i_(t,e,i):(Pa(e),t=oa(t,e,i),t!==null?t.sibling:null)}Pa(e);break;case 19:if(e.flags&128)return Kf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Sr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Kf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Do(e,An.current),r)break;return null;case 22:return e.lanes=0,Qg(t,e,i,e.pendingProps);case 24:Da(e,un,t.memoizedState.cache)}return oa(t,e,i)}function o_(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)fn=!0;else{if(!Qf(t,i)&&(e.flags&128)===0)return fn=!1,fS(t,e,i);fn=(t.flags&131072)!==0}else fn=!1,Se&&(e.flags&1048576)!==0&&Bm(e,So,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=br(e.elementType),e.type=t,typeof t=="function")af(t)?(r=wr(t,r),e.tag=1,e=e_(null,e,t,r,i)):(e.tag=0,e=Xf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===H){e.tag=11,e=Wg(null,e,t,r,i);break t}else if(l===q){e.tag=14,e=Zg(null,e,t,r,i);break t}else if(l===ot){e.tag=10,e.type=t,e=s_(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return Xf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=wr(r,e.pendingProps),e_(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,_f(t,e),wo(e,r,null,i);var _=e.memoizedState;if(r=_.cache,Da(e,un,r),r!==c.cache&&ff(e,[un],i,!0),Co(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=n_(t,e,r,i);break t}else if(r!==l){l=ci(Error(s(424)),e),Mo(l),e=n_(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=mi(t.firstChild),yn=e,Se=!0,Ca=null,hi=!0,i=Qm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(xr(),r===l){e=oa(t,e,i);break t}gn(t,e,r,i)}e=e.child}return e;case 26:return _s(t,e),t===null?(i=N0(e.type,null,e.pendingProps,null))?e.memoizedState=i:Se||(e.stateNode=f0(e.type,e.pendingProps,Me.current,e)):e.memoizedState=N0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return $(e),t===null&&Se&&(r=e.stateNode=C0(e.type,e.pendingProps,Me.current),yn=e,hi=!0,l=Ke,qa(e.type)?(Yd=l,Ke=mi(r.firstChild)):Ke=l),gn(t,e,e.pendingProps.children,i),_s(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Se&&((l=r=Ke)&&(r=rM(r,e.type,e.pendingProps,hi),r!==null?(e.stateNode=r,yn=e,Ke=mi(r.firstChild),hi=!1,l=!0):l=!1),l||wa(e)),$(e),l=e.type,c=e.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,Bd(l,c)?r=null:_!==null&&Bd(l,_)&&(e.flags|=32),e.memoizedState!==null&&(l=bf(t,e,tS,null,null,i),zs._currentValue=l),_s(t,e),gn(t,e,r,i),e.child;case 6:return t===null&&Se&&((t=i=Ke)&&(i=sM(i,e.pendingProps,hi),i!==null?(e.stateNode=i,yn=e,Ke=null,t=!0):t=!1),t||wa(e)),null;case 13:return i_(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Rr(e,null,r,i):gn(t,e,r,i),e.child;case 11:return Wg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,_s(t,e),gn(t,e,r,i),e.child;case 8:return gn(t,e,e.pendingProps.children,i),e.child;case 12:return gn(t,e,e.pendingProps.children,i),e.child;case 10:return s_(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Mr(e),l=Tn(l),r=r(l),e.flags|=1,gn(t,e,r,i),e.child;case 14:return Zg(t,e,e.type,e.pendingProps,i);case 15:return Kg(t,e,e.type,e.pendingProps,i);case 19:return Kf(t,e,i);case 31:return uS(t,e,i);case 22:return Qg(t,e,i,e.pendingProps);case 24:return Mr(e),r=Tn(un),t===null?(l=pf(),l===null&&(l=We,c=df(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},gf(e),Da(e,un,l)):((t.lanes&i)!==0&&(_f(t,e),wo(e,null,null,i),Co()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Da(e,un,r)):(r=c.cache,Da(e,un,r),r!==l.cache&&ff(e,[un],i,!0))),gn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Se&&kl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:_s(t,e),gn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function la(t){t.flags|=4}function Jf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?P0(e,r):P0(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(V_())t.flags|=8192;else throw Ar=Kl,mf}else t.flags&=-16777217}function l_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!I0(e))if(V_())t.flags|=8192;else throw Ar=Kl,mf}function mu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Rl():536870912,t.lanes|=e,Ms|=e)}function zo(t,e){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Qe(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function dS(t,e,i){var r=e.pendingProps;switch(of(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(e),null;case 1:return Qe(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),aa(un),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(cs(e)?la(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,uf())),Qe(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(la(e),c!==null?(Qe(e),l_(e,c)):(Qe(e),Jf(e,l,null,r,i))):c?c!==t.memoizedState?(la(e),Qe(e),l_(e,c)):(Qe(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&la(e),Qe(e),Jf(e,l,t,r,i)),null;case 27:if(_t(e),i=Me.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Qe(e),e.subtreeFlags&=-33554433,null}t=Ct.current,cs(e)?Hm(e):(t=C0(l,r,i),e.stateNode=t,la(e))}return Qe(e),e.subtreeFlags&=-33554433,null;case 5:if(_t(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Qe(e),e.subtreeFlags&=-33554433,null}if(c=Ct.current,cs(e))Hm(e);else{var _=jo(Me.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}c[Nt]=e,c[Zt]=r;t:for(_=e.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break t;for(;_.sibling===null;){if(_.return===null||_.return===e)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}e.stateNode=c;t:switch(Cn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&la(e)}}return Qe(e),e.subtreeFlags&=-33554433,Jf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Me.current,cs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Nt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||o0(t.nodeValue,i)),t||wa(e,!0)}else t=jo(t).createTextNode(r),t[Nt]=e,e.stateNode=t}return Qe(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=cs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qe(e),t=!1}else i=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Jn(e),e):(Jn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Qe(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=cs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qe(e),l=!1}else l=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Jn(e),e):(Jn(e),null)}return Jn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),mu(e,e.updateQueue),Qe(e),null);case 4:return E(),t===null&&Ld(e.stateNode.containerInfo),e.flags|=67108864,Qe(e),null;case 10:return aa(e.type),Qe(e),null;case 19:if(Ef(e),r=e.memoizedState,r===null)return Qe(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)zo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=tu(t),c!==null){for(e.flags|=128,zo(r,!1),t=c.updateQueue,e.updateQueue=t,mu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)zm(i,t),i=i.sibling;return Do(e,An.current&1|2),Se&&na(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&X()>Ru&&(e.flags|=128,l=!0,zo(r,!1),e.lanes=4194304)}else{if(!l)if(t=tu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,mu(e,t),zo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Qe(e),null}else 2*X()-r.renderingStartTime>Ru&&i!==536870912&&(e.flags|=128,l=!0,zo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Se?Do(e,c):(i=c,Lt(bn,e),Lt(An,i),Nn===null&&(Nn=e)),Se&&na(e,r.treeForkCount),t}return Qe(e),null;case 22:case 23:return Jn(e),Sf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Qe(e),e.subtreeFlags&6&&(e.flags|=8192)):Qe(e),i=e.updateQueue,i!==null&&mu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&zt(Tr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),aa(un),Qe(e),null;case 25:return null;case 30:return e.flags|=33554432,Qe(e),null}throw Error(s(156,e.tag))}function hS(t,e){switch(of(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return aa(un),E(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return _t(e),null;case 31:if(e.memoizedState!==null){if(Jn(e),e.alternate===null)throw Error(s(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ef(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return E(),null;case 10:return aa(e.type),null;case 22:case 23:return Jn(e),Sf(),t!==null&&zt(Tr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return aa(un),null;case 25:return null;default:return null}}function u_(t,e){switch(of(e),e.tag){case 3:aa(un),E();break;case 26:case 27:case 5:_t(e);break;case 4:E();break;case 31:e.memoizedState!==null&&Jn(e);break;case 13:Jn(e);break;case 19:Ef(e);break;case 10:aa(e.type);break;case 22:case 23:Jn(e),Sf(),t!==null&&zt(Tr);break;case 24:aa(un)}}function Po(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,_=i.inst;r=c(),_.destroy=r}i=i.next}while(i!==l)}}catch(T){Ge(e,e.return,T)}}function Ba(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,l=e;var L=i,K=T;try{K()}catch(st){Ge(l,L,st)}}}r=r.next}while(r!==c)}}catch(st){Ge(e,e.return,st)}}function c_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{$m(e,i)}catch(r){Ge(t,t.return,r)}}}function f_(t,e,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ge(t,e,r)}}function Pi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=$i(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=v0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var _=new ii(t);p(t.child,!1,iM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(T){Ge(t,e,T)}}function Rn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ge(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ge(t,e,l)}else i.current=null}function gu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)T0(t.stateNode,e[i])}function d_(t){for(var e=t.return;e!==null&&(td(e)&&T0(t.stateNode,e.stateNode),!$f(e));)e=e.return}function Io(t){for(var e=t.return;e!==null&&(td(e)&&aM(t.stateNode,e.stateNode),!$f(e));)e=e.return}function $f(t){return t.tag===5||t.tag===3||t.tag===27}function td(t){return t&&t.tag===7&&t.stateNode!==null}function ed(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ge(t,t.return,l)}}function nd(t,e,i){try{var r=t.stateNode;FS(r,t.type,i,e),r[Zt]=e}catch(l){Ge(t,t.return,l)}}function h_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function id(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||h_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ad(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Li)),gu(t,r),Le=!0;else if(l!==4&&(l===27&&(gu(t,r),r=null,qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(ad(t,e,i,r),t=t.sibling;t!==null;)ad(t,e,i,r),t=t.sibling}function _u(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),gu(t,r),Le=!0;else if(l!==4&&(l===27&&(gu(t,r),r=null,qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(_u(t,e,i,r),t=t.sibling;t!==null;)_u(t,e,i,r),t=t.sibling}function p_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Cn(e,r,i),e[Nt]=t,e[Zt]=i}catch(c){Ge(t,t.return,c)}}var vu=!1,$n=null;function m_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}var Ii=null;function g_(){var t=Ii;return Ii=null,t}var kn=0;function vs(t,e,i,r,l){return kn=0,__(t.child,e,i,r,l)}function __(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=Gd(_);r.push(T),T.view&&(c=!0)}else c||Gd(_).view&&(c=!0);vu=!0,g0(_,kn===0?e:e+"_"+kn,i),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||__(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Bi(t,e){for(;t!==null;)t.tag===5?_0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Bi(t.child,e)),t=t.sibling}function xu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ta(e.default,e.share),e!=="none"&&(vs(t,i,e,null,!1)||Bi(t.child,!1))}t=t.sibling}}function rd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=$i(r,i),c=ta(r.default,i.paired?r.share:r.enter);c!=="none"?vs(t,l,c,null,!1)?(xu(t),i.paired||e||As(t,r.onEnter)):Bi(t.child,!1):xu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rd(t,e),t=t.sibling;else xu(t)}function sd(t){if($n!==null&&$n.size!==0){var e=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ta(i.default,i.share);if(c!=="none"&&(vs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,As(t,i.onShare)):Bi(t.child,!1)),e.delete(r),e.size===0)break}}}sd(t)}t=t.sibling}}}function od(t){if(t.tag===30){var e=t.memoizedProps,i=$i(e,t.stateNode),r=$n!==null?$n.get(i):void 0,l=ta(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(vs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),As(t,e.onShare)):As(t,e.onExit):Bi(t.child,!1)),$n!==null&&sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)od(t),t=t.sibling;else $n!==null&&sd(t)}function v_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=$i(e,t.stateNode);e=ta(e.default,e.update),t.flags&=-5,e!=="none"&&vs(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&v_(t);t=t.sibling}}function ld(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Bi(t.child,!1))}ld(t)}t=t.sibling}}function yu(t){if(t.tag===30)t.stateNode.paired=null,Bi(t.child,!1),ld(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yu(t),t=t.sibling;else ld(t)}function x_(t){for(t=t.child;t!==null;)t.tag===30?Bi(t.child,!1):(t.subtreeFlags&33554432)!==0&&x_(t),t=t.sibling}function ud(t,e,i,r,l,c,_){for(var T=!1;e!==null;){if(e.tag===5){var L=e.stateNode;if(c!==null&&kn<c.length){var K=c[kn],st=Gd(L);(K.view||st.view)&&(T=!0);var xt;if(xt=(t.flags&4)===0)if(st.clip)xt=!0;else{xt=K.rect;var W=st.rect;xt=xt.y!==W.y||xt.x!==W.x||xt.height!==W.height||xt.width!==W.width}xt&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&g0(L,kn===0?i:i+"_"+kn,l),T&&(t.flags&4)!==0||(Ii===null&&(Ii=[]),Ii.push(L,kn===0?r:r+"_"+kn,e.memoizedProps)),kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&_?t.flags|=e.flags&32:ud(t,e.child,i,r,l,c,_)&&(T=!0));e=e.sibling}return T}function y_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=$i(i,r),c=ta(i.default,i.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;kn=0,l=ud(r,T,l,l,c,_,!1),(t.flags&4)!==0&&l&&As(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&y_(t);t=t.sibling}}var Sn=!1,Fe=!1,Fi=!1,cd=!1,S_=typeof WeakSet=="function"?WeakSet:Set,Mn=null,Hi=!1,Bo=!1,Su=!1,fd=!1;function pS(t,e,i){if(t=t.containerInfo,Pd=Ps,t=bm(t),Kc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,L=-1,K=-1,st=0,xt=0,W=t,it=null;e:for(;;){for(var Pt;W!==r||c!==0&&W.nodeType!==3||(L=T+c),W!==_||l!==0&&W.nodeType!==3||(K=T+l),W.nodeType===3&&(T+=W.nodeValue.length),(Pt=W.firstChild)!==null;)it=W,W=Pt;for(;;){if(W===t)break e;if(it===r&&++st===c&&(L=T),it===_&&++xt===l&&(K=T),(Pt=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Pt}r=L===-1||K===-1?null:{start:L,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Id={focusedElem:t,selectionRange:r},Ps=!1,i=(i&335544064)===i,Mn=e,e=i?9270:1024;Mn!==null;){if(t=Mn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&od(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&m_(t),Mu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&od(r),Mu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&m_(t),Mu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,Mn=r):(i&&v_(t),Mu(i))}}$n=null}function Mu(t){for(;Mn!==null;){var e=Mn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var _=wr(e.type,l);i=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(T){Ge(e,e.return,T)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Xd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Xd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=$i(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ta(l.default,l.update),l!=="none"&&vs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,Mn=r;break}Mn=e.return}}function M_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Gi(t,i),r&4&&Po(5,i);break;case 1:if(Gi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(_){Ge(i,i.return,_)}else{var l=wr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ge(i,i.return,_)}}r&64&&c_(i),r&512&&Pi(i,i.return);break;case 3:if(Gi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{$m(t,e)}catch(_){Ge(i,i.return,_)}}break;case 27:e===null&&r&4&&p_(i);case 26:case 5:Gi(t,i),e===null&&r&4&&ed(i),r&512&&Pi(i,i.return);break;case 12:Gi(t,i);break;case 31:Gi(t,i),r&4&&A_(t,i);break;case 13:Gi(t,i),r&4&&R_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=AS.bind(null,i),oM(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Fe;e=Sn,l=Fe,Sn=r,(Fe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Mi(t,i,r)):Gi(t,i),Sn=e,Fe=l}break;case 30:Gi(t,i),r&512&&Pi(i,i.return);break;case 7:r&512&&Pi(i,i.return);default:Gi(t,i)}}function dd(t,e){for(t=t.child;t!==null;)E_(t,e),t=t.sibling}function E_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(L){Ge(t,t.return,L)}hd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Le=!0}catch(L){Ge(t,t.return,L)}break;case 18:try{var T=t.stateNode;e?m0(T,!0):m0(t.stateNode,!1)}catch(L){Ge(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&dd(t,e);break;default:dd(t,e)}}function hd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:E_(i,r);break t;case 22:i.memoizedState===null&&hd(i,r);break t;default:hd(i,r)}}t=t.sibling}}function T_(t){var e=t.alternate;e!==null&&(t.alternate=null,T_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ae(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Xn=!1;function yi(t,e,i){for(i=i.child;i!==null;)b_(t,e,i),i=i.sibling}function b_(t,e,i){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ae,i)}catch{}switch(i.tag){case 26:Fe||Rn(i,e),yi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Fe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Fe||Rn(i,e),Io(i);var r=$e,l=Xn;qa(i.type)&&($e=i.stateNode,Xn=!1),yi(t,e,i),w0(i.stateNode,i.type,i.memoizedProps),$e=r,Xn=l;break;case 5:Fe||Rn(i,e),Io(i);case 6:if(i.tag===6&&Io(i),r=$e,l=Xn,$e=null,yi(t,e,i),$e=r,Xn=l,$e!==null)if(Xn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),Le=!0}catch(c){Ge(i,e,c)}else try{$e.removeChild(i.stateNode),Le=!0}catch(c){Ge(i,e,c)}break;case 18:$e!==null&&(Xn?(t=$e,p0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Is(t)):p0($e,i.stateNode));break;case 4:r=$e,l=Xn,$e=i.stateNode.containerInfo,Xn=!0,yi(t,e,i),$e=r,Xn=l;break;case 0:case 11:case 14:case 15:Ba(2,i,e),Fe||Ba(4,i,e),yi(t,e,i);break;case 1:Fe||(Rn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&f_(i,e,r)),yi(t,e,i);break;case 21:yi(t,e,i);break;case 22:Fe=(r=Fe)||i.memoizedState!==null,yi(t,e,i),Fe=r;break;case 30:Rn(i,e),yi(t,e,i);break;case 7:Fe||Rn(i,e),yi(t,e,i);break;default:yi(t,e,i)}}function A_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Is(t)}catch(i){Ge(e,e.return,i)}}}function R_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Is(t)}catch(i){Ge(e,e.return,i)}}function mS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new S_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new S_),e;default:throw Error(s(435,t.tag))}}function Eu(t,e){var i=mS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=RS.bind(null,t,r);r.then(l,l)}})}function Bn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],_=t,T=e,L=T;t:for(;L!==null;){switch(L.tag){case 27:if(qa(L.type)){$e=L.stateNode,Xn=!1;break t}break;case 5:$e=L.stateNode,Xn=!1;break t;case 3:case 4:$e=L.stateNode.containerInfo,Xn=!0;break t}L=L.return}if($e===null)throw Error(s(160));b_(_,T,c),$e=null,Xn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)C_(e,t,i),e=e.sibling}var Si=null;function C_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Bn(e,t,i),Fn(t),l&4&&(Ba(3,t,t.return),Po(3,t),Ba(5,t,t.return));break;case 1:Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Si,Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=f0(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ze]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,e,i),r[Nt]=t,Ne(r),e=r;break t;case"link":if(c=z0("link","href",l).get(e+(i.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(_,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=z0("meta","content",l).get(e+(i.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(_,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Nt]=t,Ne(r),e=r}t.stateNode=e}else Sn||Qd(c,t.type,t.stateNode);else t.stateNode=O0(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Fe||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Qd(c,t.type,t.stateNode):O0(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&nd(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&l&4&&nd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Fi,Fi=!1,Bn(e,t,i),Fi=c,Fn(t),l&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){e=t.stateNode;try{ts(e,""),Le=!0}catch(st){Ge(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,nd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(cd=!0);break;case 6:if(Bn(e,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Le=!0}catch(st){Ge(t,t.return,st)}}break;case 3:if(Le=!1,Bu=null,c=Si,Si=Yo(e.containerInfo),Bn(e,t,i),Si=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Is(e.containerInfo)}catch(st){Ge(t,t.return,st)}cd&&(cd=!1,w_(t)),Le=!1;break;case 4:l=Fi,Fi=Sn,r=Zp(),c=Si,Si=Yo(t.stateNode.containerInfo),Bn(e,t,i),Fn(t),Si=c,Le&&Bo&&(Su=!0),Le=r,Fi=l;break;case 12:Bn(e,t,i),Fn(t);break;case 31:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Eu(t,e)));break;case 13:Bn(e,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Au=X()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Eu(t,e)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Sn,L=Fe,K=Fi;Sn=T||c,Fi=K||c,Fe=L||_,Bn(e,t,i),Fe=L,Fi=K,Sn=T,Fn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||_||Sn||Fe||(e=_||Fe,i=Sn,r=Fe,Sn=c||Sn,Fe=e,Fa(t,2),Sn=i,Fe=r),!c&&Fi||dd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Eu(t,i))));break;case 19:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Eu(t,e)));break;case 30:l&512&&(Fe||r===null||Rn(r,r.return)),l=Zp(),c=Bo,_=(i&335544064)===i,T=t.memoizedProps,Bo=_&&ta(T.default,T.update)!=="none",Bn(e,t,i),Fn(t),_&&r!==null&&Le&&(t.flags|=4),Bo=c,Le=l;break;case 21:break;case 7:l&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(e,t,i),Fn(t)}}function Fn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(h_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(td(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if($f(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var T=i.stateNode,L=id(t);_u(t,L,T,_);break;case 5:var K=i.stateNode;i.flags&32&&(ts(K,""),i.flags&=-33);var st=id(t);_u(t,st,K,_);break;case 3:case 4:var xt=i.stateNode.containerInfo,W=id(t);ad(t,W,xt,_);break;default:throw Error(s(161))}}catch(it){Ge(t,t.return,it)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function w_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;w_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ps=!0,e.reset(),Ps=!1),t=t.sibling}}function xs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)D_(e,t),e=e.sibling;else y_(e)}function D_(t,e){var i=t.alternate;if(i===null)rd(t,!1);else switch(t.tag){case 3:if(fd=Hi=!1,g_(),xs(e,t),!Hi&&!Su){if(t=Ii,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];_0(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Ii=null;break;case 5:xs(e,t);break;case 4:r=Hi,Hi=!1,xs(e,t),Hi&&(Su=!0),Hi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?rd(t,!1):xs(e,t));break;case 30:r=Hi,l=g_(),Hi=!1,xs(e,t),Hi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;e=$i(c,_),_=$i(i.memoizedProps,_);var T=ta(c.default,c.update);T==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,kn=0,e=ud(t,i,e,_,T,c,!0),kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(As(t,t.memoizedProps.onUpdate),Ii=l):l!==null&&(l.push.apply(l,Ii),Ii=l),Hi=(t.flags&32)!==0?!0:r;break;default:xs(e,t)}}function Gi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)M_(t,e.alternate,e),e=e.sibling}function Fa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ba(4,i,i.return),Fa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&f_(i,i.return,l),Fa(i,r);break;case 27:(r&2)!==0&&w0(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Io(i),Fa(i,r);break;case 6:Io(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),Fa(i,r);break;case 22:i.memoizedState===null&&Fa(i,r);break;case 30:Rn(i,i.return),Fa(i,r);break;case 7:Rn(i,i.return);default:Fa(i,r)}t=t.sibling}}function Mi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,_=c.flags,T=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Mi(l,c,i),Po(4,c);break;case 1:if(Mi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ge(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var L=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)Jm(K[l],L)}catch(st){Ge(r,r.return,st)}}T&&_&64&&c_(c),Pi(c,c.return);break;case 27:(i&2)!==0&&p_(c);case 5:c.tag!==5&&c.tag!==27||d_(c),Mi(l,c,i),T&&r===null&&_&4&&ed(c),Pi(c,c.return);break;case 6:d_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Sn||Qd(Yo(L.ownerDocument),c.type,L),Mi(l,c,i),T&&r===null&&_&4&&ed(c),Pi(c,c.return);break;case 12:Mi(l,c,i);break;case 31:Mi(l,c,i),T&&_&4&&A_(l,c);break;case 13:Mi(l,c,i),T&&_&4&&R_(l,c);break;case 22:c.memoizedState===null&&Mi(l,c,i),Pi(c,c.return);break;case 30:Mi(l,c,i),Pi(c,c.return);break;case 7:Pi(c,c.return);default:Mi(l,c,i)}e=e.sibling}}function pd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Eo(i))}function md(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Eo(t))}function pi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)U_(t,e,i,r),e=e.sibling;else l&&x_(e)}function U_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&yu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:pi(t,e,i,r),c&2048&&Po(9,e);break;case 1:pi(t,e,i,r);break;case 3:pi(t,e,i,r),l&&fd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Eo(c)));break;case 12:if(c&2048){pi(t,e,i,r),c=e.stateNode;try{var _=e.memoizedProps,T=_.id,L=_.onPostCommit;typeof L=="function"&&L(T,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Ge(e,e.return,K)}}else pi(t,e,i,r);break;case 31:pi(t,e,i,r);break;case 13:pi(t,e,i,r);break;case 23:break;case 22:_=e.stateNode,T=e.alternate,e.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&yu(T),_._visibility&2?pi(t,e,i,r):Fo(t,e)):(l&&T!==null&&T.memoizedState!==null&&yu(e),_._visibility&2?pi(t,e,i,r):(_._visibility|=2,ys(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&pd(T,e);break;case 24:pi(t,e,i,r),c&2048&&md(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Bi(c.child,!0),Bi(e.child,!0))),pi(t,e,i,r);break;default:pi(t,e,i,r)}}function ys(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,_=e,T=i,L=r,K=_.flags;switch(_.tag){case 0:case 11:case 15:ys(c,_,T,L,l),Po(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?ys(c,_,T,L,l):Fo(c,_):(st._visibility|=2,ys(c,_,T,L,l)),l&&K&2048&&pd(_.alternate,_);break;case 24:ys(c,_,T,L,l),l&&K&2048&&md(_.alternate,_);break;default:ys(c,_,T,L,l)}e=e.sibling}}function Fo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Fo(i,r),l&2048&&pd(r.alternate,r);break;case 24:Fo(i,r),l&2048&&md(r.alternate,r);break;default:Fo(i,r)}e=e.sibling}}var Dr=8192;function Ur(t,e,i){if(t.subtreeFlags&Dr)for(t=t.child;t!==null;)N_(t,e,i),t=t.sibling}function N_(t,e,i){switch(t.tag){case 26:Ur(t,e,i),t.flags&Dr&&(t.memoizedState!==null?SM(i,Si,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&F0(i,t)));break;case 5:Ur(t,e,i),t.flags&Dr&&(t=t.stateNode,(e&335544128)===e&&F0(i,t));break;case 3:case 4:var r=Si;Si=Yo(t.stateNode.containerInfo),Ur(t,e,i),Si=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Dr,Dr=16777216,Ur(t,e,i),Dr=r):Ur(t,e,i));break;case 30:if((t.flags&Dr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Ur(t,e,i);break;default:Ur(t,e,i)}}function L_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ho(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Mn=r,z_(r,t)}L_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)O_(t),t=t.sibling}function O_(t){switch(t.tag){case 0:case 11:case 15:Ho(t),t.flags&2048&&Ba(9,t,t.return);break;case 3:Ho(t);break;case 12:Ho(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Tu(t)):Ho(t);break;default:Ho(t)}}function Tu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Mn=r,z_(r,t)}L_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ba(8,e,e.return),Tu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Tu(e));break;default:Tu(e)}t=t.sibling}}function z_(t,e){for(;Mn!==null;){var i=Mn;switch(i.tag){case 0:case 11:case 15:Ba(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Eo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Mn=r;else t:for(i=t;Mn!==null;){r=Mn;var l=r.sibling,c=r.return;if(T_(r),r===i){Mn=null;break t}if(l!==null){l.return=c,Mn=l;break t}Mn=c}}}var gS={getCacheForType:function(t){var e=Tn(un),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Tn(un).controller.signal}},_S=typeof WeakMap=="function"?WeakMap:Map,Ie=0,We=null,Te=null,Re=0,He=0,ti=null,Ha=!1,Ss=!1,gd=!1,ua=0,rn=0,Ga=0,Nr=0,bu=0,ei=0,Ms=0,Go=null,qn=null,_d=!1,Au=0,P_=0,Ru=1/0,Cu=null,Va=null,en=0,Ei=null,Lr=null,Vi=0,vd=0,xd=null,I_=null,Es=null,Ts=null,bs=null,Vo=0,wu=null;function ni(){return(Ie&2)!==0&&Re!==0?Re&-Re:Et.T!==null?wd():Rt()}function B_(){if(ei===0)if((Re&536870912)===0||Se){var t=Ki;Ki<<=1,(Ki&3932160)===0&&(Ki=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function As(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=v0($i(t.memoizedProps,i))),Ts===null&&(Ts=[]),Ts.push(e.bind(null,r))}}function jn(t,e,i){(t===We&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Rs(t,0),ka(t,Re,ei,!1)),pr(t,i),((Ie&2)===0||t!==We)&&(t===We&&((Ie&2)===0&&(Nr|=i),rn===4&&ka(t,Re,ei,!1)),ki(t))}function F_(t,e,i){if((Ie&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ea(t,e),l=r?yS(t,e):Sd(t,e,!0),c=r;do{if(l===0){Ss&&!r&&ka(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!vS(i)){l=Sd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){e=_;t:{var T=t;l=Go;var L=T.current.memoizedState.isDehydrated;if(L&&(Rs(T,_).flags|=256),_=Sd(T,_,!1),_!==2&&_!==6){if(gd&&!L){T.errorRecoveryDisabledLanes|=c,Nr|=c,l=4;break t}c=qn,qn=l,c!==null&&(qn===null?qn=c:qn.push.apply(qn,c))}l=_}if(c=!1,l!==2)continue}}if(l===1){Rs(t,0),ka(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ka(r,e,ei,!Ha);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Au+300-X(),10<l)){if(ka(r,e,ei,!Ha),hr(r,0,!0)!==0)break t;Vi=e,r.timeoutHandle=Hd(H_.bind(null,r,i,qn,Cu,_d,e,ei,Nr,Ms,Ha,c,"Throttled",-0,0),l);break t}H_(r,i,qn,Cu,_d,e,ei,Nr,Ms,Ha,c,null,-0,0)}}break}while(!0);ki(t)}function H_(t,e,i,r,l,c,_,T,L,K,st,xt,W,it){t.timeoutHandle=-1;var Pt=e.subtreeFlags,Kt=(c&335544064)===c;if(xt=null,(Kt||Pt&8192||(Pt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Li},$n=null,N_(e,c,xt),Kt&&(Pt=xt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=Ko.bind(Pt),Kt.finished.then(Pt,Pt))),Pt=(c&62914560)===c?Au-X():(c&4194048)===c?P_-X():0,Pt=MM(xt,Pt),Pt!==null)){Vi=c,t.cancelPendingCommit=Pt(W_.bind(null,t,e,c,i,r,l,_,T,L,K,st,xt,null,W,it)),ka(t,c,_,!K);return}W_(t,e,c,i,r,l,_,T,L,K,st,xt)}function vS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Qn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ka(t,e,i,r){e=Al(t,e),e&=~bu,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Dn(l),_=1<<c;r[c]=-1,l&=~_}i!==0&&A(t,i,e)}function Du(){return(Ie&6)===0?(ko(0),!1):!0}function yd(){if(Te!==null){if(He===0)var t=Te.return;else t=Te,ia=yr=null,Cf(t),hs=null,Ao=0,t=Te;for(;t!==null;)u_(t.alternate,t),t=t.return;Te=null}}function Rs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,VS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Vi=0,yd(),We=t,Te=i=ea(t.current,null),Re=e,He=0,ti=null,Ha=!1,Ss=Ea(t,e),gd=!1,Ms=ei=bu=Nr=Ga=rn=0,qn=Go=null,_d=!1,ua=Al(t,e),Bl(),i}function G_(t,e){he=null,Et.H=uu,e===ds||e===Zl?(e=Wm(),He=3):e===mf?(e=Wm(),He=4):He=e===kf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ti=e,Te===null&&(rn=1,cu(t,ci(e,t.current)))}function V_(){var t=bn.current;return t===null?!0:(Re&4194048)===Re?Nn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Nn:!1}function k_(){var t=Et.H;return Et.H=uu,t===null?uu:t}function X_(){var t=Et.A;return Et.A=gS,t}function Uu(){rn=4,Ha||(Re&4194048)!==Re&&bn.current!==null||(Ss=!0),(Ga&134217727)===0&&(Nr&134217727)===0||We===null||ka(We,Re,ei,!1)}function Sd(t,e,i){var r=Ie;Ie|=2;var l=k_(),c=X_();(We!==t||Re!==e)&&(Cu=null,Rs(t,e)),e=!1;var _=rn;t:do try{if(He!==0&&Te!==null){var T=Te,L=ti;switch(He){case 8:yd(),_=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(e=!0);var K=He;if(He=0,ti=null,Cs(t,T,L,K),i&&Ss){_=0;break t}break;default:K=He,He=0,ti=null,Cs(t,T,L,K)}}xS(),_=rn;break}catch(st){G_(t,st)}while(!0);return e&&t.shellSuspendCounter++,ia=yr=null,Ie=r,Et.H=l,Et.A=c,Te===null&&(We=null,Re=0,Bl()),_}function xS(){for(;Te!==null;)q_(Te)}function yS(t,e){var i=Ie;Ie|=2;var r=k_(),l=X_();We!==t||Re!==e?(Cu=null,Ru=X()+500,Rs(t,e)):Ss=Ea(t,e);t:do try{if(He!==0&&Te!==null){e=Te;var c=ti;e:switch(He){case 1:He=0,ti=null,Cs(t,e,c,1);break;case 2:case 9:if(jm(c)){He=0,ti=null,j_(e);break}e=function(){He!==2&&He!==9||We!==t||(He=7),ki(t)},c.then(e,e);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:jm(c)?(He=0,ti=null,j_(e)):(He=0,ti=null,Cs(t,e,c,7));break;case 5:var _=null;switch(Te.tag){case 26:_=Te.memoizedState;case 5:case 27:var T=Te;if(_?I0(_):T.stateNode.complete){He=0,ti=null;var L=T.sibling;if(L!==null)Te=L;else{var K=T.return;K!==null?(Te=K,Nu(K)):Te=null}break e}}He=0,ti=null,Cs(t,e,c,5);break;case 6:He=0,ti=null,Cs(t,e,c,6);break;case 8:yd(),rn=6;break t;default:throw Error(s(462))}}SS();break}catch(st){G_(t,st)}while(!0);return ia=yr=null,Et.H=r,Et.A=l,Ie=i,Te!==null?0:(We=null,Re=0,Bl(),rn)}function SS(){for(;Te!==null&&!Bt();)q_(Te)}function q_(t){var e=o_(t.alternate,t,ua);t.memoizedProps=t.pendingProps,e===null?Nu(t):Te=e}function j_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=t_(i,e,e.pendingProps,e.type,void 0,Re);break;case 11:e=t_(i,e,e.pendingProps,e.type.render,e.ref,Re);break;case 5:Cf(e);var r=e;r===yn&&(Se?(Xl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Xl(r),Se=!0));default:u_(i,e),e=Te=zm(e,ua),e=o_(i,e,ua)}t.memoizedProps=t.pendingProps,e===null?Nu(t):Te=e}function Cs(t,e,i,r){ia=yr=null,Cf(e),hs=null,Ao=0;var l=e.return;try{if(lS(t,l,e,i,Re)){rn=1,cu(t,ci(i,t.current)),Te=null;return}}catch(c){if(l!==null)throw Te=l,c;rn=1,cu(t,ci(i,t.current)),Te=null;return}e.flags&32768?(Se||r===1?t=!0:Ss||(Re&536870912)!==0?t=!1:(Ha=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Y_(e,t)):Nu(e)}function Nu(t){var e=t;do{if((e.flags&32768)!==0){Y_(e,Ha);return}t=e.return;var i=dS(e.alternate,e,ua);if(i!==null){Te=i;return}if(e=e.sibling,e!==null){Te=e;return}Te=e=t}while(e!==null);rn===0&&(rn=5)}function Y_(t,e){do{var i=hS(t.alternate,t);if(i!==null){i.flags&=32767,Te=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Te=t;return}Te=t=i}while(t!==null);rn=6,Te=null}function W_(t,e,i,r,l,c,_,T,L,K,st,xt){t.cancelPendingCommit=null;do Lu();while(en!==0);if((Ie&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===We&&(Te=We=null,Re=0),Lr=e,Ei=t,Vi=i,xd=l,I_=r,MS(t,e,i,_,T,L,xt)}}function MS(t,e,i,r,l,c,_){var T=e.lanes|e.childLanes;if(vd=T,T|=ef,Nc(t,i,T,r,l,c),Ts=null,(i&335544064)===i?(bs=Ky(t),r=10262):(bs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,CS(Tt,function(){return bd(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=Gt.p,Gt.p=2,c=Ie,Ie|=4;try{pS(t,e,i)}finally{Ie=c,Gt.p=l,Et.T=r}}en=1,vu?Es=WS(_,t.containerInfo,bs,Md,Ed,TS,Td,bd,ES):(Md(),Ed(),Td())}function ES(t){if(en!==0){var e=Ei.onRecoverableError;e(t,{componentStack:null})}}function TS(){en===3&&(en=0,D_(Lr,Ei),en=4)}function Md(){if(en===1){en=0;var t=Ei,e=Lr,i=Vi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=Gt.p;Gt.p=2;var c=Ie;Ie|=4;try{Bo=Su=!1,C_(e,t,i),i=Id;var _=bm(t.containerInfo),T=i.focusedElem,L=i.selectionRange;if(_!==T&&T&&T.ownerDocument&&Tm(T.ownerDocument.documentElement,T)){if(L!==null&&Kc(T)){var K=L.start,st=L.end;if(st===void 0&&(st=K),"selectionStart"in T)T.selectionStart=K,T.selectionEnd=Math.min(st,T.value.length);else{var xt=T.ownerDocument||document,W=xt&&xt.defaultView||window;if(W.getSelection){var it=W.getSelection(),Pt=T.textContent.length,Kt=Math.min(L.start,Pt),pe=L.end===void 0?Kt:Math.min(L.end,Pt);!it.extend&&Kt>pe&&(_=pe,pe=Kt,Kt=_);var Z=Em(T,Kt),G=Em(T,pe);if(Z&&G&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==G.node||it.focusOffset!==G.offset)){var et=xt.createRange();et.setStart(Z.node,Z.offset),it.removeAllRanges(),Kt>pe?(it.addRange(et),it.extend(G.node,G.offset)):(et.setEnd(G.node,G.offset),it.addRange(et))}}}}for(xt=[],it=T;it=it.parentNode;)it.nodeType===1&&xt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<xt.length;T++){var vt=xt[T];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Ps=!!Pd,Id=Pd=null}finally{Ie=c,Gt.p=l,Et.T=r}}t.current=e,en=2}}function Ed(){if(en===2){en=0;var t=Ei,e=Lr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=Gt.p;Gt.p=2;var l=Ie;Ie|=4;try{M_(t,e.alternate,e)}finally{Ie=l,Gt.p=r,Et.T=i}}en=3}}function Td(){if(en===4||en===3){en=0;var t=Es;Es=null,de();var e=Ei,i=Lr,r=Vi,l=I_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?en=5:(en=0,Lr=Ei=null,Z_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Va=null),J(r),i=i.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ae,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=Gt.p,Gt.p=2,Et.T=null;try{for(var _=e.onRecoverableError,T=0;T<l.length;T++){var L=l[T];_(L.value,{componentStack:L.stack})}}finally{Et.T=i,Gt.p=c}}if(l=Ts,_=bs,bs=null,l!==null&&(Ts=null,_===null&&(_=[]),t!==null))for(L=0;L<l.length;L++)i=(0,l[L])(_),i!==void 0&&t.finished.finally(i);(Vi&3)!==0&&Lu(),ki(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===wu?Vo++:(Vo=0,wu=e):(Vo=0,wu=null),ko(0)}}function Z_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Eo(e)))}function Lu(){return Es!==null&&(Es.skipTransition(),Es=null),Md(),Ed(),Td(),bd()}function bd(){if(en!==5)return!1;var t=Ei,e=vd;vd=0;var i=J(Vi),r=Et.T,l=Gt.p;try{Gt.p=32>i?32:i,Et.T=null,i=xd,xd=null;var c=Ei,_=Vi;if(en=0,Lr=Ei=null,Vi=0,(Ie&6)!==0)throw Error(s(331));var T=Ie;if(Ie|=4,O_(c.current),U_(c,c.current,_,i),Ie=T,ko(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ae,c)}catch{}return!0}finally{Gt.p=l,Et.T=r,Z_(t,e)}}function K_(t,e,i){e=ci(i,e),e=Vf(t.stateNode,e,2),t=Oa(t,e,2),t!==null&&(pr(t,2),ki(t))}function Ge(t,e,i){if(t.tag===3)K_(t,t,i);else for(;e!==null;){if(e.tag===3){K_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Va===null||!Va.has(r))){t=ci(i,t),i=jg(2),r=Oa(e,i,2),r!==null&&(Yg(i,r,e,t),pr(r,2),ki(r));break}}e=e.return}}function Ad(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new _S;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(gd=!0,l.add(i),t=bS.bind(null,t,e,i),e.then(t,t))}function bS(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,We===t&&(Re&i)===i&&((rn===4||rn===3&&(Re&62914560)===Re&&300>X()-Au)&&(Ie&2)===0?Rs(t,0):bu|=i,Ms===Re&&(Ms=0)),ki(t)}function Q_(t,e){e===0&&(e=Rl()),t=_r(t,e),t!==null&&(pr(t,e),ki(t))}function AS(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),Q_(t,i)}function RS(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),Q_(t,i)}function CS(t,e){return le(t,e)}var ws=null,Ds=null,Rd=!1,Ou=!1,Cd=!1,Xa=0;function ki(t){t!==Ds&&t.next===null&&(Ds===null?ws=Ds=t:Ds=Ds.next=t),Ou=!0,Rd||(Rd=!0,DS())}function ko(t,e){if(!Cd&&Ou){Cd=!0;do for(var i=!1,r=ws;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var _=r.suspendedLanes,T=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=l&~(_&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,e0(r,c))}else c=Re,c=hr(r,r===We?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ea(r,c)||(i=!0,e0(r,c));r=r.next}while(i);Cd=!1}}function wS(){J_()}function J_(){Ou=Rd=!1;var t=0;Xa!==0&&GS()&&(t=Xa);for(var e=X(),i=null,r=ws;r!==null;){var l=r.next,c=$_(r,e);c===0?(r.next=null,i===null?ws=l:i.next=l,l===null&&(Ds=i)):(i=r,(t!==0||(c&3)!==0)&&(Ou=!0)),r=l}en!==0&&en!==5||ko(t),Xa!==0&&(Xa=0)}function $_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-Dn(c),T=1<<_,L=l[_];L===-1?((T&i)===0||(T&r)!==0)&&(l[_]=Uc(T,e)):L<=e&&(t.expiredLanes|=T),c&=~T}if(e=We,i=Re,i=hr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ee(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ea(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&ee(r),J(i)){case 2:case 8:i=Yt;break;case 32:i=Tt;break;case 268435456:i=Qt;break;default:i=Tt}return r=t0.bind(null,t),i=le(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&ee(r),t.callbackPriority=2,t.callbackNode=null,2}function t0(t,e){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Lu()&&t.callbackNode!==i)return null;var r=Re;return r=hr(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(F_(t,r,e),$_(t,X()),t.callbackNode!=null&&t.callbackNode===i?t0.bind(null,t):null)}function e0(t,e){if(Lu())return null;F_(t,e,!0)}function DS(){kS(function(){(Ie&6)!==0?le(Ot,wS):J_()})}function wd(){if(Xa===0){var t=Er;t===0&&(t=fr,fr<<=1,(fr&261888)===0&&(fr=256)),Xa=t}return Xa}function n0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function US(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=n0((l[Zt]||null).action),_=r.submitter;_&&(e=(e=_[Zt]||null)?n0(e.formAction):_.getAttribute("formAction"),e!==null&&(c=e,_=null));var T=new Ol("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Xa!==0){var L=new FormData(l,_);If(i,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(T.preventDefault(),L=new FormData(l,_),If(i,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var Dd=0;Dd<tf.length;Dd++){var Ud=tf[Dd],NS=Ud.toLowerCase(),LS=Ud[0].toUpperCase()+Ud.slice(1);xi(NS,"on"+LS)}xi(Cm,"onAnimationEnd"),xi(wm,"onAnimationIteration"),xi(Dm,"onAnimationStart"),xi("dblclick","onDoubleClick"),xi("focusin","onFocus"),xi("focusout","onBlur"),xi(Vy,"onTransitionRun"),xi(ky,"onTransitionStart"),xi(Xy,"onTransitionCancel"),xi(Um,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xo));function i0(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var _=r.length-1;0<=_;_--){var T=r[_],L=T.instance,K=T.currentTarget;if(T=T.listener,L!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=K;try{c(l)}catch(st){Il(st)}l.currentTarget=null,c=L}else for(_=0;_<r.length;_++){if(T=r[_],L=T.instance,K=T.currentTarget,T=T.listener,L!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=K;try{c(l)}catch(st){Il(st)}l.currentTarget=null,c=L}}}}function be(t,e){var i=e[ie];i===void 0&&(i=e[ie]=new Set);var r=t+"__bubble";i.has(r)||(a0(e,t,2,!1),i.add(r))}function Nd(t,e,i){var r=0;e&&(r|=4),a0(i,t,r,e)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Ld(t){if(!t[zu]){t[zu]=!0,Ze.forEach(function(i){i!=="selectionchange"&&(OS.has(i)||Nd(i,!1,t),Nd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[zu]||(e[zu]=!0,Nd("selectionchange",!1,e))}}function a0(t,e,i,r){switch(Y0(e)){case 2:var l=AM;break;case 8:l=RM;break;default:l=$d}i=l.bind(null,e,i,t),l=void 0,!Hc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Od(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===l)break;if(_===4)for(_=r.return;_!==null;){var L=_.tag;if((L===3||L===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;T!==null;){if(_=Pe(T),_===null)return;if(L=_.tag,L===5||L===6||L===26||L===27){r=c=_;continue t}T=T.parentNode}}r=r.return}am(function(){var K=c,st=Bc(i),xt=[];t:{var W=Nm.get(t);if(W!==void 0){var it=Ol,Pt=t;switch(t){case"keypress":if(Nl(i)===0)break t;case"keydown":case"keyup":it=vy;break;case"focusin":Pt="focus",it=Xc;break;case"focusout":Pt="blur",it=Xc;break;case"beforeblur":case"afterblur":it=Xc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=sy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Ey;break;case Cm:case wm:case Dm:it=uy;break;case Um:it=by;break;case"scroll":case"scrollend":it=ay;break;case"wheel":it=Ry;break;case"copy":case"cut":case"paste":it=fy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=um;break;case"submit":it=Sy;break;case"toggle":case"beforetoggle":it=wy}var Kt=(e&4)!==0,pe=!Kt&&(t==="scroll"||t==="scrollend"),Z=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var G=K,et;G!==null;){var vt=G;if(et=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||et===null||Z===null||(vt=fo(G,Z),vt!=null&&Kt.push(qo(G,vt,et))),pe)break;G=G.return}0<Kt.length&&(W=new it(W,Pt,null,i,st),xt.push({event:W,listeners:Kt}))}}if((e&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&i!==Ic&&(Pt=i.relatedTarget||i.fromElement)&&(Pe(Pt)||Pt[se]))break t;(W||it)&&(Pt=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=i.relatedTarget||i.toElement,W=K,it=it?Pe(it):null,it!==null&&(pe=f(it),Kt=it.tag,it!==pe||Kt!==5&&Kt!==27&&Kt!==6)&&(it=null)):(W=null,it=K),W!==it&&(Kt=om,vt="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=um,vt="onPointerLeave",Z="onPointerEnter",G="pointer"),pe=W==null?Pt:mn(W),et=it==null?Pt:mn(it),Pt=new Kt(vt,G+"leave",W,i,st),Pt.target=pe,Pt.relatedTarget=et,vt=null,Pe(st)===K&&(Kt=new Kt(Z,G+"enter",it,i,st),Kt.target=et,Kt.relatedTarget=pe,vt=Kt),pe=vt,Kt=W&&it?F(W,it,zS):null,W!==null&&r0(xt,Pt,W,Kt,!1),it!==null&&pe!==null&&r0(xt,pe,it,Kt,!0)))}t:{if(W=K?mn(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var qt=_m;else if(mm(W))if(vm)qt=Fy;else{qt=Iy;var Ce=Py}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&Pc(K.elementType)&&(qt=_m):qt=By;if(qt&&(qt=qt(t,K))){gm(xt,qt,i,st);break t}Ce&&Ce(t,W,K)}switch(Ce=K?mn(K):window,t){case"focusin":(mm(Ce)||Ce.contentEditable==="true")&&(as=Ce,Qc=K,yo=null);break;case"focusout":yo=Qc=as=null;break;case"mousedown":Jc=!0;break;case"contextmenu":case"mouseup":case"dragend":Jc=!1,Am(xt,i,st);break;case"selectionchange":if(Gy)break;case"keydown":case"keyup":Am(xt,i,st)}var ne;if(jc)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else is?hm(t,i)&&(ue="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ue="onCompositionStart");ue&&(cm&&i.locale!=="ko"&&(is||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&is&&(ne=rm()):(ba=st,Gc="value"in ba?ba.value:ba.textContent,is=!0)),Ce=Pu(K,ue),0<Ce.length&&(ue=new lm(ue,t,null,i,st),xt.push({event:ue,listeners:Ce}),ne?ue.data=ne:(ne=pm(i),ne!==null&&(ue.data=ne)))),(ne=Uy?Ny(t,i):Ly(t,i))&&(ue=Pu(K,"onBeforeInput"),0<ue.length&&(Ce=new lm("onBeforeInput","beforeinput",null,i,st),xt.push({event:Ce,listeners:ue}),Ce.data=ne)),US(xt,t,K,i,st)}i0(xt,e)})}function qo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Pu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=fo(t,i),l!=null&&r.unshift(qo(t,l,c)),l=fo(t,e),l!=null&&r.push(qo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function zS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function r0(t,e,i,r,l){for(var c=e._reactName,_=[];i!==null&&i!==r;){var T=i,L=T.alternate,K=T.stateNode;if(T=T.tag,L!==null&&L===r)break;T!==5&&T!==26&&T!==27||K===null||(L=K,l?(K=fo(i,c),K!=null&&_.unshift(qo(i,K,L))):l||(K=fo(i,c),K!=null&&_.push(qo(i,K,L)))),i=i.return}_.length!==0&&t.push({event:e,listeners:_})}var PS=/\r\n?/g,IS=/\u0000|\uFFFD/g;function s0(t){return(typeof t=="string"?t:""+t).replace(PS,`
`).replace(IS,"")}function o0(t,e){return e=s0(e),s0(t)===e}function Ve(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||ts(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&ts(t,""+r);else return;break;case"className":wl(t,"class",r);break;case"tabIndex":wl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,i,r);break;case"style":nm(t,r,c);return;case"data":if(e!=="object"){wl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Dl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ve(t,e,"name",l.name,l,null),Ve(t,e,"formEncType",l.formEncType,l,null),Ve(t,e,"formMethod",l.formMethod,l,null),Ve(t,e,"formTarget",l.formTarget,l,null)):(Ve(t,e,"encType",l.encType,l,null),Ve(t,e,"method",l.method,l,null),Ve(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Dl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Li);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Dl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":be("beforetoggle",t),be("toggle",t),Cl(t,"popover",r);break;case"xlinkActuate":Qi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Qi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Qi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Qi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Qi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Qi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Cl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=ny.get(i)||i,Cl(t,i,r);else return}Le=!0}function zd(t,e,i,r,l,c){switch(i){case"style":nm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")ts(t,r);else if(typeof r=="number"||typeof r=="bigint")ts(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Li);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!zn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Zt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Le=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Cl(t,i,r)}return}Le=!0}function Cn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var _=i[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ve(t,e,c,_,i,null)}}l&&Ve(t,e,"srcSet",i.srcSet,i,null),r&&Ve(t,e,"src",i.src,i,null);return;case"input":be("invalid",t);var T=c=_=l=null,L=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":_=st;break;case"checked":L=st;break;case"defaultChecked":K=st;break;case"value":c=st;break;case"defaultValue":T=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Ve(t,e,r,st,i,null)}}Jp(t,c,T,L,K,_,l,!1);return;case"select":be("invalid",t),r=_=c=null;for(l in i)if(i.hasOwnProperty(l)&&(T=i[l],T!=null))switch(l){case"value":c=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Ve(t,e,l,T,i,null)}e=c,i=_,t.multiple=!!r,e!=null?$r(t,!!r,e,!1):i!=null&&$r(t,!!r,i,!0);return;case"textarea":be("invalid",t),c=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(T=i[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":l=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ve(t,e,_,T,i,null)}tm(t,r,l,c);return;case"option":for(L in i)i.hasOwnProperty(L)&&(r=i[L],r!=null)&&(L==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(t,e,L,r,i,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<Xo.length;r++)be(Xo[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ve(t,e,K,r,i,null)}return;default:if(Pc(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&zd(t,e,st,r,i,void 0));return}}for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!=null&&Ve(t,e,T,r,i,null))}var BS={};function FS(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,_=null,T=null,L=null,K=null,st=null;for(it in i){var xt=i[it];if(i.hasOwnProperty(it)&&xt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":L=xt;default:r.hasOwnProperty(it)||Ve(t,e,it,null,r,xt)}}for(var W in r){var it=r[W];if(xt=i[W],r.hasOwnProperty(W)&&(it!=null||xt!=null))switch(W){case"type":it!==xt&&(Le=!0),c=it;break;case"name":it!==xt&&(Le=!0),l=it;break;case"checked":it!==xt&&(Le=!0),K=it;break;case"defaultChecked":it!==xt&&(Le=!0),st=it;break;case"value":it!==xt&&(Le=!0),_=it;break;case"defaultValue":it!==xt&&(Le=!0),T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:it!==xt&&Ve(t,e,W,it,r,xt)}}Oc(t,_,T,L,K,st,c,l);return;case"select":it=_=T=W=null;for(c in i)if(L=i[c],i.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":it=L;default:r.hasOwnProperty(c)||Ve(t,e,c,null,r,L)}for(l in r)if(c=r[l],L=i[l],r.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(Le=!0),W=c;break;case"defaultValue":c!==L&&(Le=!0),T=c;break;case"multiple":c!==L&&(Le=!0),_=c;default:c!==L&&Ve(t,e,l,c,r,L)}e=T,i=_,r=it,W!=null?$r(t,!!i,W,!1):!!r!=!!i&&(e!=null?$r(t,!!i,e,!0):$r(t,!!i,i?[]:"",!1));return;case"textarea":it=W=null;for(T in i)if(l=i[T],i.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ve(t,e,T,null,r,l)}for(_ in r)if(l=r[_],c=i[_],r.hasOwnProperty(_)&&(l!=null||c!=null))switch(_){case"value":l!==c&&(Le=!0),W=l;break;case"defaultValue":l!==c&&(Le=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ve(t,e,_,l,r,c)}$p(t,W,it);return;case"option":for(var Pt in i)W=i[Pt],i.hasOwnProperty(Pt)&&W!=null&&!r.hasOwnProperty(Pt)&&(Pt==="selected"?t.selected=!1:Ve(t,e,Pt,null,r,W));for(L in r)W=r[L],it=i[L],r.hasOwnProperty(L)&&W!==it&&(W!=null||it!=null)&&(L==="selected"?(W!==it&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Ve(t,e,L,W,r,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in i)W=i[Kt],i.hasOwnProperty(Kt)&&W!=null&&!r.hasOwnProperty(Kt)&&Ve(t,e,Kt,null,r,W);for(K in r)if(W=r[K],it=i[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:Ve(t,e,K,W,r,it)}return;default:if(Pc(e)){for(var pe in i)W=i[pe],i.hasOwnProperty(pe)&&W!==void 0&&!r.hasOwnProperty(pe)&&zd(t,e,pe,void 0,r,W);for(st in r)W=r[st],it=i[st],!r.hasOwnProperty(st)||W===it||W===void 0&&it===void 0||zd(t,e,st,W,r,it);return}}for(var Z in i)W=i[Z],i.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Ve(t,e,Z,null,r,W);for(xt in r)W=r[xt],it=i[xt],!r.hasOwnProperty(xt)||W===it||W==null&&it==null||Ve(t,e,xt,W,r,it)}function l0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,_=l.initiatorType,T=l.duration;if(c&&T&&l0(_)){for(_=0,T=l.responseEnd,r+=1;r<i.length;r++){var L=i[r],K=L.startTime;if(K>T)break;var st=L.transferSize,xt=L.initiatorType;st&&l0(xt)&&(L=L.responseEnd,_+=st*(L<T?1:(T-K)/(L-K)))}if(--r,e+=8*(c+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Pd=null,Id=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function u0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function c0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function f0(t,e,i,r){return i=jo(i).createElement(t),i[Nt]=r,i[Zt]=e,Cn(i,t,e),Ne(i),i}function Bd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fd=null;function GS(){var t=window.event;return t&&t.type==="popstate"?t===Fd?!1:(Fd=t,!0):(Fd=null,!1)}var Hd=typeof setTimeout=="function"?setTimeout:void 0,VS=typeof clearTimeout=="function"?clearTimeout:void 0,d0=typeof Promise=="function"?Promise:void 0,h0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hd,kS=typeof queueMicrotask=="function"?queueMicrotask:typeof d0<"u"?function(t){return d0.resolve(null).then(t).catch(XS)}:Hd;function XS(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function p0(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Is(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Wd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Wd(i);for(var c=i.firstChild;c;){var _=c.nextSibling,T=c.nodeName;c[ze]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=_}}else i==="body"&&Wd(t.ownerDocument.body);i=l}while(i);Is(e)}function m0(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function g0(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function _0(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function qS(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Gd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return qS(e,i,t)}function jS(t){return t.documentElement.clientHeight}function YS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function WS(t,e,i,r,l,c,_,T,L){var K=e.nodeType===9?e:e.ownerDocument;try{var st=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,Pt=K.fonts.status;r();var Kt=[];if(Pt==="loaded"&&(jS(K),K.fonts.status==="loading"&&Kt.push(K.fonts.ready)),Pt=Kt.length,t!==null)for(var pe=t.suspenseyImages,Z=0,G=0;G<pe.length;G++){var et=pe[G];if(!et.complete){var vt=et.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<W.innerHeight&&vt.left<W.innerWidth){if(Z+=B0(et),Z>Fu){Kt.length=Pt;break}et=new Promise(YS.bind(et)),Kt.push(et)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,W]):W).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:i});K.__reactViewTransition=st;var xt=[];return st.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Pt=W[it],Kt=Pt.effect,pe=Kt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){xt.push(Pt),Pt=Kt.getKeyframes();for(var Z=pe=void 0,G=!0,et=0;et<Pt.length;et++){var vt=Pt[et],qt=vt.width;if(pe===void 0)pe=qt;else if(pe!==qt){G=!1;break}if(qt=vt.height,Z===void 0)Z=qt;else if(Z!==qt){G=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}G&&pe!==void 0&&Z!==void 0&&(Kt.setKeyframes(Pt),G=getComputedStyle(Kt.target,Kt.pseudoElement),G.width!==pe||G.height!==Z)&&(G=Pt[0],G.width=pe,G.height=Z,G=Pt[Pt.length-1],G.width=pe,G.height=Z,Kt.setKeyframes(Pt))}}_()},function(W){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&L(W)}finally{r(),l(),_()}}),st.finished.finally(function(){for(var W=0;W<xt.length;W++)xt[W].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),T()}),st}catch{return r(),l(),_(),null}}function Or(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Or.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:P({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Or.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function v0(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(y0(c,t,e,i)===-1){var _=this,T=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(T=function(L){_.removeEventListener(t,e,i),typeof e=="function"?e.call(this,L):e.handleEvent(L)}),r!==null&&(l=_.removeEventListener.bind(_,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Us(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:T,cleanup:l}),p(this._fragmentFiber.child,!1,ZS,t,T,r)}this._eventListeners=c}};function ZS(t,e,i,r){return S(t).addEventListener(e,i,r),!1}ii.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=y0(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Us(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,KS,t,i,l),r.splice(e,1),c!==null&&c()}};function KS(t,e,i,r){return S(t).removeEventListener(e,i,r),!1}function Us(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function x0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function y0(t,e,i,r){if(t.length===0)return-1;r=x0(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&x0(c.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var e=y(this._fragmentFiber);if(e===null)return!0;e=S(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Us(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Us(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,S0,t,void 0,void 0)};function S0(t,e){return t.tag===6?!1:(t=S(t),lM(t,e))}ii.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Vd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!S0(e[i],t);i--);};function Vd(t,e){return e.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=jo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,QS,t,void 0,void 0))};function QS(t,e){return t.tag===6?!1:(t=S(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,JS,t,void 0,void 0)};function JS(t,e){return t.tag===6||(t=S(t),e.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,$S,t,void 0,void 0);for(var i=e=0;i<Ti.length;i++){var r=Ti[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ti[e++]=r}Ti.length=e}};function $S(t,e){return t.tag===6||(t=S(t),e.unobserve(t)),!1}var Ti=[],kd=!1;function tM(t,e,i){Ti.push({fragmentInstance:t,observer:e,instance:i}),kd||(kd=!0,uM(function(){kd=!1;var r=Ti;Ti=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,eM,t,void 0,void 0),t};function eM(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=S(t),e.push.apply(e,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var e=y(this._fragmentFiber);return e===null?this:S(e).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var e=y(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Vd,i,void 0,void 0);var r=S(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=S(i[0]),l=S(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=e.compareDocumentPosition(t),T=l.compareDocumentPosition(t),L=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||L||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nM(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nM(t,e,i,r,l){var c=Pe(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=y(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=F(i,c,V),e===null?e=!1:(p(e,!0,N,c,i),c=v,v=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=F(r,c,V),e===null?e=!1:(p(e,!0,D,c,r),c=v,O=v=null,e=c!==null)),e):!1}function M0(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Vd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),M0(t,i);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=S(l),M0(l,i)):S(l).scrollIntoView(t),r+=i?-1:1}};function iM(t,e){return t=S(t),E0(t,e),!1}function E0(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function T0(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Us(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var _=0,T=0;T<Ti.length;T++){var L=Ti[T];(L.fragmentInstance!==e||L.observer!==c||L.instance!==t)&&(Ti[_++]=L)}Ti.length=_,c.observe(t)}),E0(t,e))}function aM(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Us(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?tM(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Xd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Xd(i),ae(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function rM(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function sM(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=mi(t.nextSibling),t===null))return null;return t}function b0(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=mi(t.nextSibling),t===null))return null;return t}function qd(t){return t.data==="$?"||t.data==="$~"}function jd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oM(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function mi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Yd=null;function A0(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return mi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function R0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function lM(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function uM(t){h0(function(){h0(function(e){return t(e)})})}function C0(t,e,i){switch(e=jo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function w0(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ve(t,e,r,null,BS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Li&&(t.onclick=null),ae(t)}function Wd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ae(t)}var gi=new Map,D0=new Set;function Yo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ca=Gt.d;Gt.d={f:cM,r:fM,D:dM,C:hM,L:pM,m:mM,X:_M,S:gM,M:vM};function cM(){var t=ca.f(),e=Du();return t||e}function fM(t){var e=ye(t);e!==null&&e.tag===5&&e.type==="form"?Ng(e):ca.r(t)}var Ns=typeof document>"u"?null:document;function U0(t,e,i){var r=Ns;if(r&&typeof e=="string"&&e){var l=li(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),D0.has(l)||(D0.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Cn(e,"link",t),Ne(e),r.head.appendChild(e)))}}function dM(t){ca.D(t),U0("dns-prefetch",t,null)}function hM(t,e){ca.C(t,e),U0("preconnect",t,e)}function pM(t,e,i){ca.L(t,e,i);var r=Ns;if(r&&t&&e){var l='link[rel="preload"][as="'+li(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+li(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+li(i.imageSizes)+'"]')):l+='[href="'+li(t)+'"]';var c=l;switch(e){case"style":c=Ls(t);break;case"script":c=Os(t)}if(!(gi.has(c)||(t=P({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),gi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Wo(c))||e==="script"&&r.querySelector(Zo(c))))){var _=r.createElement("link");Cn(_,"link",t),e==="style"&&(_[Ue]=!0,_.onload=_.onerror=function(){Ta(_)}),Ne(_),r.head.appendChild(_)}}}function mM(t,e){ca.m(t,e);var i=Ns;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+li(r)+'"][href="'+li(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Os(t)}if(!gi.has(c)&&(t=P({rel:"modulepreload",href:t},e),gi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Zo(c)))return}r=i.createElement("link"),Cn(r,"link",t),Ne(r),i.head.appendChild(r)}}}function gM(t,e,i){ca.S(t,e,i);var r=Ns;if(r&&t){var l=Zn(r).hoistableStyles,c=Ls(t);e=e||"default";var _=l.get(c);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(Wo(c)))T.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},i),(i=gi.get(c))&&Zd(t,i);var L=_=r.createElement("link");Ne(L),Cn(L,"link",t),L._p=new Promise(function(K,st){L.onload=K,L.onerror=st}),L.addEventListener("load",function(){T.loading|=1}),L.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Iu(_,e,r)}_={type:"stylesheet",instance:_,count:1,state:T},l.set(c,_)}}}function _M(t,e){ca.X(t,e);var i=Ns;if(i&&t){var r=Zn(i).hoistableScripts,l=Os(t),c=r.get(l);c||(c=i.querySelector(Zo(l)),c||(t=P({src:t,async:!0},e),(e=gi.get(l))&&Kd(t,e),c=i.createElement("script"),Ne(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function vM(t,e){ca.M(t,e);var i=Ns;if(i&&t){var r=Zn(i).hoistableScripts,l=Os(t),c=r.get(l);c||(c=i.querySelector(Zo(l)),c||(t=P({src:t,async:!0,type:"module"},e),(e=gi.get(l))&&Kd(t,e),c=i.createElement("script"),Ne(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function N0(t,e,i,r){var l=(l=Me.current)?Yo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ls(i.href),e=Zn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ls(i.href);var c=Zn(l).hoistableStyles,_=c.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=l.querySelector(Wo(t)))?c._p||(_.instance=c,_.state.loading=5):(c=gi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},gi.set(t,c)),xM(l,t,c,_.state))),e&&r===null)throw Error(s(528,""));return _}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Os(i),e=Zn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ls(t){return'href="'+li(t)+'"'}function Wo(t){return'link[rel="stylesheet"]['+t+"]"}function L0(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function xM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ue]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Ue]=!0,e.onload=e.onerror=Ta.bind(null,e),Cn(e,"link",i),Ne(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Os(t){return'[src="'+li(t)+'"]'}function Zo(t){return"script[async]"+t}function O0(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+li(i.href)+'"]');if(r)return e.instance=r,Ne(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",l),Iu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ls(i.href);var c=t.querySelector(Wo(l));if(c)return e.state.loading|=4,e.instance=c,Ne(c),c;r=L0(i),(l=gi.get(l))&&Zd(r,l),c=(t.ownerDocument||t).createElement("link"),Ne(c);var _=c;return _._p=new Promise(function(T,L){_.onload=T,_.onerror=L}),Cn(c,"link",r),e.state.loading|=4,Iu(c,i.precedence,t),e.instance=c;case"script":return c=Os(i.src),(l=t.querySelector(Zo(c)))?(e.instance=l,Ne(l),l):(r=i,(l=gi.get(c))&&(r=P({},i),Kd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ne(l),Cn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Iu(r,i.precedence,t));return e.instance}function Iu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===e)c=T;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Zd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Kd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Bu=null;function z0(t,e,i){if(Bu===null){var r=new Map,l=Bu=new Map;l.set(i,r)}else l=Bu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[ze]||c[Nt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(e)||"";_=t+_;var T=r.get(_);T?T.push(c):r.set(_,[c])}}return r}function Qd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function yM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function P0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function I0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function B0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function F0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=B0(e),t.suspenseyImages.push(e)),t=EM.bind(t),e.decode().then(t,t))}function SM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ls(r.href),c=e.querySelector(Wo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ko.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ne(c);return}c=e.ownerDocument||e,r=L0(r),(l=gi.get(l))&&Zd(r,l),c=c.createElement("link"),Ne(c);var _=c;_._p=new Promise(function(T,L){_.onload=T,_.onerror=L}),Cn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Ko.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Fu=0;function MM(t,e){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Fu===0&&(Fu=62500*HS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Fu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function H0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Ko(){this.count--,H0(this)}function EM(){this.imgCount--,H0(this)}var Hu=null;function Gu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,e.forEach(TM,t),Hu=null,Ko.call(t))}function TM(t,e){if(!(e.state.loading&4)){var i=Hu.get(t);if(i)var r=i.get(null);else{i=new Map,Hu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var _=l[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=e.instance,_=l.getAttribute("data-precedence"),c=i.get(_)||r,c===r&&i.set(null,l),i.set(_,l),this.count++,r=Ko.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var zs={$$typeof:ot,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function bM(t,e,i,r,l,c,_,T,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=co(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=co(0),this.hiddenUpdates=co(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function G0(t,e,i,r,l,c,_,T,L,K,st,xt){return t=new bM(t,e,i,_,L,K,st,xt,T),e=1,c===!0&&(e|=24),c=Vn(3,null,null,e),t.current=c,c.stateNode=t,e=df(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},gf(c),t}function V0(t){return t?(t=os,t):os}function k0(t,e,i,r,l,c){l=V0(l),r.context===null?r.context=l:r.pendingContext=l,r=La(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Oa(t,r,e),i!==null&&(jn(i,t,e),Ro(i,t,e))}function X0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Jd(t,e){X0(t,e),(t=t.alternate)&&X0(t,e)}function q0(t){if(t.tag===13||t.tag===31){var e=_r(t,67108864);e!==null&&jn(e,t,67108864),Jd(t,67108864)}}function j0(t){if(t.tag===13||t.tag===31){var e=ni();e=dt(e);var i=_r(t,e);i!==null&&jn(i,t,e),Jd(t,e)}}var Ps=!0;function AM(t,e,i,r){var l=Et.T;Et.T=null;var c=Gt.p;try{Gt.p=2,$d(t,e,i,r)}finally{Gt.p=c,Et.T=l}}function RM(t,e,i,r){var l=Et.T;Et.T=null;var c=Gt.p;try{Gt.p=8,$d(t,e,i,r)}finally{Gt.p=c,Et.T=l}}function $d(t,e,i,r){if(Ps){var l=th(r);if(l===null)Od(t,e,r,Vu,i),W0(t,r);else if(wM(l,t,e,i,r))r.stopPropagation();else if(W0(t,r),e&4&&-1<CM.indexOf(t)){for(;l!==null;){var c=ye(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=oi(c.pendingLanes);if(_!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var L=1<<31-Dn(_);T.entanglements[1]|=L,_&=~L}ki(c),(Ie&6)===0&&(Ru=X()+500,ko(0))}}break;case 31:case 13:T=_r(c,2),T!==null&&jn(T,c,2),Du(),Jd(c,2)}if(c=th(r),c===null&&Od(t,e,r,Vu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Od(t,e,r,null,i)}}function th(t){return t=Bc(t),eh(t)}var Vu=null;function eh(t){if(Vu=null,t=Pe(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Vu=t,null}function Y0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case Ot:return 2;case Yt:return 8;case Tt:case St:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var nh=!1,ja=null,Ya=null,Wa=null,Qo=new Map,Jo=new Map,Za=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function W0(t,e){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":Wa=null;break;case"pointerover":case"pointerout":Qo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jo.delete(e.pointerId)}}function $o(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=ye(e),e!==null&&q0(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function wM(t,e,i,r,l){switch(e){case"focusin":return ja=$o(ja,t,e,i,r,l),!0;case"dragenter":return Ya=$o(Ya,t,e,i,r,l),!0;case"mouseover":return Wa=$o(Wa,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Qo.set(c,$o(Qo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,Jo.set(c,$o(Jo.get(c)||null,t,e,i,r,l)),!0}return!1}function Z0(t){var e=Pe(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,Ft(t.priority,function(){j0(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,Ft(t.priority,function(){j0(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=th(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Ic=r,i.target.dispatchEvent(r),Ic=null}else return e=ye(i),e!==null&&q0(e),t.blockedOn=i,!1;e.shift()}return!0}function K0(t,e,i){ku(t)&&i.delete(e)}function DM(){nh=!1,ja!==null&&ku(ja)&&(ja=null),Ya!==null&&ku(Ya)&&(Ya=null),Wa!==null&&ku(Wa)&&(Wa=null),Qo.forEach(K0),Jo.forEach(K0)}function Xu(t,e){t.blockedOn===e&&(t.blockedOn=null,nh||(nh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DM)))}var qu=null;function Q0(t){qu!==t&&(qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qu===t&&(qu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(eh(r||i)===null)continue;break}var c=ye(i);c!==null&&(t.splice(e,3),e-=3,If(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Is(t){function e(L){return Xu(L,t)}ja!==null&&Xu(ja,t),Ya!==null&&Xu(Ya,t),Wa!==null&&Xu(Wa,t),Qo.forEach(e),Jo.forEach(e);for(var i=0;i<Za.length;i++){var r=Za[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Za.length&&(i=Za[0],i.blockedOn===null);)Z0(i),i.blockedOn===null&&Za.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],_=l[Zt]||null;if(typeof c=="function")_||Q0(i);else if(_){var T=null;if(c&&c.hasAttribute("formAction")){if(l=c,_=c[Zt]||null)T=_.formAction;else if(eh(l)!==null)continue}else T=_.action;typeof T=="function"?i[r+1]=T:(i.splice(r,3),r-=3),Q0(i)}}}function J0(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function ih(t){this._internalRoot=t}ju.prototype.render=ih.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ni();k0(i,r,t,e,null,null)},ju.prototype.unmount=ih.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;k0(t.current,2,null,t,null,null),Du(),e[se]=null}};function ju(t){this._internalRoot=t}ju.prototype.unstable_scheduleHydration=function(t){if(t){var e=Rt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Za.length&&e!==0&&e<Za[i].priority;i++);Za.splice(i,0,t),i===0&&Z0(t)}};var $0=n.version;if($0!=="19.3.1")throw Error(s(527,$0,"19.3.1"));Gt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var UM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yu.isDisabled&&Yu.supportsFiber)try{Ae=Yu.inject(UM),tn=Yu}catch{}}return el.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Vg,c=kg,_=Xg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(_=e.onRecoverableError)),e=G0(t,1,!1,null,null,i,r,null,l,c,_,J0),t[se]=e.current,Ld(t),new ih(e)},el.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Vg,_=kg,T=Xg,L=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.formState!==void 0&&(L=i.formState)),e=G0(t,1,!0,e,i??null,r,l,L,c,_,T,J0),e.context=V0(null),i=e.current,r=ni(),r=dt(r),l=La(r),l.callback=null,Oa(i,l,r),i=r,e.current.lanes=i,pr(e,i),ki(e),t[se]=e.current,Ld(t),new ju(e)},el.version="19.3.1",el}var cv;function XM(){if(cv)return sh.exports;cv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),sh.exports=kM(),sh.exports}var qM=XM();const jM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),YM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,a,s)=>s?s.toUpperCase():a.toLowerCase()),fv=o=>{const n=YM(o);return n.charAt(0).toUpperCase()+n.slice(1)},cx=(...o)=>o.filter((n,a,s)=>!!n&&n.trim()!==""&&s.indexOf(n)===a).join(" ").trim(),WM=o=>{for(const n in o)if(n.startsWith("aria-")||n==="role"||n==="title")return!0};var ZM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const KM=re.forwardRef(({color:o="currentColor",size:n=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:u="",children:f,iconNode:d,...h},g)=>re.createElement("svg",{ref:g,...ZM,width:n,height:n,stroke:o,strokeWidth:s?Number(a)*24/Number(n):a,className:cx("lucide",u),...!f&&!WM(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,x])=>re.createElement(m,x)),...Array.isArray(f)?f:[f]]));const ve=(o,n)=>{const a=re.forwardRef(({className:s,...u},f)=>re.createElement(KM,{ref:f,iconNode:n,className:cx(`lucide-${jM(fv(o))}`,`lucide-${o}`,s),...u}));return a.displayName=fv(o),a};const QM=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],JM=ve("arrow-down",QM);const $M=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fx=ve("arrow-right",$M);const tE=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],eE=ve("arrow-up",tE);const nE=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],iE=ve("bike",nE);const aE=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],rE=ve("bus",aE);const sE=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],oE=ve("calendar-days",sE);const lE=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],uE=ve("car-front",lE);const cE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],cl=ve("check",cE);const fE=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],kh=ve("chevron-down",fE);const dE=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],hE=ve("chevron-right",dE);const pE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],mE=ve("circle-question-mark",pE);const gE=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],_E=ve("clipboard-paste",gE);const vE=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],xE=ve("clock-3",vE);const yE=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],SE=ve("copy",yE);const ME=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],dx=ve("download",ME);const EE=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],TE=ve("ellipsis",EE);const bE=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],AE=ve("file-text",bE);const RE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],CE=ve("footprints",RE);const wE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],DE=ve("grip-vertical",wE);const UE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],NE=ve("list",UE);const LE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],OE=ve("loader-circle",LE);const zE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],hx=ve("map-pin",zE);const PE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],IE=ve("maximize",PE);const BE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],FE=ve("minimize",BE);const HE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],GE=ve("pause",HE);const VE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],kE=ve("plane",VE);const XE=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],qE=ve("play",XE);const jE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],px=ve("plus",jE);const YE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],WE=ve("rectangle-horizontal",YE);const ZE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],KE=ve("rectangle-vertical",ZE);const QE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],mx=ve("rotate-ccw",QE);const JE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],$E=ve("search",JE);const t1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],e1=ve("shield-check",t1);const n1=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],i1=ve("ship",n1);const a1=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],r1=ve("sliders-horizontal",a1);const s1=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],o1=ve("sparkles",s1);const l1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],u1=ve("square",l1);const c1=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],f1=ve("train-front",c1);const d1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],h1=ve("trash-2",d1);const p1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],gx=ve("x",p1),Mc=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],fl=120,Rc=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],m1=new Intl.DisplayNames(["en"],{type:"region"}),zp=o=>o?m1.of(o)||o:"Custom location",_x=(o,n=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:n?"numeric":void 0}):"",ch=o=>o[5]||o[0];function Pp(o,n){const a=Math.PI/180,s=Math.sin((n[2]-o[2])*a/2)**2+Math.cos(o[2]*a)*Math.cos(n[2]*a)*Math.sin((n[3]-o[3])*a/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const vx=o=>o.slice(1).reduce((n,a,s)=>n+Pp(o[s].place,a.place),0),Xh=o=>Math.round(o).toLocaleString("en-US"),Ec=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let xx=[];const g1=[["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],_1={nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function v1(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const n=await o.json();xx=[...Rc.map(a=>a.place),...n,...g1].map(a=>({p:a,n:Ec(a[0]),detail:Ec(a[6]||"")}))}function yx(o,n=!1){const a=o.match(/^(.{1,60}?)\s*@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);if(a)return Math.abs(+a[2])<=90&&Math.abs(+a[3])<=180?[[a[1].trim(),"",+a[2],+a[3]]]:[];const[s,...u]=Ec(o).split(",").map(g=>g.trim());if(!s)return[];const f=s.toUpperCase(),d=[];for(const{p:g,n:m,detail:x}of xx){const p=m===s||m===_1[s],y=g[5],M=y===f,b=y?.startsWith(f);if(!M&&!p&&(n||!m.startsWith(s)&&!b&&!(s.length>2&&(x.includes(s)||m.includes(s))))||!u.every(S=>!S||g[1].toLowerCase()===S||g[4]?.toLowerCase()===S||Ec(zp(g[1]))===S||{uk:"GB",usa:"US",uae:"AE"}[S]===g[1]))continue;let R=6;M?R=-1:p?R=y?2:m===s?0:1:b?R=3:m.startsWith(s)&&(R=y?5:4),d.push([R,g])}d.sort((g,m)=>g[0]-m[0]);const h=[];for(const[,g]of d)if(h.some(m=>g[5]?g[5]===m[5]:!m[5]&&m[0]===g[0]&&m[1]===g[1]&&Pp(m,g)<12)||h.push(g),h.length===9)break;return h}const qh=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,dv=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For a place outside the city index, use Name @ latitude,longitude with decimal coordinates I provide.

Example output:
${qh}

My travel notes:
[Paste your notes here]`,Wu=o=>o.map(({place:n,date:a,mode:s},u)=>[a,n[5]||(n[1]?[n[0],n[4],n[1]].filter(Boolean).join(", "):n[0]+" @ "+n[2]+","+n[3]),u?s:"Start"].join(" | ")).join(`
`);function x1(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const n=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(a=>a.trim()).filter(Boolean);if(n.length<2||n.length>fl)throw Error("Enter 2–"+fl+" stops, one per line or separated by arrows.");return n.map((a,s)=>{const u=a.split("|").map(p=>p.trim()),[f,d,h]=u.length===1?["",a,"Flight"]:u,g=p=>{throw Error("Stop "+(s+1)+" — "+p)};u.length!==1&&u.length!==3&&g("Use date | place | mode."),f&&(!/^\d{4}-\d{2}-\d{2}$/.test(f)||isNaN(Date.parse(f))||new Date(f).toISOString().slice(0,10)!==f)&&g("Use YYYY-MM-DD or leave the date blank.");const m=Mc.find(p=>p.toLowerCase()===h?.toLowerCase());!m&&!(s===0&&h?.toLowerCase()==="start")&&g("Use "+Mc.join(", ")+".");const x=yx(d,!0)[0];return x||g("Cannot find “"+d+"”. Try a city, IATA code or Name @ lat,lon."),{place:x,date:f,mode:m||"Flight"}})}const Ip="180",y1=0,hv=1,S1=2,Sx=1,M1=2,ga=3,cr=0,Wn=1,_a=2,lr=0,to=1,pv=2,mv=3,gv=4,E1=5,Xr=100,T1=101,b1=102,A1=103,R1=104,C1=200,w1=201,D1=202,U1=203,jh=204,Yh=205,N1=206,L1=207,O1=208,z1=209,P1=210,I1=211,B1=212,F1=213,H1=214,Wh=0,Zh=1,Kh=2,no=3,Qh=4,Jh=5,$h=6,tp=7,Mx=0,G1=1,V1=2,ur=0,k1=1,X1=2,q1=3,j1=4,Y1=5,W1=6,Z1=7,Ex=300,io=301,ao=302,ep=303,np=304,Cc=306,Tc=1e3,jr=1001,ip=1002,Ui=1003,K1=1004,Zu=1005,qi=1006,fh=1007,Yr=1008,ya=1009,Tx=1010,bx=1011,dl=1012,Bp=1013,Zr=1014,va=1015,xl=1016,Fp=1017,Hp=1018,hl=1020,Ax=35902,Rx=35899,Cx=1021,wx=1022,Di=1023,pl=1026,ml=1027,Dx=1028,Gp=1029,Ux=1030,Vp=1031,kp=1033,_c=33776,vc=33777,xc=33778,yc=33779,ap=35840,rp=35841,sp=35842,op=35843,lp=36196,up=37492,cp=37496,fp=37808,dp=37809,hp=37810,pp=37811,mp=37812,gp=37813,_p=37814,vp=37815,xp=37816,yp=37817,Sp=37818,Mp=37819,Ep=37820,Tp=37821,bp=36492,Ap=36494,Rp=36495,Cp=36283,wp=36284,Dp=36285,Up=36286,Q1=3200,J1=3201,$1=0,tT=1,ar="",vi="srgb",ro="srgb-linear",bc="linear",je="srgb",Bs=7680,_v=519,eT=512,nT=513,iT=514,Nx=515,aT=516,rT=517,sT=518,oT=519,vv=35044,xv="300 es",ji=2e3,Ac=2001;class oo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,Np=180/Math.PI;function yl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[n&255]+Ln[n>>8&255]+"-"+Ln[n>>16&15|64]+Ln[n>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function we(o,n,a){return Math.max(n,Math.min(a,o))}function lT(o,n){return(o%n+n)%n}function hh(o,n,a){return(1-a)*o+a*n}function nl(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ke{constructor(n=0,a=0){ke.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(we(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let g=s[u+0],m=s[u+1],x=s[u+2],p=s[u+3];const y=f[d+0],M=f[d+1],b=f[d+2],R=f[d+3];if(h===0){n[a+0]=g,n[a+1]=m,n[a+2]=x,n[a+3]=p;return}if(h===1){n[a+0]=y,n[a+1]=M,n[a+2]=b,n[a+3]=R;return}if(p!==R||g!==y||m!==M||x!==b){let S=1-h;const v=g*y+m*M+x*b+p*R,O=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const V=Math.sqrt(N),F=Math.atan2(V,v*O);S=Math.sin(S*F)/V,h=Math.sin(h*F)/V}const D=h*O;if(g=g*S+y*D,m=m*S+M*D,x=x*S+b*D,p=p*S+R*D,S===1-h){const V=1/Math.sqrt(g*g+m*m+x*x+p*p);g*=V,m*=V,x*=V,p*=V}}n[a]=g,n[a+1]=m,n[a+2]=x,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],g=s[u+1],m=s[u+2],x=s[u+3],p=f[d],y=f[d+1],M=f[d+2],b=f[d+3];return n[a]=h*b+x*p+g*M-m*y,n[a+1]=g*b+x*y+m*p-h*M,n[a+2]=m*b+x*M+h*y-g*p,n[a+3]=x*b-h*p-g*y-m*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,g=Math.sin,m=h(s/2),x=h(u/2),p=h(f/2),y=g(s/2),M=g(u/2),b=g(f/2);switch(d){case"XYZ":this._x=y*x*p+m*M*b,this._y=m*M*p-y*x*b,this._z=m*x*b+y*M*p,this._w=m*x*p-y*M*b;break;case"YXZ":this._x=y*x*p+m*M*b,this._y=m*M*p-y*x*b,this._z=m*x*b-y*M*p,this._w=m*x*p+y*M*b;break;case"ZXY":this._x=y*x*p-m*M*b,this._y=m*M*p+y*x*b,this._z=m*x*b+y*M*p,this._w=m*x*p-y*M*b;break;case"ZYX":this._x=y*x*p-m*M*b,this._y=m*M*p+y*x*b,this._z=m*x*b-y*M*p,this._w=m*x*p+y*M*b;break;case"YZX":this._x=y*x*p+m*M*b,this._y=m*M*p+y*x*b,this._z=m*x*b-y*M*p,this._w=m*x*p-y*M*b;break;case"XZY":this._x=y*x*p-m*M*b,this._y=m*M*p-y*x*b,this._z=m*x*b+y*M*p,this._w=m*x*p+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],g=a[9],m=a[2],x=a[6],p=a[10],y=s+h+p;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(x-g)*M,this._y=(f-m)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(x-g)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+m)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-m)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(g+x)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+m)/M,this._y=(g+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(we(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,g=a._y,m=a._z,x=a._w;return this._x=s*x+d*h+u*m-f*g,this._y=u*x+d*g+f*h-s*m,this._z=f*x+d*m+s*g-u*h,this._w=d*x-s*h-u*g-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(g),x=Math.atan2(m,h),p=Math.sin((1-a)*x)/m,y=Math.sin(a*x)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=u*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(n=0,a=0,s=0){lt.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(yv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(yv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,g=n.w,m=2*(d*u-h*s),x=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+g*m+d*p-h*x,this.y=s+g*x+h*m-f*p,this.z=u+g*p+f*x-d*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this.z=we(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this.z=we(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,g=a.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return ph.copy(this).projectOnVector(n),this.sub(ph)}reflect(n){return this.sub(ph.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(we(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ph=new lt,yv=new Sl;class me{constructor(n,a,s,u,f,d,h,g,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,m)}set(n,a,s,u,f,d,h,g,m){const x=this.elements;return x[0]=n,x[1]=u,x[2]=h,x[3]=a,x[4]=f,x[5]=g,x[6]=s,x[7]=d,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],x=s[4],p=s[7],y=s[2],M=s[5],b=s[8],R=u[0],S=u[3],v=u[6],O=u[1],N=u[4],D=u[7],V=u[2],F=u[5],P=u[8];return f[0]=d*R+h*O+g*V,f[3]=d*S+h*N+g*F,f[6]=d*v+h*D+g*P,f[1]=m*R+x*O+p*V,f[4]=m*S+x*N+p*F,f[7]=m*v+x*D+p*P,f[2]=y*R+M*O+b*V,f[5]=y*S+M*N+b*F,f[8]=y*v+M*D+b*P,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],m=n[7],x=n[8];return a*d*x-a*h*m-s*f*x+s*h*g+u*f*m-u*d*g}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],m=n[7],x=n[8],p=x*d-h*m,y=h*g-x*f,M=m*f-d*g,b=a*p+s*y+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=p*R,n[1]=(u*m-x*s)*R,n[2]=(h*s-u*d)*R,n[3]=y*R,n[4]=(x*a-u*g)*R,n[5]=(u*f-h*a)*R,n[6]=M*R,n[7]=(s*g-m*a)*R,n[8]=(d*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+n,-u*m,u*g,-u*(-m*d+g*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(mh.makeScale(n,a)),this}rotate(n){return this.premultiply(mh.makeRotation(-n)),this}translate(n,a){return this.premultiply(mh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const mh=new me;function Lx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function gl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uT(){const o=gl("canvas");return o.style.display="block",o}const Sv={};function _l(o){o in Sv||(Sv[o]=!0,console.warn(o))}function cT(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const Mv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ev=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fT(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(u.r=xa(u.r),u.g=xa(u.g),u.b=xa(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(u.r=eo(u.r),u.g=eo(u.g),u.b=eo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ar?bc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return _l("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return _l("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[ro]:{primaries:n,whitePoint:s,transfer:bc,toXYZ:Mv,fromXYZ:Ev,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:n,whitePoint:s,transfer:je,toXYZ:Mv,fromXYZ:Ev,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const Oe=fT();function xa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function eo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class dT{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Fs===void 0&&(Fs=gl("canvas")),Fs.width=n.width,Fs.height=n.height;const u=Fs.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Fs}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=gl("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=xa(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(xa(a[s]/255)*255):a[s]=xa(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let hT=0;class Xp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hT++}),this.uuid=yl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(gh(u[d].image)):f.push(gh(u[d]))}else f=gh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function gh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?dT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pT=0;const _h=new lt;class Gn extends oo{constructor(n=Gn.DEFAULT_IMAGE,a=Gn.DEFAULT_MAPPING,s=jr,u=jr,f=qi,d=Yr,h=Di,g=ya,m=Gn.DEFAULT_ANISOTROPY,x=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pT++}),this.uuid=yl(),this.name="",this.source=new Xp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Ex)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Tc:n.x=n.x-Math.floor(n.x);break;case jr:n.x=n.x<0?0:1;break;case ip:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Tc:n.y=n.y-Math.floor(n.y);break;case jr:n.y=n.y<0?0:1;break;case ip:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Ex;Gn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,u=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const g=n.elements,m=g[0],x=g[4],p=g[8],y=g[1],M=g[5],b=g[9],R=g[2],S=g[6],v=g[10];if(Math.abs(x-y)<.01&&Math.abs(p-R)<.01&&Math.abs(b-S)<.01){if(Math.abs(x+y)<.1&&Math.abs(p+R)<.1&&Math.abs(b+S)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const N=(m+1)/2,D=(M+1)/2,V=(v+1)/2,F=(x+y)/4,P=(p+R)/4,j=(b+S)/4;return N>D&&N>V?N<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(N),u=F/s,f=P/s):D>V?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=F/u,f=j/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=P/f,u=j/f),this.set(s,u,f,a),this}let O=Math.sqrt((S-b)*(S-b)+(p-R)*(p-R)+(y-x)*(y-x));return Math.abs(O)<.001&&(O=1),this.x=(S-b)/O,this.y=(p-R)/O,this.z=(y-x)/O,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this.z=we(this.z,n.z,a.z),this.w=we(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this.z=we(this.z,n,a),this.w=we(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mT extends oo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Gn(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Xp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kr extends mT{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Ox extends Gn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class gT extends Gn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml{constructor(n=new lt(1/0,1/0,1/0),a=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(bi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(bi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=bi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,bi):bi.fromBufferAttribute(f,d),bi.applyMatrix4(n.matrixWorld),this.expandByPoint(bi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ku.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ku.copy(s.boundingBox)),Ku.applyMatrix4(n.matrixWorld),this.union(Ku)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,bi),bi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(il),Qu.subVectors(this.max,il),Hs.subVectors(n.a,il),Gs.subVectors(n.b,il),Vs.subVectors(n.c,il),Qa.subVectors(Gs,Hs),Ja.subVectors(Vs,Gs),zr.subVectors(Hs,Vs);let a=[0,-Qa.z,Qa.y,0,-Ja.z,Ja.y,0,-zr.z,zr.y,Qa.z,0,-Qa.x,Ja.z,0,-Ja.x,zr.z,0,-zr.x,-Qa.y,Qa.x,0,-Ja.y,Ja.x,0,-zr.y,zr.x,0];return!vh(a,Hs,Gs,Vs,Qu)||(a=[1,0,0,0,1,0,0,0,1],!vh(a,Hs,Gs,Vs,Qu))?!1:(Ju.crossVectors(Qa,Ja),a=[Ju.x,Ju.y,Ju.z],vh(a,Hs,Gs,Vs,Qu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,bi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(bi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(fa),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const fa=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],bi=new lt,Ku=new Ml,Hs=new lt,Gs=new lt,Vs=new lt,Qa=new lt,Ja=new lt,zr=new lt,il=new lt,Qu=new lt,Ju=new lt,Pr=new lt;function vh(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Pr.fromArray(o,f);const h=u.x*Math.abs(Pr.x)+u.y*Math.abs(Pr.y)+u.z*Math.abs(Pr.z),g=n.dot(Pr),m=a.dot(Pr),x=s.dot(Pr);if(Math.max(-Math.max(g,m,x),Math.min(g,m,x))>h)return!1}return!0}const _T=new Ml,al=new lt,xh=new lt;class qp{constructor(n=new lt,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):_T.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;al.subVectors(n,this.center);const a=al.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(al,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(xh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(al.copy(n.center).add(xh)),this.expandByPoint(al.copy(n.center).sub(xh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const da=new lt,yh=new lt,$u=new lt,$a=new lt,Sh=new lt,tc=new lt,Mh=new lt;class vT{constructor(n=new lt,a=new lt(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,da)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=da.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){yh.copy(n).add(a).multiplyScalar(.5),$u.copy(a).sub(n).normalize(),$a.copy(this.origin).sub(yh);const f=n.distanceTo(a)*.5,d=-this.direction.dot($u),h=$a.dot(this.direction),g=-$a.dot($u),m=$a.lengthSq(),x=Math.abs(1-d*d);let p,y,M,b;if(x>0)if(p=d*g-h,y=d*h-g,b=f*x,p>=0)if(y>=-b)if(y<=b){const R=1/x;p*=R,y*=R,M=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),M=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),M=-p*p+y*(y+2*g)+m;else y<=-b?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+y*(y+2*g)+m):y<=b?(p=0,y=Math.min(Math.max(-f,-g),f),M=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),M=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(yh).addScaledVector($u,y),M}intersectSphere(n,a){da.subVectors(n.center,this.origin);const s=da.dot(this.direction),u=da.dot(da)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,g;const m=1/this.direction.x,x=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(n.min.x-y.x)*m,u=(n.max.x-y.x)*m):(s=(n.max.x-y.x)*m,u=(n.min.x-y.x)*m),x>=0?(f=(n.min.y-y.y)*x,d=(n.max.y-y.y)*x):(f=(n.max.y-y.y)*x,d=(n.min.y-y.y)*x),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-y.z)*p,g=(n.max.z-y.z)*p):(h=(n.max.z-y.z)*p,g=(n.min.z-y.z)*p),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,da)!==null}intersectTriangle(n,a,s,u,f){Sh.subVectors(a,n),tc.subVectors(s,n),Mh.crossVectors(Sh,tc);let d=this.direction.dot(Mh),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;$a.subVectors(this.origin,n);const g=h*this.direction.dot(tc.crossVectors($a,tc));if(g<0)return null;const m=h*this.direction.dot(Sh.cross($a));if(m<0||g+m>d)return null;const x=-h*$a.dot(Mh);return x<0?null:this.at(x/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n{constructor(n,a,s,u,f,d,h,g,m,x,p,y,M,b,R,S){_n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,g,m,x,p,y,M,b,R,S)}set(n,a,s,u,f,d,h,g,m,x,p,y,M,b,R,S){const v=this.elements;return v[0]=n,v[4]=a,v[8]=s,v[12]=u,v[1]=f,v[5]=d,v[9]=h,v[13]=g,v[2]=m,v[6]=x,v[10]=p,v[14]=y,v[3]=M,v[7]=b,v[11]=R,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/ks.setFromMatrixColumn(n,0).length(),f=1/ks.setFromMatrixColumn(n,1).length(),d=1/ks.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),m=Math.sin(u),x=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const y=d*x,M=d*p,b=h*x,R=h*p;a[0]=g*x,a[4]=-g*p,a[8]=m,a[1]=M+b*m,a[5]=y-R*m,a[9]=-h*g,a[2]=R-y*m,a[6]=b+M*m,a[10]=d*g}else if(n.order==="YXZ"){const y=g*x,M=g*p,b=m*x,R=m*p;a[0]=y+R*h,a[4]=b*h-M,a[8]=d*m,a[1]=d*p,a[5]=d*x,a[9]=-h,a[2]=M*h-b,a[6]=R+y*h,a[10]=d*g}else if(n.order==="ZXY"){const y=g*x,M=g*p,b=m*x,R=m*p;a[0]=y-R*h,a[4]=-d*p,a[8]=b+M*h,a[1]=M+b*h,a[5]=d*x,a[9]=R-y*h,a[2]=-d*m,a[6]=h,a[10]=d*g}else if(n.order==="ZYX"){const y=d*x,M=d*p,b=h*x,R=h*p;a[0]=g*x,a[4]=b*m-M,a[8]=y*m+R,a[1]=g*p,a[5]=R*m+y,a[9]=M*m-b,a[2]=-m,a[6]=h*g,a[10]=d*g}else if(n.order==="YZX"){const y=d*g,M=d*m,b=h*g,R=h*m;a[0]=g*x,a[4]=R-y*p,a[8]=b*p+M,a[1]=p,a[5]=d*x,a[9]=-h*x,a[2]=-m*x,a[6]=M*p+b,a[10]=y-R*p}else if(n.order==="XZY"){const y=d*g,M=d*m,b=h*g,R=h*m;a[0]=g*x,a[4]=-p,a[8]=m*x,a[1]=y*p+R,a[5]=d*x,a[9]=M*p-b,a[2]=b*p-M,a[6]=h*x,a[10]=R*p+y}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(xT,n,yT)}lookAt(n,a,s){const u=this.elements;return ai.subVectors(n,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),tr.crossVectors(s,ai),tr.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),tr.crossVectors(s,ai)),tr.normalize(),ec.crossVectors(ai,tr),u[0]=tr.x,u[4]=ec.x,u[8]=ai.x,u[1]=tr.y,u[5]=ec.y,u[9]=ai.y,u[2]=tr.z,u[6]=ec.z,u[10]=ai.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],x=s[1],p=s[5],y=s[9],M=s[13],b=s[2],R=s[6],S=s[10],v=s[14],O=s[3],N=s[7],D=s[11],V=s[15],F=u[0],P=u[4],j=u[8],w=u[12],C=u[1],k=u[5],nt=u[9],ct=u[13],pt=u[2],ot=u[6],H=u[10],ut=u[14],Y=u[3],q=u[7],at=u[11],yt=u[15];return f[0]=d*F+h*C+g*pt+m*Y,f[4]=d*P+h*k+g*ot+m*q,f[8]=d*j+h*nt+g*H+m*at,f[12]=d*w+h*ct+g*ut+m*yt,f[1]=x*F+p*C+y*pt+M*Y,f[5]=x*P+p*k+y*ot+M*q,f[9]=x*j+p*nt+y*H+M*at,f[13]=x*w+p*ct+y*ut+M*yt,f[2]=b*F+R*C+S*pt+v*Y,f[6]=b*P+R*k+S*ot+v*q,f[10]=b*j+R*nt+S*H+v*at,f[14]=b*w+R*ct+S*ut+v*yt,f[3]=O*F+N*C+D*pt+V*Y,f[7]=O*P+N*k+D*ot+V*q,f[11]=O*j+N*nt+D*H+V*at,f[15]=O*w+N*ct+D*ut+V*yt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],g=n[9],m=n[13],x=n[2],p=n[6],y=n[10],M=n[14],b=n[3],R=n[7],S=n[11],v=n[15];return b*(+f*g*p-u*m*p-f*h*y+s*m*y+u*h*M-s*g*M)+R*(+a*g*M-a*m*y+f*d*y-u*d*M+u*m*x-f*g*x)+S*(+a*m*p-a*h*M-f*d*p+s*d*M+f*h*x-s*m*x)+v*(-u*h*x-a*g*p+a*h*y+u*d*p-s*d*y+s*g*x)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],g=n[6],m=n[7],x=n[8],p=n[9],y=n[10],M=n[11],b=n[12],R=n[13],S=n[14],v=n[15],O=p*S*m-R*y*m+R*g*M-h*S*M-p*g*v+h*y*v,N=b*y*m-x*S*m-b*g*M+d*S*M+x*g*v-d*y*v,D=x*R*m-b*p*m+b*h*M-d*R*M-x*h*v+d*p*v,V=b*p*g-x*R*g-b*h*y+d*R*y+x*h*S-d*p*S,F=a*O+s*N+u*D+f*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return n[0]=O*P,n[1]=(R*y*f-p*S*f-R*u*M+s*S*M+p*u*v-s*y*v)*P,n[2]=(h*S*f-R*g*f+R*u*m-s*S*m-h*u*v+s*g*v)*P,n[3]=(p*g*f-h*y*f-p*u*m+s*y*m+h*u*M-s*g*M)*P,n[4]=N*P,n[5]=(x*S*f-b*y*f+b*u*M-a*S*M-x*u*v+a*y*v)*P,n[6]=(b*g*f-d*S*f-b*u*m+a*S*m+d*u*v-a*g*v)*P,n[7]=(d*y*f-x*g*f+x*u*m-a*y*m-d*u*M+a*g*M)*P,n[8]=D*P,n[9]=(b*p*f-x*R*f-b*s*M+a*R*M+x*s*v-a*p*v)*P,n[10]=(d*R*f-b*h*f+b*s*m-a*R*m-d*s*v+a*h*v)*P,n[11]=(x*h*f-d*p*f-x*s*m+a*p*m+d*s*M-a*h*M)*P,n[12]=V*P,n[13]=(x*R*u-b*p*u+b*s*y-a*R*y-x*s*S+a*p*S)*P,n[14]=(b*h*u-d*R*u-b*s*g+a*R*g+d*s*S-a*h*S)*P,n[15]=(d*p*u-x*h*u+x*s*g-a*p*g-d*s*y+a*h*y)*P,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,g=n.z,m=f*d,x=f*h;return this.set(m*d+s,m*h-u*g,m*g+u*h,0,m*h+u*g,x*h+s,x*g-u*d,0,m*g-u*h,x*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,m=f+f,x=d+d,p=h+h,y=f*m,M=f*x,b=f*p,R=d*x,S=d*p,v=h*p,O=g*m,N=g*x,D=g*p,V=s.x,F=s.y,P=s.z;return u[0]=(1-(R+v))*V,u[1]=(M+D)*V,u[2]=(b-N)*V,u[3]=0,u[4]=(M-D)*F,u[5]=(1-(y+v))*F,u[6]=(S+O)*F,u[7]=0,u[8]=(b+N)*P,u[9]=(S-O)*P,u[10]=(1-(y+R))*P,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=ks.set(u[0],u[1],u[2]).length();const d=ks.set(u[4],u[5],u[6]).length(),h=ks.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ai.copy(this);const m=1/f,x=1/d,p=1/h;return Ai.elements[0]*=m,Ai.elements[1]*=m,Ai.elements[2]*=m,Ai.elements[4]*=x,Ai.elements[5]*=x,Ai.elements[6]*=x,Ai.elements[8]*=p,Ai.elements[9]*=p,Ai.elements[10]*=p,a.setFromRotationMatrix(Ai),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=ji,g=!1){const m=this.elements,x=2*f/(a-n),p=2*f/(s-u),y=(a+n)/(a-n),M=(s+u)/(s-u);let b,R;if(g)b=f/(d-f),R=d*f/(d-f);else if(h===ji)b=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Ac)b=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=ji,g=!1){const m=this.elements,x=2/(a-n),p=2/(s-u),y=-(a+n)/(a-n),M=-(s+u)/(s-u);let b,R;if(g)b=1/(d-f),R=d/(d-f);else if(h===ji)b=-2/(d-f),R=-(d+f)/(d-f);else if(h===Ac)b=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const ks=new lt,Ai=new _n,xT=new lt(0,0,0),yT=new lt(1,1,1),tr=new lt,ec=new lt,ai=new lt,Tv=new _n,bv=new Sl;class Sa{constructor(n=0,a=0,s=0,u=Sa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],g=u[1],m=u[5],x=u[9],p=u[2],y=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-we(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return Tv.makeRotationFromQuaternion(n),this.setFromRotationMatrix(Tv,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return bv.setFromEuler(this),this.setFromQuaternion(bv,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sa.DEFAULT_ORDER="XYZ";class zx{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let ST=0;const Av=new lt,Xs=new Sl,ha=new _n,nc=new lt,rl=new lt,MT=new lt,ET=new Sl,Rv=new lt(1,0,0),Cv=new lt(0,1,0),wv=new lt(0,0,1),Dv={type:"added"},TT={type:"removed"},qs={type:"childadded",child:null},Eh={type:"childremoved",child:null};class si extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=yl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const n=new lt,a=new Sa,s=new Sl,u=new lt(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new _n},normalMatrix:{value:new me}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.premultiply(Xs),this}rotateX(n){return this.rotateOnAxis(Rv,n)}rotateY(n){return this.rotateOnAxis(Cv,n)}rotateZ(n){return this.rotateOnAxis(wv,n)}translateOnAxis(n,a){return Av.copy(n).applyQuaternion(this.quaternion),this.position.add(Av.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(Rv,n)}translateY(n){return this.translateOnAxis(Cv,n)}translateZ(n){return this.translateOnAxis(wv,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?nc.copy(n):nc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(rl,nc,this.up):ha.lookAt(nc,rl,this.up),this.quaternion.setFromRotationMatrix(ha),u&&(ha.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(ha),this.quaternion.premultiply(Xs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(Dv),qs.child=n,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(TT),Eh.child=n,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),ha.multiply(n.parent.matrixWorld)),n.applyMatrix4(ha),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(Dv),qs.child=n,this.dispatchEvent(qs),qs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,n,MT),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,ET,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(n)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,x=g.length;m<x;m++){const p=g[m];f(n.shapes,p)}else f(n.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(n.materials,this.material[g]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(n.animations,g))}}if(a){const h=d(n.geometries),g=d(n.materials),m=d(n.textures),x=d(n.images),p=d(n.shapes),y=d(n.skeletons),M=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const g=[];for(const m in h){const x=h[m];delete x.metadata,g.push(x)}return g}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}si.DEFAULT_UP=new lt(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new lt,pa=new lt,Th=new lt,ma=new lt,js=new lt,Ys=new lt,Uv=new lt,bh=new lt,Ah=new lt,Rh=new lt,Ch=new on,wh=new on,Dh=new on;class wi{constructor(n=new lt,a=new lt,s=new lt){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Ri.subVectors(n,a),u.cross(Ri);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Ri.subVectors(u,a),pa.subVectors(s,a),Th.subVectors(n,a);const d=Ri.dot(Ri),h=Ri.dot(pa),g=Ri.dot(Th),m=pa.dot(pa),x=pa.dot(Th),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,M=(m*g-h*x)*y,b=(d*x-h*g)*y;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,ma)===null?!1:ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(n,a,s,u,f,d,h,g){return this.getBarycoord(n,a,s,u,ma)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,ma.x),g.addScaledVector(d,ma.y),g.addScaledVector(h,ma.z),g)}static getInterpolatedAttribute(n,a,s,u,f,d){return Ch.setScalar(0),wh.setScalar(0),Dh.setScalar(0),Ch.fromBufferAttribute(n,a),wh.fromBufferAttribute(n,s),Dh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Ch,f.x),d.addScaledVector(wh,f.y),d.addScaledVector(Dh,f.z),d}static isFrontFacing(n,a,s,u){return Ri.subVectors(s,a),pa.subVectors(n,a),Ri.cross(pa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ri.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),Ri.cross(pa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return wi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return wi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return wi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return wi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return wi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;js.subVectors(u,s),Ys.subVectors(f,s),bh.subVectors(n,s);const g=js.dot(bh),m=Ys.dot(bh);if(g<=0&&m<=0)return a.copy(s);Ah.subVectors(n,u);const x=js.dot(Ah),p=Ys.dot(Ah);if(x>=0&&p<=x)return a.copy(u);const y=g*p-x*m;if(y<=0&&g>=0&&x<=0)return d=g/(g-x),a.copy(s).addScaledVector(js,d);Rh.subVectors(n,f);const M=js.dot(Rh),b=Ys.dot(Rh);if(b>=0&&M<=b)return a.copy(f);const R=M*m-g*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),a.copy(s).addScaledVector(Ys,h);const S=x*b-M*p;if(S<=0&&p-x>=0&&M-b>=0)return Uv.subVectors(f,u),h=(p-x)/(p-x+(M-b)),a.copy(u).addScaledVector(Uv,h);const v=1/(S+R+y);return d=R*v,h=y*v,a.copy(s).addScaledVector(js,d).addScaledVector(Ys,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Uh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Ye{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=vi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Oe.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Oe.workingColorSpace){return this.r=n,this.g=a,this.b=s,Oe.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Oe.workingColorSpace){if(n=lT(n,1),a=we(a,0,1),s=we(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Uh(d,f,n+1/3),this.g=Uh(d,f,n),this.b=Uh(d,f,n-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(n,a=vi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=vi){const s=Px[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=xa(n.r),this.g=xa(n.g),this.b=xa(n.b),this}copyLinearToSRGB(n){return this.r=eo(n.r),this.g=eo(n.g),this.b=eo(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=vi){return Oe.workingToColorSpace(On.copy(this),n),Math.round(we(On.r*255,0,255))*65536+Math.round(we(On.g*255,0,255))*256+Math.round(we(On.b*255,0,255))}getHexString(n=vi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),a);const s=On.r,u=On.g,f=On.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,m;const x=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=x<=.5?p/(d+h):p/(2-d-h),d){case s:g=(u-f)/p+(u<f?6:0);break;case u:g=(f-s)/p+2;break;case f:g=(s-u)/p+4;break}g/=6}return n.h=g,n.s=m,n.l=x,n}getRGB(n,a=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),a),n.r=On.r,n.g=On.g,n.b=On.b,n}getStyle(n=vi){Oe.workingToColorSpace(On.copy(this),n);const a=On.r,s=On.g,u=On.b;return n!==vi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(er),this.setHSL(er.h+n,er.s+a,er.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(er),n.getHSL(ic);const s=hh(er.h,ic.h,a),u=hh(er.s,ic.s,a),f=hh(er.l,ic.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ye;Ye.NAMES=Px;let bT=0;class wc extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bT++}),this.uuid=yl(),this.name="",this.type="Material",this.blending=to,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Yh,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_v,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==jh&&(s.blendSrc=this.blendSrc),this.blendDst!==Yh&&(s.blendDst=this.blendDst),this.blendEquation!==Xr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_v&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Ix extends wc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sa,this.combine=Mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const hn=new lt,ac=new ke;let AT=0;class Wi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AT++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=vv,this.updateRanges=[],this.gpuType=va,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)ac.fromBufferAttribute(this,a),ac.applyMatrix3(n),this.setXY(a,ac.x,ac.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=nl(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Yn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=nl(a,this.array)),a}setX(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=nl(a,this.array)),a}setY(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=nl(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=nl(a,this.array)),a}setW(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),u=Yn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),u=Yn(u,this.array),f=Yn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==vv&&(n.usage=this.usage),n}}class Bx extends Wi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Fx extends Wi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Wr extends Wi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let RT=0;const _i=new _n,Nh=new si,Ws=new lt,ri=new Ml,sl=new Ml,En=new lt;class Qr extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=yl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(Lx(n)?Fx:Bx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return _i.makeRotationFromQuaternion(n),this.applyMatrix4(_i),this}rotateX(n){return _i.makeRotationX(n),this.applyMatrix4(_i),this}rotateY(n){return _i.makeRotationY(n),this.applyMatrix4(_i),this}rotateZ(n){return _i.makeRotationZ(n),this.applyMatrix4(_i),this}translate(n,a,s){return _i.makeTranslation(n,a,s),this.applyMatrix4(_i),this}scale(n,a,s){return _i.makeScale(n,a,s),this.applyMatrix4(_i),this}lookAt(n){return Nh.lookAt(n),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Wr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ml);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(n){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];sl.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,sl.min),ri.expandByPoint(En),En.addVectors(ri.max,sl.max),ri.expandByPoint(En)):(ri.expandByPoint(sl.min),ri.expandByPoint(sl.max))}ri.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)En.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(En));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let m=0,x=h.count;m<x;m++)En.fromBufferAttribute(h,m),g&&(Ws.fromBufferAttribute(n,m),En.add(Ws)),u=Math.max(u,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let j=0;j<s.count;j++)h[j]=new lt,g[j]=new lt;const m=new lt,x=new lt,p=new lt,y=new ke,M=new ke,b=new ke,R=new lt,S=new lt;function v(j,w,C){m.fromBufferAttribute(s,j),x.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),y.fromBufferAttribute(f,j),M.fromBufferAttribute(f,w),b.fromBufferAttribute(f,C),x.sub(m),p.sub(m),M.sub(y),b.sub(y);const k=1/(M.x*b.y-b.x*M.y);isFinite(k)&&(R.copy(x).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(k),S.copy(p).multiplyScalar(M.x).addScaledVector(x,-b.x).multiplyScalar(k),h[j].add(R),h[w].add(R),h[C].add(R),g[j].add(S),g[w].add(S),g[C].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:n.count}]);for(let j=0,w=O.length;j<w;++j){const C=O[j],k=C.start,nt=C.count;for(let ct=k,pt=k+nt;ct<pt;ct+=3)v(n.getX(ct+0),n.getX(ct+1),n.getX(ct+2))}const N=new lt,D=new lt,V=new lt,F=new lt;function P(j){V.fromBufferAttribute(u,j),F.copy(V);const w=h[j];N.copy(w),N.sub(V.multiplyScalar(V.dot(w))).normalize(),D.crossVectors(F,w);const k=D.dot(g[j])<0?-1:1;d.setXYZW(j,N.x,N.y,N.z,k)}for(let j=0,w=O.length;j<w;++j){const C=O[j],k=C.start,nt=C.count;for(let ct=k,pt=k+nt;ct<pt;ct+=3)P(n.getX(ct+0)),P(n.getX(ct+1)),P(n.getX(ct+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Wi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const u=new lt,f=new lt,d=new lt,h=new lt,g=new lt,m=new lt,x=new lt,p=new lt;if(n)for(let y=0,M=n.count;y<M;y+=3){const b=n.getX(y+0),R=n.getX(y+1),S=n.getX(y+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,S),x.subVectors(d,f),p.subVectors(u,f),x.cross(p),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,S),h.add(x),g.add(x),m.add(x),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,g.x,g.y,g.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=a.count;y<M;y+=3)u.fromBufferAttribute(a,y+0),f.fromBufferAttribute(a,y+1),d.fromBufferAttribute(a,y+2),x.subVectors(d,f),p.subVectors(u,f),x.cross(p),s.setXYZ(y+0,x.x,x.y,x.z),s.setXYZ(y+1,x.x,x.y,x.z),s.setXYZ(y+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)En.fromBufferAttribute(n,a),En.normalize(),n.setXYZ(a,En.x,En.y,En.z)}toNonIndexed(){function n(h,g){const m=h.array,x=h.itemSize,p=h.normalized,y=new m.constructor(g.length*x);let M=0,b=0;for(let R=0,S=g.length;R<S;R++){h.isInterleavedBufferAttribute?M=g[R]*h.data.stride+h.offset:M=g[R]*x;for(let v=0;v<x;v++)y[b++]=m[M++]}return new Wi(y,x,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Qr,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],m=n(g,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let x=0,p=m.length;x<p;x++){const y=m[x],M=n(y,s);g.push(M)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(n[m]=g[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const m=s[g];n.data.attributes[g]=m.toJSON(n.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],x=[];for(let p=0,y=m.length;p<y;p++){const M=m[p];x.push(M.toJSON(n.data))}x.length>0&&(u[g]=x,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const x=u[m];this.setAttribute(m,x.clone(a))}const f=n.morphAttributes;for(const m in f){const x=[],p=f[m];for(let y=0,M=p.length;y<M;y++)x.push(p[y].clone(a));this.morphAttributes[m]=x}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let m=0,x=d.length;m<x;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=n.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nv=new _n,Ir=new vT,rc=new qp,Lv=new lt,sc=new lt,oc=new lt,lc=new lt,Lh=new lt,uc=new lt,Ov=new lt,cc=new lt;class Yi extends si{constructor(n=new Qr,a=new Ix){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){uc.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const x=h[g],p=f[g];x!==0&&(Lh.fromBufferAttribute(p,n),d?uc.addScaledVector(Lh,x):uc.addScaledVector(Lh.sub(a),x))}a.add(uc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(f),Ir.copy(n.ray).recast(n.near),!(rc.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(rc,Lv)===null||Ir.origin.distanceToSquared(Lv)>(n.far-n.near)**2))&&(Nv.copy(f).invert(),Ir.copy(n.ray).applyMatrix4(Nv),!(s.boundingBox!==null&&Ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Ir)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,x=f.attributes.uv1,p=f.attributes.normal,y=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const S=y[b],v=d[S.materialIndex],O=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,V=N;D<V;D+=3){const F=h.getX(D),P=h.getX(D+1),j=h.getX(D+2);u=fc(this,v,n,s,m,x,p,F,P,j),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=S.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let S=b,v=R;S<v;S+=3){const O=h.getX(S),N=h.getX(S+1),D=h.getX(S+2);u=fc(this,d,n,s,m,x,p,O,N,D),u&&(u.faceIndex=Math.floor(S/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let b=0,R=y.length;b<R;b++){const S=y[b],v=d[S.materialIndex],O=Math.max(S.start,M.start),N=Math.min(g.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,V=N;D<V;D+=3){const F=D,P=D+1,j=D+2;u=fc(this,v,n,s,m,x,p,F,P,j),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=S.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(g.count,M.start+M.count);for(let S=b,v=R;S<v;S+=3){const O=S,N=S+1,D=S+2;u=fc(this,d,n,s,m,x,p,O,N,D),u&&(u.faceIndex=Math.floor(S/3),a.push(u))}}}}function CT(o,n,a,s,u,f,d,h){let g;if(n.side===Wn?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,n.side===cr,h),g===null)return null;cc.copy(h),cc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(cc);return m<a.near||m>a.far?null:{distance:m,point:cc.clone(),object:o}}function fc(o,n,a,s,u,f,d,h,g,m){o.getVertexPosition(h,sc),o.getVertexPosition(g,oc),o.getVertexPosition(m,lc);const x=CT(o,n,a,s,sc,oc,lc,Ov);if(x){const p=new lt;wi.getBarycoord(Ov,sc,oc,lc,p),u&&(x.uv=wi.getInterpolatedAttribute(u,h,g,m,p,new ke)),f&&(x.uv1=wi.getInterpolatedAttribute(f,h,g,m,p,new ke)),d&&(x.normal=wi.getInterpolatedAttribute(d,h,g,m,p,new lt),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new lt,materialIndex:0};wi.getNormal(sc,oc,lc,y.normal),x.face=y,x.barycoord=p}return x}class El extends Qr{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],x=[],p=[];let y=0,M=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new Wr(m,3)),this.setAttribute("normal",new Wr(x,3)),this.setAttribute("uv",new Wr(p,2));function b(R,S,v,O,N,D,V,F,P,j,w){const C=D/P,k=V/j,nt=D/2,ct=V/2,pt=F/2,ot=P+1,H=j+1;let ut=0,Y=0;const q=new lt;for(let at=0;at<H;at++){const yt=at*k-ct;for(let Jt=0;Jt<ot;Jt++){const Wt=Jt*C-nt;q[R]=Wt*O,q[S]=yt*N,q[v]=pt,m.push(q.x,q.y,q.z),q[R]=0,q[S]=0,q[v]=F>0?1:-1,x.push(q.x,q.y,q.z),p.push(Jt/P),p.push(1-at/j),ut+=1}}for(let at=0;at<j;at++)for(let yt=0;yt<P;yt++){const Jt=y+yt+ot*at,Wt=y+yt+ot*(at+1),I=y+(yt+1)+ot*(at+1),ht=y+(yt+1)+ot*at;g.push(Jt,Wt,ht),g.push(Wt,I,ht),Y+=6}h.addGroup(M,Y,w),M+=Y,y+=ut}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new El(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function so(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Hn(o){const n={};for(let a=0;a<o.length;a++){const s=so(o[a]);for(const u in s)n[u]=s[u]}return n}function wT(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Hx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Oe.workingColorSpace}const DT={clone:so,merge:Hn};var UT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ma extends wc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UT,this.fragmentShader=NT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=so(n.uniforms),this.uniformsGroups=wT(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class jp extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new lt,zv=new ke,Pv=new ke;class Ci extends jp{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Np*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Np*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(nr.x,nr.y).multiplyScalar(-n/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(nr.x,nr.y).multiplyScalar(-n/nr.z)}getViewSize(n,a){return this.getViewBounds(n,zv,Pv),a.subVectors(Pv,zv)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(dh*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/g,a-=d.offsetY*s/m,u*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Zs=-90,Ks=1;class LT extends si{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ci(Zs,Ks,n,a);u.layers=this.layers,this.add(u);const f=new Ci(Zs,Ks,n,a);f.layers=this.layers,this.add(f);const d=new Ci(Zs,Ks,n,a);d.layers=this.layers,this.add(d);const h=new Ci(Zs,Ks,n,a);h.layers=this.layers,this.add(h);const g=new Ci(Zs,Ks,n,a);g.layers=this.layers,this.add(g);const m=new Ci(Zs,Ks,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,g]=a;for(const m of a)this.remove(m);if(n===ji)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(n===Ac)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,x]=this.children,p=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,g),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,x),n.setRenderTarget(p,y,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Gx extends Gn{constructor(n=[],a=io,s,u,f,d,h,g,m,x){super(n,a,s,u,f,d,h,g,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class OT extends Kr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Gx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new El(5,5,5),f=new Ma({name:"CubemapFromEquirect",uniforms:so(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=a;const d=new Yi(u,f),h=a.minFilter;return a.minFilter===Yr&&(a.minFilter=qi),new LT(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class dc extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zT={type:"move"};class Oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){d=!0;for(const R of n.hand.values()){const S=a.getJointPose(R,s),v=this._getHandJoint(m,R);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const x=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=x.position.distanceTo(p.position),M=.02,b=.005;m.inputState.pinching&&y>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&y<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else g!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(zT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new dc;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class PT extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sa,this.environmentIntensity=1,this.environmentRotation=new Sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const zh=new lt,IT=new lt,BT=new me;class Gr{constructor(n=new lt(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=zh.subVectors(s,a).cross(IT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(zh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||BT.getNormalMatrix(n),u=this.coplanarPoint(zh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Br=new qp,FT=new ke(.5,.5),hc=new lt;class Vx{constructor(n=new Gr,a=new Gr,s=new Gr,u=new Gr,f=new Gr,d=new Gr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=ji,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],g=f[2],m=f[3],x=f[4],p=f[5],y=f[6],M=f[7],b=f[8],R=f[9],S=f[10],v=f[11],O=f[12],N=f[13],D=f[14],V=f[15];if(u[0].setComponents(m-d,M-x,v-b,V-O).normalize(),u[1].setComponents(m+d,M+x,v+b,V+O).normalize(),u[2].setComponents(m+h,M+p,v+R,V+N).normalize(),u[3].setComponents(m-h,M-p,v-R,V-N).normalize(),s)u[4].setComponents(g,y,S,D).normalize(),u[5].setComponents(m-g,M-y,v-S,V-D).normalize();else if(u[4].setComponents(m-g,M-y,v-S,V-D).normalize(),a===ji)u[5].setComponents(m+g,M+y,v+S,V+D).normalize();else if(a===Ac)u[5].setComponents(g,y,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Br.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(n){Br.center.set(0,0,0);const a=FT.distanceTo(n.center);return Br.radius=.7071067811865476+a,Br.applyMatrix4(n.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(hc.x=u.normal.x>0?n.max.x:n.min.x,hc.y=u.normal.y>0?n.max.y:n.min.y,hc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(hc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kx extends Gn{constructor(n,a,s=Zr,u,f,d,h=Ui,g=Ui,m,x=pl,p=1){if(x!==pl&&x!==ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:n,height:a,depth:p};super(y,u,f,d,h,g,x,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Xp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Xx extends Gn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Tl extends Qr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),g=Math.floor(u),m=h+1,x=g+1,p=n/h,y=a/g,M=[],b=[],R=[],S=[];for(let v=0;v<x;v++){const O=v*y-d;for(let N=0;N<m;N++){const D=N*p-f;b.push(D,-O,0),R.push(0,0,1),S.push(N/h),S.push(1-v/g)}}for(let v=0;v<g;v++)for(let O=0;O<h;O++){const N=O+m*v,D=O+m*(v+1),V=O+1+m*(v+1),F=O+1+m*v;M.push(N,D,F),M.push(D,V,F)}this.setIndex(M),this.setAttribute("position",new Wr(b,3)),this.setAttribute("normal",new Wr(R,3)),this.setAttribute("uv",new Wr(S,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Tl(n.width,n.height,n.widthSegments,n.heightSegments)}}class HT extends wc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class GT extends wc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}const Ph={enabled:!1,files:{},add:function(o,n){this.enabled!==!1&&(this.files[o]=n)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class VT{constructor(n,a,s){const u=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=n,this.onProgress=a,this.onError=s,this.abortController=new AbortController,this.itemStart=function(x){h++,f===!1&&u.onStart!==void 0&&u.onStart(x,d,h),f=!0},this.itemEnd=function(x){d++,u.onProgress!==void 0&&u.onProgress(x,d,h),d===h&&(f=!1,u.onLoad!==void 0&&u.onLoad())},this.itemError=function(x){u.onError!==void 0&&u.onError(x)},this.resolveURL=function(x){return g?g(x):x},this.setURLModifier=function(x){return g=x,this},this.addHandler=function(x,p){return m.push(x,p),this},this.removeHandler=function(x){const p=m.indexOf(x);return p!==-1&&m.splice(p,2),this},this.getHandler=function(x){for(let p=0,y=m.length;p<y;p+=2){const M=m[p],b=m[p+1];if(M.global&&(M.lastIndex=0),M.test(x))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const kT=new VT;class Yp{constructor(n){this.manager=n!==void 0?n:kT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(n,a){const s=this;return new Promise(function(u,f){s.load(n,u,a,f)})}parse(){}setCrossOrigin(n){return this.crossOrigin=n,this}setWithCredentials(n){return this.withCredentials=n,this}setPath(n){return this.path=n,this}setResourcePath(n){return this.resourcePath=n,this}setRequestHeader(n){return this.requestHeader=n,this}abort(){return this}}Yp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qs=new WeakMap;class XT extends Yp{constructor(n){super(n)}load(n,a,s,u){this.path!==void 0&&(n=this.path+n),n=this.manager.resolveURL(n);const f=this,d=Ph.get(`image:${n}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(n),setTimeout(function(){a&&a(d),f.manager.itemEnd(n)},0);else{let p=Qs.get(d);p===void 0&&(p=[],Qs.set(d,p)),p.push({onLoad:a,onError:u})}return d}const h=gl("img");function g(){x(),a&&a(this);const p=Qs.get(this)||[];for(let y=0;y<p.length;y++){const M=p[y];M.onLoad&&M.onLoad(this)}Qs.delete(this),f.manager.itemEnd(n)}function m(p){x(),u&&u(p),Ph.remove(`image:${n}`);const y=Qs.get(this)||[];for(let M=0;M<y.length;M++){const b=y[M];b.onError&&b.onError(p)}Qs.delete(this),f.manager.itemError(n),f.manager.itemEnd(n)}function x(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),n.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Ph.add(`image:${n}`,h),f.manager.itemStart(n),h.src=n,h}}class qT extends Yp{constructor(n){super(n)}load(n,a,s,u){const f=new Gn,d=new XT(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(n,function(h){f.image=h,f.needsUpdate=!0,a!==void 0&&a(f)},s,u),f}}class jT extends jp{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=x*this.view.offsetY,g=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class YT extends Ci{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function Iv(o,n,a,s){const u=WT(s);switch(a){case Cx:return o*n;case Dx:return o*n/u.components*u.byteLength;case Gp:return o*n/u.components*u.byteLength;case Ux:return o*n*2/u.components*u.byteLength;case Vp:return o*n*2/u.components*u.byteLength;case wx:return o*n*3/u.components*u.byteLength;case Di:return o*n*4/u.components*u.byteLength;case kp:return o*n*4/u.components*u.byteLength;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case xc:case yc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case rp:case op:return Math.max(o,16)*Math.max(n,8)/4;case ap:case sp:return Math.max(o,8)*Math.max(n,8)/2;case lp:case up:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case cp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case fp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case dp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case hp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case pp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case mp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case gp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case vp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case xp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case yp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Ep:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Tp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case bp:case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Cp:case wp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function WT(o){switch(o){case ya:case Tx:return{byteLength:1,components:1};case dl:case bx:case xl:return{byteLength:2,components:1};case Fp:case Hp:return{byteLength:2,components:4};case Zr:case Bp:case va:return{byteLength:4,components:1};case Ax:case Rx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ip}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ip);function qx(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function ZT(o){const n=new WeakMap;function a(h,g){const m=h.array,x=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,x),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const x=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,x);else{p.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<p.length;M++){const b=p[y],R=p[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++y,p[y]=R)}p.length=y+1;for(let M=0,b=p.length;M<b;M++){const R=p[M];o.bufferSubData(m,R.start*x.BYTES_PER_ELEMENT,x,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=n.get(h);g&&(o.deleteBuffer(g.buffer),n.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=n.get(h);(!x||x.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,a(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:u,remove:f,update:d}}var KT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QT=`#ifdef USE_ALPHAHASH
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
#endif`,JT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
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
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ab=`#ifdef USE_BATCHING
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
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ub=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xb=`#define PI 3.141592653589793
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
} // validated`,yb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sb=`vec3 transformedNormal = objectNormal;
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
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ib=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gb=`uniform bool receiveShadow;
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
#endif`,Vb=`#ifdef USE_ENVMAP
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
#endif`,kb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yb=`PhysicalMaterial material;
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
#endif`,Wb=`struct PhysicalMaterial {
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
}`,Zb=`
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rA=`#if defined( USE_POINTS_UV )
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
#endif`,sA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fA=`#ifdef USE_MORPHTARGETS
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
#endif`,dA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_A=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vA=`#ifdef USE_NORMALMAP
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
#endif`,xA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OA=`float getShadowMask() {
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
}`,zA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,IA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BA=`#ifdef USE_SKINNING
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
#endif`,FA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kA=`#ifdef USE_TRANSMISSION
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
#endif`,XA=`#ifdef USE_TRANSMISSION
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
#endif`,qA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KA=`uniform sampler2D t2D;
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
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,h2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,y2=`#define STANDARD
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
}`,S2=`#define TOON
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
}`,M2=`#define TOON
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
}`,E2=`uniform float size;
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
}`,T2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,A2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:KT,alphahash_pars_fragment:QT,alphamap_fragment:JT,alphamap_pars_fragment:$T,alphatest_fragment:tb,alphatest_pars_fragment:eb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:ab,batching_vertex:rb,begin_vertex:sb,beginnormal_vertex:ob,bsdfs:lb,iridescence_fragment:ub,bumpmap_pars_fragment:cb,clipping_planes_fragment:fb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:hb,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:gb,color_pars_vertex:_b,color_vertex:vb,common:xb,cube_uv_reflection_fragment:yb,defaultnormal_vertex:Sb,displacementmap_pars_vertex:Mb,displacementmap_vertex:Eb,emissivemap_fragment:Tb,emissivemap_pars_fragment:bb,colorspace_fragment:Ab,colorspace_pars_fragment:Rb,envmap_fragment:Cb,envmap_common_pars_fragment:wb,envmap_pars_fragment:Db,envmap_pars_vertex:Ub,envmap_physical_pars_fragment:Vb,envmap_vertex:Nb,fog_vertex:Lb,fog_pars_vertex:Ob,fog_fragment:zb,fog_pars_fragment:Pb,gradientmap_pars_fragment:Ib,lightmap_pars_fragment:Bb,lights_lambert_fragment:Fb,lights_lambert_pars_fragment:Hb,lights_pars_begin:Gb,lights_toon_fragment:kb,lights_toon_pars_fragment:Xb,lights_phong_fragment:qb,lights_phong_pars_fragment:jb,lights_physical_fragment:Yb,lights_physical_pars_fragment:Wb,lights_fragment_begin:Zb,lights_fragment_maps:Kb,lights_fragment_end:Qb,logdepthbuf_fragment:Jb,logdepthbuf_pars_fragment:$b,logdepthbuf_pars_vertex:tA,logdepthbuf_vertex:eA,map_fragment:nA,map_pars_fragment:iA,map_particle_fragment:aA,map_particle_pars_fragment:rA,metalnessmap_fragment:sA,metalnessmap_pars_fragment:oA,morphinstance_vertex:lA,morphcolor_vertex:uA,morphnormal_vertex:cA,morphtarget_pars_vertex:fA,morphtarget_vertex:dA,normal_fragment_begin:hA,normal_fragment_maps:pA,normal_pars_fragment:mA,normal_pars_vertex:gA,normal_vertex:_A,normalmap_pars_fragment:vA,clearcoat_normal_fragment_begin:xA,clearcoat_normal_fragment_maps:yA,clearcoat_pars_fragment:SA,iridescence_pars_fragment:MA,opaque_fragment:EA,packing:TA,premultiplied_alpha_fragment:bA,project_vertex:AA,dithering_fragment:RA,dithering_pars_fragment:CA,roughnessmap_fragment:wA,roughnessmap_pars_fragment:DA,shadowmap_pars_fragment:UA,shadowmap_pars_vertex:NA,shadowmap_vertex:LA,shadowmask_pars_fragment:OA,skinbase_vertex:zA,skinning_pars_vertex:PA,skinning_vertex:IA,skinnormal_vertex:BA,specularmap_fragment:FA,specularmap_pars_fragment:HA,tonemapping_fragment:GA,tonemapping_pars_fragment:VA,transmission_fragment:kA,transmission_pars_fragment:XA,uv_pars_fragment:qA,uv_pars_vertex:jA,uv_vertex:YA,worldpos_vertex:WA,background_vert:ZA,background_frag:KA,backgroundCube_vert:QA,backgroundCube_frag:JA,cube_vert:$A,cube_frag:t2,depth_vert:e2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:a2,equirect_vert:r2,equirect_frag:s2,linedashed_vert:o2,linedashed_frag:l2,meshbasic_vert:u2,meshbasic_frag:c2,meshlambert_vert:f2,meshlambert_frag:d2,meshmatcap_vert:h2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:_2,meshphong_frag:v2,meshphysical_vert:x2,meshphysical_frag:y2,meshtoon_vert:S2,meshtoon_frag:M2,points_vert:E2,points_frag:T2,shadow_vert:b2,shadow_frag:A2,sprite_vert:R2,sprite_frag:C2},Ht={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Xi={basic:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Hn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Hn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Hn([Ht.points,Ht.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Hn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Hn([Ht.common,Ht.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Hn([Ht.sprite,Ht.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Hn([Ht.common,Ht.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Hn([Ht.lights,Ht.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Xi.physical={uniforms:Hn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const pc={r:0,b:0,g:0},Fr=new Sa,w2=new _n;function D2(o,n,a,s,u,f,d){const h=new Ye(0);let g=f===!0?0:1,m,x,p=null,y=0,M=null;function b(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?a:n).get(D)),D}function R(N){let D=!1;const V=b(N);V===null?v(h,g):V&&V.isColor&&(v(V,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(N,D){const V=b(D);V&&(V.isCubeTexture||V.mapping===Cc)?(x===void 0&&(x=new Yi(new El(1,1,1),new Ma({name:"BackgroundCubeMaterial",uniforms:so(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(F,P,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(x)),Fr.copy(D.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),x.material.uniforms.envMap.value=V,x.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(w2.makeRotationFromEuler(Fr)),x.material.toneMapped=Oe.getTransfer(V.colorSpace)!==je,(p!==V||y!==V.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,p=V,y=V.version,M=o.toneMapping),x.layers.enableAll(),N.unshift(x,x.geometry,x.material,0,0,null)):V&&V.isTexture&&(m===void 0&&(m=new Yi(new Tl(2,2),new Ma({name:"BackgroundMaterial",uniforms:so(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=V,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(V.colorSpace)!==je,V.matrixAutoUpdate===!0&&V.updateMatrix(),m.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||y!==V.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=V,y=V.version,M=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,D){N.getRGB(pc,Hx(o)),s.buffers.color.setClear(pc.r,pc.g,pc.b,D,d)}function O(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,D=1){h.set(N),g=D,v(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(N){g=N,v(h,g)},render:R,addToRenderList:S,dispose:O}}function U2(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=y(null);let f=u,d=!1;function h(C,k,nt,ct,pt){let ot=!1;const H=p(ct,nt,k);f!==H&&(f=H,m(f.object)),ot=M(C,ct,nt,pt),ot&&b(C,ct,nt,pt),pt!==null&&n.update(pt,o.ELEMENT_ARRAY_BUFFER),(ot||d)&&(d=!1,D(C,k,nt,ct),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(pt).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function x(C){return o.deleteVertexArray(C)}function p(C,k,nt){const ct=nt.wireframe===!0;let pt=s[C.id];pt===void 0&&(pt={},s[C.id]=pt);let ot=pt[k.id];ot===void 0&&(ot={},pt[k.id]=ot);let H=ot[ct];return H===void 0&&(H=y(g()),ot[ct]=H),H}function y(C){const k=[],nt=[],ct=[];for(let pt=0;pt<a;pt++)k[pt]=0,nt[pt]=0,ct[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:nt,attributeDivisors:ct,object:C,attributes:{},index:null}}function M(C,k,nt,ct){const pt=f.attributes,ot=k.attributes;let H=0;const ut=nt.getAttributes();for(const Y in ut)if(ut[Y].location>=0){const at=pt[Y];let yt=ot[Y];if(yt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;H++}return f.attributesNum!==H||f.index!==ct}function b(C,k,nt,ct){const pt={},ot=k.attributes;let H=0;const ut=nt.getAttributes();for(const Y in ut)if(ut[Y].location>=0){let at=ot[Y];at===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));const yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),pt[Y]=yt,H++}f.attributes=pt,f.attributesNum=H,f.index=ct}function R(){const C=f.newAttributes;for(let k=0,nt=C.length;k<nt;k++)C[k]=0}function S(C){v(C,0)}function v(C,k){const nt=f.newAttributes,ct=f.enabledAttributes,pt=f.attributeDivisors;nt[C]=1,ct[C]===0&&(o.enableVertexAttribArray(C),ct[C]=1),pt[C]!==k&&(o.vertexAttribDivisor(C,k),pt[C]=k)}function O(){const C=f.newAttributes,k=f.enabledAttributes;for(let nt=0,ct=k.length;nt<ct;nt++)k[nt]!==C[nt]&&(o.disableVertexAttribArray(nt),k[nt]=0)}function N(C,k,nt,ct,pt,ot,H){H===!0?o.vertexAttribIPointer(C,k,nt,pt,ot):o.vertexAttribPointer(C,k,nt,ct,pt,ot)}function D(C,k,nt,ct){R();const pt=ct.attributes,ot=nt.getAttributes(),H=k.defaultAttributeValues;for(const ut in ot){const Y=ot[ut];if(Y.location>=0){let q=pt[ut];if(q===void 0&&(ut==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),ut==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const at=q.normalized,yt=q.itemSize,Jt=n.get(q);if(Jt===void 0)continue;const Wt=Jt.buffer,I=Jt.type,ht=Jt.bytesPerElement,tt=I===o.INT||I===o.UNSIGNED_INT||q.gpuType===Bp;if(q.isInterleavedBufferAttribute){const rt=q.data,mt=rt.stride,Ut=q.offset;if(rt.isInstancedInterleavedBuffer){for(let At=0;At<Y.locationSize;At++)v(Y.location+At,rt.meshPerAttribute);C.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let At=0;At<Y.locationSize;At++)S(Y.location+At);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let At=0;At<Y.locationSize;At++)N(Y.location+At,yt/Y.locationSize,I,at,mt*ht,(Ut+yt/Y.locationSize*At)*ht,tt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<Y.locationSize;rt++)v(Y.location+rt,q.meshPerAttribute);C.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<Y.locationSize;rt++)S(Y.location+rt);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let rt=0;rt<Y.locationSize;rt++)N(Y.location+rt,yt/Y.locationSize,I,at,yt*ht,yt/Y.locationSize*rt*ht,tt)}}else if(H!==void 0){const at=H[ut];if(at!==void 0)switch(at.length){case 2:o.vertexAttrib2fv(Y.location,at);break;case 3:o.vertexAttrib3fv(Y.location,at);break;case 4:o.vertexAttrib4fv(Y.location,at);break;default:o.vertexAttrib1fv(Y.location,at)}}}}O()}function V(){j();for(const C in s){const k=s[C];for(const nt in k){const ct=k[nt];for(const pt in ct)x(ct[pt].object),delete ct[pt];delete k[nt]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const k=s[C.id];for(const nt in k){const ct=k[nt];for(const pt in ct)x(ct[pt].object),delete ct[pt];delete k[nt]}delete s[C.id]}function P(C){for(const k in s){const nt=s[k];if(nt[C.id]===void 0)continue;const ct=nt[C.id];for(const pt in ct)x(ct[pt].object),delete ct[pt];delete nt[C.id]}}function j(){w(),d=!0,f!==u&&(f=u,m(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:j,resetDefaultState:w,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:S,disableUnusedAttributes:O}}function N2(o,n,a){let s;function u(m){s=m}function f(m,x){o.drawArrays(s,m,x),a.update(x,s,1)}function d(m,x,p){p!==0&&(o.drawArraysInstanced(s,m,x,p),a.update(x,s,p))}function h(m,x,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,p);let M=0;for(let b=0;b<p;b++)M+=x[b];a.update(M,s,1)}function g(m,x,p,y){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)d(m[b],x[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,x,0,y,0,p);let b=0;for(let R=0;R<p;R++)b+=x[R]*y[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function L2(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(P){return!(P!==Di&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const j=P===xl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==ya&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==va&&!j)}function g(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const x=g(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const p=a.logarithmicDepthBuffer===!0,y=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:V,maxSamples:F}}function O2(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Gr,h=new me,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const M=p.length!==0||y||s!==0||u;return u=y,s=p.length,M},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){a=x(p,y,0)},this.setState=function(p,y,M){const b=p.clippingPlanes,R=p.clipIntersection,S=p.clipShadows,v=o.get(p);if(!u||b===null||b.length===0||f&&!S)f?x(null):m();else{const O=f?0:s,N=O*4;let D=v.clippingState||null;g.value=D,D=x(b,y,N,M);for(let V=0;V!==N;++V)D[V]=a[V];v.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function m(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function x(p,y,M,b){const R=p!==null?p.length:0;let S=null;if(R!==0){if(S=g.value,b!==!0||S===null){const v=M+R*4,O=y.matrixWorldInverse;h.getNormalMatrix(O),(S===null||S.length<v)&&(S=new Float32Array(v));for(let N=0,D=M;N!==R;++N,D+=4)d.copy(p[N]).applyMatrix4(O,h),d.normal.toArray(S,D),S[D+3]=d.constant}g.value=S,g.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,S}}function z2(o){let n=new WeakMap;function a(d,h){return h===ep?d.mapping=io:h===np&&(d.mapping=ao),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ep||h===np)if(n.has(d)){const g=n.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new OT(g.height);return m.fromEquirectangularTexture(o,d),n.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const $s=4,Bv=[.125,.215,.35,.446,.526,.582],qr=20,Ih=new jT,Fv=new Ye;let Bh=null,Fh=0,Hh=0,Gh=!1;const Vr=(1+Math.sqrt(5))/2,Js=1/Vr,Hv=[new lt(-Vr,Js,0),new lt(Vr,Js,0),new lt(-Js,0,Vr),new lt(Js,0,Vr),new lt(0,Vr,-Js),new lt(0,Vr,Js),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],P2=new lt;class Gv{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=P2}=f;Bh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,s,u,g,h),a>0&&this._blur(g,0,0,a),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Bh,Fh,Hh),this._renderer.xr.enabled=Gh,n.scissorTest=!1,mc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===io||n.mapping===ao?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Bh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:xl,format:Di,colorSpace:ro,depthBuffer:!1},u=Vv(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vv(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I2(f)),this._blurMaterial=B2(f,n,a)}return u}_compileMaterial(n){const a=new Yi(this._lodPlanes[0],n);this._renderer.compile(a,Ih)}_sceneToCubeUV(n,a,s,u,f){const g=new Ci(90,1,a,s),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,M=p.toneMapping;p.getClearColor(Fv),p.toneMapping=ur,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Ix({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),S=new Yi(new El,R);let v=!1;const O=n.background;O?O.isColor&&(R.color.copy(O),n.background=null,v=!0):(R.color.copy(Fv),v=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(g.up.set(0,m[N],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+x[N],f.y,f.z)):D===1?(g.up.set(0,0,m[N]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+x[N],f.z)):(g.up.set(0,m[N],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+x[N]));const V=this._cubeSize;mc(u,D*V,N>2?V:0,V,V),p.setRenderTarget(u),v&&p.render(S,g),p.render(n,g)}S.geometry.dispose(),S.material.dispose(),p.toneMapping=M,p.autoClear=y,n.background=O}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===io||n.mapping===ao;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kv());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Yi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const g=this._cubeSize;mc(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(d,Ih)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=Hv[(u-f-1)%Hv.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,p=new Yi(this._lodPlanes[u],m),y=m.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),R=f/b,S=isFinite(f)?1+Math.floor(x*R):qr;S>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qr}`);const v=[];let O=0;for(let P=0;P<qr;++P){const j=P/R,w=Math.exp(-j*j/2);v.push(w),P===0?O+=w:P<S&&(O+=2*w)}for(let P=0;P<v.length;P++)v[P]=v[P]/O;y.envMap.value=n.texture,y.samples.value=S,y.weights.value=v,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:N}=this;y.dTheta.value=b,y.mipInt.value=N-s;const D=this._sizeLods[u],V=3*D*(u>N-$s?u-N+$s:0),F=4*(this._cubeSize-D);mc(a,V,F,3*D,2*D),g.setRenderTarget(a),g.render(p,Ih)}}function I2(o){const n=[],a=[],s=[];let u=o;const f=o-$s+1+Bv.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let g=1/h;d>o-$s?g=Bv[d-o+$s-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),x=-m,p=1+m,y=[x,x,p,x,p,p,x,x,p,p,x,p],M=6,b=6,R=3,S=2,v=1,O=new Float32Array(R*b*M),N=new Float32Array(S*b*M),D=new Float32Array(v*b*M);for(let F=0;F<M;F++){const P=F%3*2/3-1,j=F>2?0:-1,w=[P,j,0,P+2/3,j,0,P+2/3,j+1,0,P,j,0,P+2/3,j+1,0,P,j+1,0];O.set(w,R*b*F),N.set(y,S*b*F);const C=[F,F,F,F,F,F];D.set(C,v*b*F)}const V=new Qr;V.setAttribute("position",new Wi(O,R)),V.setAttribute("uv",new Wi(N,S)),V.setAttribute("faceIndex",new Wi(D,v)),n.push(V),u>$s&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function Vv(o,n,a){const s=new Kr(o,n,a);return s.texture.mapping=Cc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function mc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function B2(o,n,a){const s=new Float32Array(qr),u=new lt(0,1,0);return new Ma({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Wp(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function kv(){return new Ma({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wp(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Xv(){return new Ma({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Wp(){return`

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
	`}function F2(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===ep||g===np,x=g===io||g===ao;if(m||x){let p=n.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return a===null&&(a=new Gv(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return m&&M&&M.height>0||x&&M&&u(M)?(a===null&&(a=new Gv(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let g=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=n.get(g);m!==void 0&&(n.delete(g),m.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function H2(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&_l("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function G2(o,n,a,s){const u={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&n.remove(y.index);for(const b in y.attributes)n.remove(y.attributes[b]);y.removeEventListener("dispose",d),delete u[y.id];const M=f.get(y);M&&(n.remove(M),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function h(p,y){return u[y.id]===!0||(y.addEventListener("dispose",d),u[y.id]=!0,a.memory.geometries++),y}function g(p){const y=p.attributes;for(const M in y)n.update(y[M],o.ARRAY_BUFFER)}function m(p){const y=[],M=p.index,b=p.attributes.position;let R=0;if(M!==null){const O=M.array;R=M.version;for(let N=0,D=O.length;N<D;N+=3){const V=O[N+0],F=O[N+1],P=O[N+2];y.push(V,F,F,P,P,V)}}else if(b!==void 0){const O=b.array;R=b.version;for(let N=0,D=O.length/3-1;N<D;N+=3){const V=N+0,F=N+1,P=N+2;y.push(V,F,F,P,P,V)}}else return;const S=new(Lx(y)?Fx:Bx)(y,1);S.version=R;const v=f.get(p);v&&n.remove(v),f.set(p,S)}function x(p){const y=f.get(p);if(y){const M=p.index;M!==null&&y.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:x}}function V2(o,n,a){let s;function u(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,M){o.drawElements(s,M,f,y*d),a.update(M,s,1)}function m(y,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,y*d,b),a.update(M,s,b))}function x(y,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,y,0,b);let S=0;for(let v=0;v<b;v++)S+=M[v];a.update(S,s,1)}function p(y,M,b,R){if(b===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<y.length;v++)m(y[v]/d,M[v],R[v]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,y,0,R,0,b);let v=0;for(let O=0;O<b;O++)v+=M[O]*R[O];a.update(v,s,1)}}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=p}function k2(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function X2(o,n,a){const s=new WeakMap,u=new on;function f(d,h,g){const m=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=x!==void 0?x.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let w=function(){P.dispose(),s.delete(h),h.removeEventListener("dispose",w)};y!==void 0&&y.texture.dispose();const M=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let N=0;M===!0&&(N=1),b===!0&&(N=2),R===!0&&(N=3);let D=h.attributes.position.count*N,V=1;D>n.maxTextureSize&&(V=Math.ceil(D/n.maxTextureSize),D=n.maxTextureSize);const F=new Float32Array(D*V*4*p),P=new Ox(F,D,V,p);P.type=va,P.needsUpdate=!0;const j=N*4;for(let C=0;C<p;C++){const k=S[C],nt=v[C],ct=O[C],pt=D*V*4*C;for(let ot=0;ot<k.count;ot++){const H=ot*j;M===!0&&(u.fromBufferAttribute(k,ot),F[pt+H+0]=u.x,F[pt+H+1]=u.y,F[pt+H+2]=u.z,F[pt+H+3]=0),b===!0&&(u.fromBufferAttribute(nt,ot),F[pt+H+4]=u.x,F[pt+H+5]=u.y,F[pt+H+6]=u.z,F[pt+H+7]=0),R===!0&&(u.fromBufferAttribute(ct,ot),F[pt+H+8]=u.x,F[pt+H+9]=u.y,F[pt+H+10]=u.z,F[pt+H+11]=ct.itemSize===4?u.w:1)}}y={count:p,texture:P,size:new ke(D,V)},s.set(h,y),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let M=0;for(let R=0;R<m.length;R++)M+=m[R];const b=h.morphTargetsRelative?1:1-M;g.getUniforms().setValue(o,"morphTargetBaseInfluence",b),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function q2(o,n,a,s){let u=new WeakMap;function f(g){const m=s.render.frame,x=g.geometry,p=n.get(g,x);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),u.get(g)!==m&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;u.get(y)!==m&&(y.update(),u.set(y,m))}return p}function d(){u=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const jx=new Gn,qv=new kx(1,1),Yx=new Ox,Wx=new gT,Zx=new Gx,jv=[],Yv=[],Wv=new Float32Array(16),Zv=new Float32Array(9),Kv=new Float32Array(4);function lo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=jv[u];if(f===void 0&&(f=new Float32Array(u),jv[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function vn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function xn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Dc(o,n){let a=Yv[n];a===void 0&&(a=new Int32Array(n),Yv[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function j2(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function Y2(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2fv(this.addr,n),xn(a,n)}}function W2(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(vn(a,n))return;o.uniform3fv(this.addr,n),xn(a,n)}}function Z2(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4fv(this.addr,n),xn(a,n)}}function K2(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;Kv.set(s),o.uniformMatrix2fv(this.addr,!1,Kv),xn(a,s)}}function Q2(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;Zv.set(s),o.uniformMatrix3fv(this.addr,!1,Zv),xn(a,s)}}function J2(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),xn(a,n)}else{if(vn(a,s))return;Wv.set(s),o.uniformMatrix4fv(this.addr,!1,Wv),xn(a,s)}}function $2(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function tR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2iv(this.addr,n),xn(a,n)}}function eR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3iv(this.addr,n),xn(a,n)}}function nR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4iv(this.addr,n),xn(a,n)}}function iR(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function aR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2uiv(this.addr,n),xn(a,n)}}function rR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3uiv(this.addr,n),xn(a,n)}}function sR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4uiv(this.addr,n),xn(a,n)}}function oR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(qv.compareFunction=Nx,f=qv):f=jx,a.setTexture2D(n||f,u)}function lR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Wx,u)}function uR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Zx,u)}function cR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Yx,u)}function fR(o){switch(o){case 5126:return j2;case 35664:return Y2;case 35665:return W2;case 35666:return Z2;case 35674:return K2;case 35675:return Q2;case 35676:return J2;case 5124:case 35670:return $2;case 35667:case 35671:return tR;case 35668:case 35672:return eR;case 35669:case 35673:return nR;case 5125:return iR;case 36294:return aR;case 36295:return rR;case 36296:return sR;case 35678:case 36198:case 36298:case 36306:case 35682:return oR;case 35679:case 36299:case 36307:return lR;case 35680:case 36300:case 36308:case 36293:return uR;case 36289:case 36303:case 36311:case 36292:return cR}}function dR(o,n){o.uniform1fv(this.addr,n)}function hR(o,n){const a=lo(n,this.size,2);o.uniform2fv(this.addr,a)}function pR(o,n){const a=lo(n,this.size,3);o.uniform3fv(this.addr,a)}function mR(o,n){const a=lo(n,this.size,4);o.uniform4fv(this.addr,a)}function gR(o,n){const a=lo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function _R(o,n){const a=lo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function vR(o,n){const a=lo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function xR(o,n){o.uniform1iv(this.addr,n)}function yR(o,n){o.uniform2iv(this.addr,n)}function SR(o,n){o.uniform3iv(this.addr,n)}function MR(o,n){o.uniform4iv(this.addr,n)}function ER(o,n){o.uniform1uiv(this.addr,n)}function TR(o,n){o.uniform2uiv(this.addr,n)}function bR(o,n){o.uniform3uiv(this.addr,n)}function AR(o,n){o.uniform4uiv(this.addr,n)}function RR(o,n,a){const s=this.cache,u=n.length,f=Dc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||jx,f[d])}function CR(o,n,a){const s=this.cache,u=n.length,f=Dc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Wx,f[d])}function wR(o,n,a){const s=this.cache,u=n.length,f=Dc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||Zx,f[d])}function DR(o,n,a){const s=this.cache,u=n.length,f=Dc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Yx,f[d])}function UR(o){switch(o){case 5126:return dR;case 35664:return hR;case 35665:return pR;case 35666:return mR;case 35674:return gR;case 35675:return _R;case 35676:return vR;case 5124:case 35670:return xR;case 35667:case 35671:return yR;case 35668:case 35672:return SR;case 35669:case 35673:return MR;case 5125:return ER;case 36294:return TR;case 36295:return bR;case 36296:return AR;case 35678:case 36198:case 36298:case 36306:case 35682:return RR;case 35679:case 36299:case 36307:return CR;case 35680:case 36300:case 36308:case 36293:return wR;case 36289:case 36303:case 36311:case 36292:return DR}}class NR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=fR(a.type)}}class LR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=UR(a.type)}}class OR{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Vh=/(\w+)(\])?(\[|\.)?/g;function Qv(o,n){o.seq.push(n),o.map[n.id]=n}function zR(o,n,a){const s=o.name,u=s.length;for(Vh.lastIndex=0;;){const f=Vh.exec(s),d=Vh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===u){Qv(a,m===void 0?new NR(h,o,n):new LR(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new OR(h),Qv(a,p)),a=p}}}class Sc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);zR(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(n,g.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function Jv(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const PR=37297;let IR=0;function BR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const $v=new me;function FR(o){Oe._getMatrix($v,Oe.workingColorSpace,o);const n=`mat3( ${$v.elements.map(a=>a.toFixed(4))} )`;switch(Oe.getTransfer(o)){case bc:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function tx(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+BR(o.getShaderSource(n),h)}else return f}function HR(o,n){const a=FR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function GR(o,n){let a;switch(n){case k1:a="Linear";break;case X1:a="Reinhard";break;case q1:a="Cineon";break;case j1:a="ACESFilmic";break;case W1:a="AgX";break;case Z1:a="Neutral";break;case Y1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const gc=new lt;function VR(){Oe.getLuminanceCoefficients(gc);const o=gc.x.toFixed(4),n=gc.y.toFixed(4),a=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function XR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function qR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function ll(o){return o!==""}function ex(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function nx(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const jR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lp(o){return o.replace(jR,WR)}const YR=new Map;function WR(o,n){let a=_e[n];if(a===void 0){const s=YR.get(n);if(s!==void 0)a=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Lp(a)}const ZR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(o){return o.replace(ZR,KR)}function KR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function ax(o){let n=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function QR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Sx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===M1?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ga&&(n="SHADOWMAP_TYPE_VSM"),n}function JR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case io:case ao:n="ENVMAP_TYPE_CUBE";break;case Cc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function $R(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===ao&&(n="ENVMAP_MODE_REFRACTION"),n}function tC(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Mx:n="ENVMAP_BLENDING_MULTIPLY";break;case G1:n="ENVMAP_BLENDING_MIX";break;case V1:n="ENVMAP_BLENDING_ADD";break}return n}function eC(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function nC(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=QR(a),m=JR(a),x=$R(a),p=tC(a),y=eC(a),M=kR(a),b=XR(f),R=u.createProgram();let S,v,O=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ll).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ll).join(`
`),v.length>0&&(v+=`
`)):(S=[ax(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),v=[ax(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+x:"",a.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ur?"#define TONE_MAPPING":"",a.toneMapping!==ur?_e.tonemapping_pars_fragment:"",a.toneMapping!==ur?GR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,HR("linearToOutputTexel",a.outputColorSpace),VR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ll).join(`
`)),d=Lp(d),d=ex(d,a),d=nx(d,a),h=Lp(h),h=ex(h,a),h=nx(h,a),d=ix(d),h=ix(h),a.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",a.glslVersion===xv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===xv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=O+S+d,D=O+v+h,V=Jv(u,u.VERTEX_SHADER,N),F=Jv(u,u.FRAGMENT_SHADER,D);u.attachShader(R,V),u.attachShader(R,F),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function P(k){if(o.debug.checkShaderErrors){const nt=u.getProgramInfoLog(R)||"",ct=u.getShaderInfoLog(V)||"",pt=u.getShaderInfoLog(F)||"",ot=nt.trim(),H=ct.trim(),ut=pt.trim();let Y=!0,q=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,V,F);else{const at=tx(u,V,"vertex"),yt=tx(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ot+`
`+at+`
`+yt)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(H===""||ut==="")&&(q=!1);q&&(k.diagnostics={runnable:Y,programLog:ot,vertexShader:{log:H,prefix:S},fragmentShader:{log:ut,prefix:v}})}u.deleteShader(V),u.deleteShader(F),j=new Sc(u,R),w=qR(u,R)}let j;this.getUniforms=function(){return j===void 0&&P(this),j};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,PR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=IR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=F,this}let iC=0;class aC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new rC(n),a.set(n,s)),s}}class rC{constructor(n){this.id=iC++,this.code=n,this.usedTimes=0}}function sC(o,n,a,s,u,f,d){const h=new zx,g=new aC,m=new Set,x=[],p=u.logarithmicDepthBuffer,y=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function S(w,C,k,nt,ct){const pt=nt.fog,ot=ct.geometry,H=w.isMeshStandardMaterial?nt.environment:null,ut=(w.isMeshStandardMaterial?a:n).get(w.envMap||H),Y=ut&&ut.mapping===Cc?ut.image.height:null,q=b[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const at=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,yt=at!==void 0?at.length:0;let Jt=0;ot.morphAttributes.position!==void 0&&(Jt=1),ot.morphAttributes.normal!==void 0&&(Jt=2),ot.morphAttributes.color!==void 0&&(Jt=3);let Wt,I,ht,tt;if(q){const Ae=Xi[q];Wt=Ae.vertexShader,I=Ae.fragmentShader}else Wt=w.vertexShader,I=w.fragmentShader,g.update(w),ht=g.getVertexShaderID(w),tt=g.getFragmentShaderID(w);const rt=o.getRenderTarget(),mt=o.state.buffers.depth.getReversed(),Ut=ct.isInstancedMesh===!0,At=ct.isBatchedMesh===!0,Et=!!w.map,Gt=!!w.matcap,z=!!ut,xe=!!w.aoMap,oe=!!w.lightMap,$t=!!w.bumpMap,zt=!!w.normalMap,Lt=!!w.displacementMap,Ct=!!w.emissiveMap,te=!!w.metalnessMap,Me=!!w.roughnessMap,ge=w.anisotropy>0,U=w.clearcoat>0,E=w.dispersion>0,$=w.iridescence>0,_t=w.sheen>0,Mt=w.transmission>0,gt=ge&&!!w.anisotropyMap,jt=U&&!!w.clearcoatMap,bt=U&&!!w.clearcoatNormalMap,kt=U&&!!w.clearcoatRoughnessMap,Xt=$&&!!w.iridescenceMap,wt=$&&!!w.iridescenceThicknessMap,It=_t&&!!w.sheenColorMap,le=_t&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Bt=!!w.specularColorMap,de=!!w.specularIntensityMap,X=Mt&&!!w.transmissionMap,Dt=Mt&&!!w.thicknessMap,Ot=!!w.gradientMap,Yt=!!w.alphaMap,Tt=w.alphaTest>0,St=!!w.alphaHash,Qt=!!w.extensions;let fe=ur;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(fe=o.toneMapping);const Xe={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:Wt,fragmentShader:I,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:At,batchingColor:At&&ct._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&ct.instanceColor!==null,instancingMorph:Ut&&ct.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ro,alphaToCoverage:!!w.alphaToCoverage,map:Et,matcap:Gt,envMap:z,envMapMode:z&&ut.mapping,envMapCubeUVHeight:Y,aoMap:xe,lightMap:oe,bumpMap:$t,normalMap:zt,displacementMap:y&&Lt,emissiveMap:Ct,normalMapObjectSpace:zt&&w.normalMapType===tT,normalMapTangentSpace:zt&&w.normalMapType===$1,metalnessMap:te,roughnessMap:Me,anisotropy:ge,anisotropyMap:gt,clearcoat:U,clearcoatMap:jt,clearcoatNormalMap:bt,clearcoatRoughnessMap:kt,dispersion:E,iridescence:$,iridescenceMap:Xt,iridescenceThicknessMap:wt,sheen:_t,sheenColorMap:It,sheenRoughnessMap:le,specularMap:ee,specularColorMap:Bt,specularIntensityMap:de,transmission:Mt,transmissionMap:X,thicknessMap:Dt,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===to&&w.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Tt,alphaHash:St,combine:w.combine,mapUv:Et&&R(w.map.channel),aoMapUv:xe&&R(w.aoMap.channel),lightMapUv:oe&&R(w.lightMap.channel),bumpMapUv:$t&&R(w.bumpMap.channel),normalMapUv:zt&&R(w.normalMap.channel),displacementMapUv:Lt&&R(w.displacementMap.channel),emissiveMapUv:Ct&&R(w.emissiveMap.channel),metalnessMapUv:te&&R(w.metalnessMap.channel),roughnessMapUv:Me&&R(w.roughnessMap.channel),anisotropyMapUv:gt&&R(w.anisotropyMap.channel),clearcoatMapUv:jt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:bt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:le&&R(w.sheenRoughnessMap.channel),specularMapUv:ee&&R(w.specularMap.channel),specularColorMapUv:Bt&&R(w.specularColorMap.channel),specularIntensityMapUv:de&&R(w.specularIntensityMap.channel),transmissionMapUv:X&&R(w.transmissionMap.channel),thicknessMapUv:Dt&&R(w.thicknessMap.channel),alphaMapUv:Yt&&R(w.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(zt||ge),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!ot.attributes.uv&&(Et||Yt),fog:!!pt,useFog:w.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:ct.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Jt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Et&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===je,decodeVideoTextureEmissive:Ct&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_a,flipSided:w.side===Wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function v(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)C.push(k),C.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(O(C,w),N(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function O(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function N(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function D(w){const C=b[w.type];let k;if(C){const nt=Xi[C];k=DT.clone(nt.uniforms)}else k=w.uniforms;return k}function V(w,C){let k;for(let nt=0,ct=x.length;nt<ct;nt++){const pt=x[nt];if(pt.cacheKey===C){k=pt,++k.usedTimes;break}}return k===void 0&&(k=new nC(o,C,w,f),x.push(k)),k}function F(w){if(--w.usedTimes===0){const C=x.indexOf(w);x[C]=x[x.length-1],x.pop(),w.destroy()}}function P(w){g.remove(w)}function j(){g.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:D,acquireProgram:V,releaseProgram:F,releaseShaderCache:P,programs:x,dispose:j}}function oC(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function lC(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function rx(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function sx(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,y,M,b,R,S){let v=o[n];return v===void 0?(v={id:p.id,object:p,geometry:y,material:M,groupOrder:b,renderOrder:p.renderOrder,z:R,group:S},o[n]=v):(v.id=p.id,v.object=p,v.geometry=y,v.material=M,v.groupOrder=b,v.renderOrder=p.renderOrder,v.z=R,v.group=S),n++,v}function h(p,y,M,b,R,S){const v=d(p,y,M,b,R,S);M.transmission>0?s.push(v):M.transparent===!0?u.push(v):a.push(v)}function g(p,y,M,b,R,S){const v=d(p,y,M,b,R,S);M.transmission>0?s.unshift(v):M.transparent===!0?u.unshift(v):a.unshift(v)}function m(p,y){a.length>1&&a.sort(p||lC),s.length>1&&s.sort(y||rx),u.length>1&&u.sort(y||rx)}function x(){for(let p=n,y=o.length;p<y;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:g,finish:x,sort:m}}function uC(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new sx,o.set(s,[d])):u>=f.length?(d=new sx,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function cC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new lt,color:new Ye};break;case"SpotLight":a={position:new lt,direction:new lt,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new lt,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":a={direction:new lt,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":a={color:new Ye,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[n.id]=a,a}}}function fC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let dC=0;function hC(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function pC(o){const n=new cC,a=fC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new lt);const u=new lt,f=new _n,d=new _n;function h(m){let x=0,p=0,y=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,b=0,R=0,S=0,v=0,O=0,N=0,D=0,V=0,F=0,P=0;m.sort(hC);for(let w=0,C=m.length;w<C;w++){const k=m[w],nt=k.color,ct=k.intensity,pt=k.distance,ot=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)x+=nt.r*ct,p+=nt.g*ct,y+=nt.b*ct;else if(k.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(k.sh.coefficients[H],ct);P++}else if(k.isDirectionalLight){const H=n.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ut=k.shadow,Y=a.get(k);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=ot,s.directionalShadowMatrix[M]=k.shadow.matrix,O++}s.directional[M]=H,M++}else if(k.isSpotLight){const H=n.get(k);H.position.setFromMatrixPosition(k.matrixWorld),H.color.copy(nt).multiplyScalar(ct),H.distance=pt,H.coneCos=Math.cos(k.angle),H.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),H.decay=k.decay,s.spot[R]=H;const ut=k.shadow;if(k.map&&(s.spotLightMap[V]=k.map,V++,ut.updateMatrices(k),k.castShadow&&F++),s.spotLightMatrix[R]=ut.matrix,k.castShadow){const Y=a.get(k);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=ot,D++}R++}else if(k.isRectAreaLight){const H=n.get(k);H.color.copy(nt).multiplyScalar(ct),H.halfWidth.set(k.width*.5,0,0),H.halfHeight.set(0,k.height*.5,0),s.rectArea[S]=H,S++}else if(k.isPointLight){const H=n.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),H.distance=k.distance,H.decay=k.decay,k.castShadow){const ut=k.shadow,Y=a.get(k);Y.shadowIntensity=ut.intensity,Y.shadowBias=ut.bias,Y.shadowNormalBias=ut.normalBias,Y.shadowRadius=ut.radius,Y.shadowMapSize=ut.mapSize,Y.shadowCameraNear=ut.camera.near,Y.shadowCameraFar=ut.camera.far,s.pointShadow[b]=Y,s.pointShadowMap[b]=ot,s.pointShadowMatrix[b]=k.shadow.matrix,N++}s.point[b]=H,b++}else if(k.isHemisphereLight){const H=n.get(k);H.skyColor.copy(k.color).multiplyScalar(ct),H.groundColor.copy(k.groundColor).multiplyScalar(ct),s.hemi[v]=H,v++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=p,s.ambient[2]=y;const j=s.hash;(j.directionalLength!==M||j.pointLength!==b||j.spotLength!==R||j.rectAreaLength!==S||j.hemiLength!==v||j.numDirectionalShadows!==O||j.numPointShadows!==N||j.numSpotShadows!==D||j.numSpotMaps!==V||j.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=b,s.hemi.length=v,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+V-F,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=P,j.directionalLength=M,j.pointLength=b,j.spotLength=R,j.rectAreaLength=S,j.hemiLength=v,j.numDirectionalShadows=O,j.numPointShadows=N,j.numSpotShadows=D,j.numSpotMaps=V,j.numLightProbes=P,s.version=dC++)}function g(m,x){let p=0,y=0,M=0,b=0,R=0;const S=x.matrixWorldInverse;for(let v=0,O=m.length;v<O;v++){const N=m[v];if(N.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(S),p++}else if(N.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),d.identity(),f.copy(N.matrixWorld),f.premultiply(S),d.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(N.isPointLight){const D=s.point[y];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),y++}else if(N.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(S),R++}}}return{setup:h,setupView:g,state:s}}function ox(o){const n=new pC(o),a=[],s=[];function u(x){m.camera=x,a.length=0,s.length=0}function f(x){a.push(x)}function d(x){s.push(x)}function h(){n.setup(a)}function g(x){n.setupView(a,x)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function mC(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new ox(o),n.set(u,[h])):f>=d.length?(h=new ox(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const gC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_C=`uniform sampler2D shadow_pass;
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
}`;function vC(o,n,a){let s=new Vx;const u=new ke,f=new ke,d=new on,h=new HT({depthPacking:J1}),g=new GT,m={},x=a.maxTextureSize,p={[cr]:Wn,[Wn]:cr,[_a]:_a},y=new Ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:gC,fragmentShader:_C}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new Qr;b.setAttribute("position",new Wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Yi(b,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sx;let v=this.type;this.render=function(F,P,j){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(lr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const ct=v!==ga&&this.type===ga,pt=v===ga&&this.type!==ga;for(let ot=0,H=F.length;ot<H;ot++){const ut=F[ot],Y=ut.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;u.copy(Y.mapSize);const q=Y.getFrameExtents();if(u.multiply(q),f.copy(Y.mapSize),(u.x>x||u.y>x)&&(u.x>x&&(f.x=Math.floor(x/q.x),u.x=f.x*q.x,Y.mapSize.x=f.x),u.y>x&&(f.y=Math.floor(x/q.y),u.y=f.y*q.y,Y.mapSize.y=f.y)),Y.map===null||ct===!0||pt===!0){const yt=this.type!==ga?{minFilter:Ui,magFilter:Ui}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Kr(u.x,u.y,yt),Y.map.texture.name=ut.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const at=Y.getViewportCount();for(let yt=0;yt<at;yt++){const Jt=Y.getViewport(yt);d.set(f.x*Jt.x,f.y*Jt.y,f.x*Jt.z,f.y*Jt.w),nt.viewport(d),Y.updateMatrices(ut,yt),s=Y.getFrustum(),D(P,j,Y.camera,ut,this.type)}Y.isPointLightShadow!==!0&&this.type===ga&&O(Y,j),Y.needsUpdate=!1}v=this.type,S.needsUpdate=!1,o.setRenderTarget(w,C,k)};function O(F,P){const j=n.update(R);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Kr(u.x,u.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,j,y,R,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,j,M,R,null)}function N(F,P,j,w){let C=null;const k=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(k!==void 0)C=k;else if(C=j.isPointLight===!0?g:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const nt=C.uuid,ct=P.uuid;let pt=m[nt];pt===void 0&&(pt={},m[nt]=pt);let ot=pt[ct];ot===void 0&&(ot=C.clone(),pt[ct]=ot,P.addEventListener("dispose",V)),C=ot}if(C.visible=P.visible,C.wireframe=P.wireframe,w===ga?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const nt=o.properties.get(C);nt.light=j}return C}function D(F,P,j,w,C){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===ga)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const ct=n.update(F),pt=F.material;if(Array.isArray(pt)){const ot=ct.groups;for(let H=0,ut=ot.length;H<ut;H++){const Y=ot[H],q=pt[Y.materialIndex];if(q&&q.visible){const at=N(F,q,w,C);F.onBeforeShadow(o,F,P,j,ct,at,Y),o.renderBufferDirect(j,null,ct,at,F,Y),F.onAfterShadow(o,F,P,j,ct,at,Y)}}}else if(pt.visible){const ot=N(F,pt,w,C);F.onBeforeShadow(o,F,P,j,ct,ot,null),o.renderBufferDirect(j,null,ct,ot,F,null),F.onAfterShadow(o,F,P,j,ct,ot,null)}}const nt=F.children;for(let ct=0,pt=nt.length;ct<pt;ct++)D(nt[ct],P,j,w,C)}function V(F){F.target.removeEventListener("dispose",V);for(const j in m){const w=m[j],C=F.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const xC={[Wh]:Zh,[Kh]:$h,[Qh]:tp,[no]:Jh,[Zh]:Wh,[$h]:Kh,[tp]:Qh,[Jh]:no};function yC(o,n){function a(){let X=!1;const Dt=new on;let Ot=null;const Yt=new on(0,0,0,0);return{setMask:function(Tt){Ot!==Tt&&!X&&(o.colorMask(Tt,Tt,Tt,Tt),Ot=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,St,Qt,fe,Xe){Xe===!0&&(Tt*=fe,St*=fe,Qt*=fe),Dt.set(Tt,St,Qt,fe),Yt.equals(Dt)===!1&&(o.clearColor(Tt,St,Qt,fe),Yt.copy(Dt))},reset:function(){X=!1,Ot=null,Yt.set(-1,0,0,0)}}}function s(){let X=!1,Dt=!1,Ot=null,Yt=null,Tt=null;return{setReversed:function(St){if(Dt!==St){const Qt=n.get("EXT_clip_control");St?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Dt=St;const fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Dt},setTest:function(St){St?rt(o.DEPTH_TEST):mt(o.DEPTH_TEST)},setMask:function(St){Ot!==St&&!X&&(o.depthMask(St),Ot=St)},setFunc:function(St){if(Dt&&(St=xC[St]),Yt!==St){switch(St){case Wh:o.depthFunc(o.NEVER);break;case Zh:o.depthFunc(o.ALWAYS);break;case Kh:o.depthFunc(o.LESS);break;case no:o.depthFunc(o.LEQUAL);break;case Qh:o.depthFunc(o.EQUAL);break;case Jh:o.depthFunc(o.GEQUAL);break;case $h:o.depthFunc(o.GREATER);break;case tp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=St}},setLocked:function(St){X=St},setClear:function(St){Tt!==St&&(Dt&&(St=1-St),o.clearDepth(St),Tt=St)},reset:function(){X=!1,Ot=null,Yt=null,Tt=null,Dt=!1}}}function u(){let X=!1,Dt=null,Ot=null,Yt=null,Tt=null,St=null,Qt=null,fe=null,Xe=null;return{setTest:function(Ae){X||(Ae?rt(o.STENCIL_TEST):mt(o.STENCIL_TEST))},setMask:function(Ae){Dt!==Ae&&!X&&(o.stencilMask(Ae),Dt=Ae)},setFunc:function(Ae,tn,pn){(Ot!==Ae||Yt!==tn||Tt!==pn)&&(o.stencilFunc(Ae,tn,pn),Ot=Ae,Yt=tn,Tt=pn)},setOp:function(Ae,tn,pn){(St!==Ae||Qt!==tn||fe!==pn)&&(o.stencilOp(Ae,tn,pn),St=Ae,Qt=tn,fe=pn)},setLocked:function(Ae){X=Ae},setClear:function(Ae){Xe!==Ae&&(o.clearStencil(Ae),Xe=Ae)},reset:function(){X=!1,Dt=null,Ot=null,Yt=null,Tt=null,St=null,Qt=null,fe=null,Xe=null}}}const f=new a,d=new s,h=new u,g=new WeakMap,m=new WeakMap;let x={},p={},y=new WeakMap,M=[],b=null,R=!1,S=null,v=null,O=null,N=null,D=null,V=null,F=null,P=new Ye(0,0,0),j=0,w=!1,C=null,k=null,nt=null,ct=null,pt=null;const ot=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ut=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ut>=1):Y.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ut>=2);let q=null,at={};const yt=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),Wt=new on().fromArray(yt),I=new on().fromArray(Jt);function ht(X,Dt,Ot,Yt){const Tt=new Uint8Array(4),St=o.createTexture();o.bindTexture(X,St),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<Ot;Qt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Dt,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(Dt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return St}const tt={};tt[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),rt(o.DEPTH_TEST),d.setFunc(no),$t(!1),zt(hv),rt(o.CULL_FACE),xe(lr);function rt(X){x[X]!==!0&&(o.enable(X),x[X]=!0)}function mt(X){x[X]!==!1&&(o.disable(X),x[X]=!1)}function Ut(X,Dt){return p[X]!==Dt?(o.bindFramebuffer(X,Dt),p[X]=Dt,X===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Dt),X===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Dt),!0):!1}function At(X,Dt){let Ot=M,Yt=!1;if(X){Ot=y.get(Dt),Ot===void 0&&(Ot=[],y.set(Dt,Ot));const Tt=X.textures;if(Ot.length!==Tt.length||Ot[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Qt=Tt.length;St<Qt;St++)Ot[St]=o.COLOR_ATTACHMENT0+St;Ot.length=Tt.length,Yt=!0}}else Ot[0]!==o.BACK&&(Ot[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(Ot)}function Et(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const Gt={[Xr]:o.FUNC_ADD,[T1]:o.FUNC_SUBTRACT,[b1]:o.FUNC_REVERSE_SUBTRACT};Gt[A1]=o.MIN,Gt[R1]=o.MAX;const z={[C1]:o.ZERO,[w1]:o.ONE,[D1]:o.SRC_COLOR,[jh]:o.SRC_ALPHA,[P1]:o.SRC_ALPHA_SATURATE,[O1]:o.DST_COLOR,[N1]:o.DST_ALPHA,[U1]:o.ONE_MINUS_SRC_COLOR,[Yh]:o.ONE_MINUS_SRC_ALPHA,[z1]:o.ONE_MINUS_DST_COLOR,[L1]:o.ONE_MINUS_DST_ALPHA,[I1]:o.CONSTANT_COLOR,[B1]:o.ONE_MINUS_CONSTANT_COLOR,[F1]:o.CONSTANT_ALPHA,[H1]:o.ONE_MINUS_CONSTANT_ALPHA};function xe(X,Dt,Ot,Yt,Tt,St,Qt,fe,Xe,Ae){if(X===lr){R===!0&&(mt(o.BLEND),R=!1);return}if(R===!1&&(rt(o.BLEND),R=!0),X!==E1){if(X!==S||Ae!==w){if((v!==Xr||D!==Xr)&&(o.blendEquation(o.FUNC_ADD),v=Xr,D=Xr),Ae)switch(X){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case pv:o.blendFunc(o.ONE,o.ONE);break;case mv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case gv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case pv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case mv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}O=null,N=null,V=null,F=null,P.set(0,0,0),j=0,S=X,w=Ae}return}Tt=Tt||Dt,St=St||Ot,Qt=Qt||Yt,(Dt!==v||Tt!==D)&&(o.blendEquationSeparate(Gt[Dt],Gt[Tt]),v=Dt,D=Tt),(Ot!==O||Yt!==N||St!==V||Qt!==F)&&(o.blendFuncSeparate(z[Ot],z[Yt],z[St],z[Qt]),O=Ot,N=Yt,V=St,F=Qt),(fe.equals(P)===!1||Xe!==j)&&(o.blendColor(fe.r,fe.g,fe.b,Xe),P.copy(fe),j=Xe),S=X,w=!1}function oe(X,Dt){X.side===_a?mt(o.CULL_FACE):rt(o.CULL_FACE);let Ot=X.side===Wn;Dt&&(Ot=!Ot),$t(Ot),X.blending===to&&X.transparent===!1?xe(lr):xe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),f.setMask(X.colorWrite);const Yt=X.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ct(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function zt(X){X!==y1?(rt(o.CULL_FACE),X!==k&&(X===hv?o.cullFace(o.BACK):X===S1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):mt(o.CULL_FACE),k=X}function Lt(X){X!==nt&&(H&&o.lineWidth(X),nt=X)}function Ct(X,Dt,Ot){X?(rt(o.POLYGON_OFFSET_FILL),(ct!==Dt||pt!==Ot)&&(o.polygonOffset(Dt,Ot),ct=Dt,pt=Ot)):mt(o.POLYGON_OFFSET_FILL)}function te(X){X?rt(o.SCISSOR_TEST):mt(o.SCISSOR_TEST)}function Me(X){X===void 0&&(X=o.TEXTURE0+ot-1),q!==X&&(o.activeTexture(X),q=X)}function ge(X,Dt,Ot){Ot===void 0&&(q===null?Ot=o.TEXTURE0+ot-1:Ot=q);let Yt=at[Ot];Yt===void 0&&(Yt={type:void 0,texture:void 0},at[Ot]=Yt),(Yt.type!==X||Yt.texture!==Dt)&&(q!==Ot&&(o.activeTexture(Ot),q=Ot),o.bindTexture(X,Dt||tt[X]),Yt.type=X,Yt.texture=Dt)}function U(){const X=at[q];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(X){Wt.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Wt.copy(X))}function le(X){I.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),I.copy(X))}function ee(X,Dt){let Ot=m.get(Dt);Ot===void 0&&(Ot=new WeakMap,m.set(Dt,Ot));let Yt=Ot.get(X);Yt===void 0&&(Yt=o.getUniformBlockIndex(Dt,X.name),Ot.set(X,Yt))}function Bt(X,Dt){const Yt=m.get(Dt).get(X);g.get(Dt)!==Yt&&(o.uniformBlockBinding(Dt,Yt,X.__bindingPointIndex),g.set(Dt,Yt))}function de(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),x={},q=null,at={},p={},y=new WeakMap,M=[],b=null,R=!1,S=null,v=null,O=null,N=null,D=null,V=null,F=null,P=new Ye(0,0,0),j=0,w=!1,C=null,k=null,nt=null,ct=null,pt=null,Wt.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:rt,disable:mt,bindFramebuffer:Ut,drawBuffers:At,useProgram:Et,setBlending:xe,setMaterial:oe,setFlipSided:$t,setCullFace:zt,setLineWidth:Lt,setPolygonOffset:Ct,setScissorTest:te,activeTexture:Me,bindTexture:ge,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Xt,texImage3D:wt,updateUBOMapping:ee,uniformBlockBinding:Bt,texStorage2D:bt,texStorage3D:kt,texSubImage2D:_t,texSubImage3D:Mt,compressedTexSubImage2D:gt,compressedTexSubImage3D:jt,scissor:It,viewport:le,reset:de}}function SC(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ke,x=new WeakMap;let p;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,E){return M?new OffscreenCanvas(U,E):gl("canvas")}function R(U,E,$){let _t=1;const Mt=ge(U);if((Mt.width>$||Mt.height>$)&&(_t=$/Math.max(Mt.width,Mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const gt=Math.floor(_t*Mt.width),jt=Math.floor(_t*Mt.height);p===void 0&&(p=b(gt,jt));const bt=E?b(gt,jt):p;return bt.width=gt,bt.height=jt,bt.getContext("2d").drawImage(U,0,0,gt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+jt+")."),bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function S(U){return U.generateMipmaps}function v(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,E,$,_t,Mt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let gt=E;if(E===o.RED&&($===o.FLOAT&&(gt=o.R32F),$===o.HALF_FLOAT&&(gt=o.R16F),$===o.UNSIGNED_BYTE&&(gt=o.R8)),E===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(gt=o.R8UI),$===o.UNSIGNED_SHORT&&(gt=o.R16UI),$===o.UNSIGNED_INT&&(gt=o.R32UI),$===o.BYTE&&(gt=o.R8I),$===o.SHORT&&(gt=o.R16I),$===o.INT&&(gt=o.R32I)),E===o.RG&&($===o.FLOAT&&(gt=o.RG32F),$===o.HALF_FLOAT&&(gt=o.RG16F),$===o.UNSIGNED_BYTE&&(gt=o.RG8)),E===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(gt=o.RG8UI),$===o.UNSIGNED_SHORT&&(gt=o.RG16UI),$===o.UNSIGNED_INT&&(gt=o.RG32UI),$===o.BYTE&&(gt=o.RG8I),$===o.SHORT&&(gt=o.RG16I),$===o.INT&&(gt=o.RG32I)),E===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),$===o.UNSIGNED_INT&&(gt=o.RGB32UI),$===o.BYTE&&(gt=o.RGB8I),$===o.SHORT&&(gt=o.RGB16I),$===o.INT&&(gt=o.RGB32I)),E===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),$===o.UNSIGNED_INT&&(gt=o.RGBA32UI),$===o.BYTE&&(gt=o.RGBA8I),$===o.SHORT&&(gt=o.RGBA16I),$===o.INT&&(gt=o.RGBA32I)),E===o.RGB&&($===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),E===o.RGBA){const jt=Mt?bc:Oe.getTransfer(_t);$===o.FLOAT&&(gt=o.RGBA32F),$===o.HALF_FLOAT&&(gt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(gt=jt===je?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),gt}function D(U,E){let $;return U?E===null||E===Zr||E===hl?$=o.DEPTH24_STENCIL8:E===va?$=o.DEPTH32F_STENCIL8:E===dl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zr||E===hl?$=o.DEPTH_COMPONENT24:E===va?$=o.DEPTH_COMPONENT32F:E===dl&&($=o.DEPTH_COMPONENT16),$}function V(U,E){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ui&&U.minFilter!==qi?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function F(U){const E=U.target;E.removeEventListener("dispose",F),j(E),E.isVideoTexture&&x.delete(E)}function P(U){const E=U.target;E.removeEventListener("dispose",P),C(E)}function j(U){const E=s.get(U);if(E.__webglInit===void 0)return;const $=U.source,_t=y.get($);if(_t){const Mt=_t[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(U),Object.keys(_t).length===0&&y.delete($)}s.remove(U)}function w(U){const E=s.get(U);o.deleteTexture(E.__webglTexture);const $=U.source,_t=y.get($);delete _t[E.__cacheKey],d.memory.textures--}function C(U){const E=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let Mt=0;Mt<E.__webglFramebuffer[_t].length;Mt++)o.deleteFramebuffer(E.__webglFramebuffer[_t][Mt]);else o.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)o.deleteFramebuffer(E.__webglFramebuffer[_t]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=U.textures;for(let _t=0,Mt=$.length;_t<Mt;_t++){const gt=s.get($[_t]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove($[_t])}s.remove(U)}let k=0;function nt(){k=0}function ct(){const U=k;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),k+=1,U}function pt(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function ot(U,E){const $=s.get(U);if(U.isVideoTexture&&te(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){const _t=U.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt($,U,E);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+E)}function H(U,E){const $=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){tt($,U,E);return}a.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+E)}function ut(U,E){const $=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){tt($,U,E);return}a.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+E)}function Y(U,E){const $=s.get(U);if(U.version>0&&$.__version!==U.version){rt($,U,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+E)}const q={[Tc]:o.REPEAT,[jr]:o.CLAMP_TO_EDGE,[ip]:o.MIRRORED_REPEAT},at={[Ui]:o.NEAREST,[K1]:o.NEAREST_MIPMAP_NEAREST,[Zu]:o.NEAREST_MIPMAP_LINEAR,[qi]:o.LINEAR,[fh]:o.LINEAR_MIPMAP_NEAREST,[Yr]:o.LINEAR_MIPMAP_LINEAR},yt={[eT]:o.NEVER,[oT]:o.ALWAYS,[nT]:o.LESS,[Nx]:o.LEQUAL,[iT]:o.EQUAL,[sT]:o.GEQUAL,[aT]:o.GREATER,[rT]:o.NOTEQUAL};function Jt(U,E){if(E.type===va&&n.has("OES_texture_float_linear")===!1&&(E.magFilter===qi||E.magFilter===fh||E.magFilter===Zu||E.magFilter===Yr||E.minFilter===qi||E.minFilter===fh||E.minFilter===Zu||E.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,q[E.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,q[E.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,q[E.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,at[E.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,yt[E.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ui||E.minFilter!==Zu&&E.minFilter!==Yr||E.type===va&&n.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const $=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(U,E){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",F));const _t=E.source;let Mt=y.get(_t);Mt===void 0&&(Mt={},y.set(_t,Mt));const gt=pt(E);if(gt!==U.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Mt[gt].usedTimes++;const jt=Mt[U.__cacheKey];jt!==void 0&&(Mt[U.__cacheKey].usedTimes--,jt.usedTimes===0&&w(E)),U.__cacheKey=gt,U.__webglTexture=Mt[gt].texture}return $}function I(U,E,$){return Math.floor(Math.floor(U/$)/E)}function ht(U,E,$,_t){const gt=U.updateRanges;if(gt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,$,_t,E.data);else{gt.sort((wt,It)=>wt.start-It.start);let jt=0;for(let wt=1;wt<gt.length;wt++){const It=gt[jt],le=gt[wt],ee=It.start+It.count,Bt=I(le.start,E.width,4),de=I(It.start,E.width,4);le.start<=ee+1&&Bt===de&&I(le.start+le.count-1,E.width,4)===Bt?It.count=Math.max(It.count,le.start+le.count-It.start):(++jt,gt[jt]=le)}gt.length=jt+1;const bt=o.getParameter(o.UNPACK_ROW_LENGTH),kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Xt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let wt=0,It=gt.length;wt<It;wt++){const le=gt[wt],ee=Math.floor(le.start/4),Bt=Math.ceil(le.count/4),de=ee%E.width,X=Math.floor(ee/E.width),Dt=Bt,Ot=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,de),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),a.texSubImage2D(o.TEXTURE_2D,0,de,X,Dt,Ot,$,_t,E.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,bt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Xt)}}function tt(U,E,$){let _t=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=o.TEXTURE_3D);const Mt=Wt(U,E),gt=E.source;a.bindTexture(_t,U.__webglTexture,o.TEXTURE0+$);const jt=s.get(gt);if(gt.version!==jt.__version||Mt===!0){a.activeTexture(o.TEXTURE0+$);const bt=Oe.getPrimaries(Oe.workingColorSpace),kt=E.colorSpace===ar?null:Oe.getPrimaries(E.colorSpace),Xt=E.colorSpace===ar||bt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let wt=R(E.image,!1,u.maxTextureSize);wt=Me(E,wt);const It=f.convert(E.format,E.colorSpace),le=f.convert(E.type);let ee=N(E.internalFormat,It,le,E.colorSpace,E.isVideoTexture);Jt(_t,E);let Bt;const de=E.mipmaps,X=E.isVideoTexture!==!0,Dt=jt.__version===void 0||Mt===!0,Ot=gt.dataReady,Yt=V(E,wt);if(E.isDepthTexture)ee=D(E.format===ml,E.type),Dt&&(X?a.texStorage2D(o.TEXTURE_2D,1,ee,wt.width,wt.height):a.texImage2D(o.TEXTURE_2D,0,ee,wt.width,wt.height,0,It,le,null));else if(E.isDataTexture)if(de.length>0){X&&Dt&&a.texStorage2D(o.TEXTURE_2D,Yt,ee,de[0].width,de[0].height);for(let Tt=0,St=de.length;Tt<St;Tt++)Bt=de[Tt],X?Ot&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Bt.width,Bt.height,It,le,Bt.data):a.texImage2D(o.TEXTURE_2D,Tt,ee,Bt.width,Bt.height,0,It,le,Bt.data);E.generateMipmaps=!1}else X?(Dt&&a.texStorage2D(o.TEXTURE_2D,Yt,ee,wt.width,wt.height),Ot&&ht(E,wt,It,le)):a.texImage2D(o.TEXTURE_2D,0,ee,wt.width,wt.height,0,It,le,wt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&Dt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,ee,de[0].width,de[0].height,wt.depth);for(let Tt=0,St=de.length;Tt<St;Tt++)if(Bt=de[Tt],E.format!==Di)if(It!==null)if(X){if(Ot)if(E.layerUpdates.size>0){const Qt=Iv(Bt.width,Bt.height,E.format,E.type);for(const fe of E.layerUpdates){const Xe=Bt.data.subarray(fe*Qt/Bt.data.BYTES_PER_ELEMENT,(fe+1)*Qt/Bt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,fe,Bt.width,Bt.height,1,It,Xe)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Bt.width,Bt.height,wt.depth,It,Bt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,ee,Bt.width,Bt.height,wt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ot&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Bt.width,Bt.height,wt.depth,It,le,Bt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Tt,ee,Bt.width,Bt.height,wt.depth,0,It,le,Bt.data)}else{X&&Dt&&a.texStorage2D(o.TEXTURE_2D,Yt,ee,de[0].width,de[0].height);for(let Tt=0,St=de.length;Tt<St;Tt++)Bt=de[Tt],E.format!==Di?It!==null?X?Ot&&a.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Bt.width,Bt.height,It,Bt.data):a.compressedTexImage2D(o.TEXTURE_2D,Tt,ee,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ot&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Bt.width,Bt.height,It,le,Bt.data):a.texImage2D(o.TEXTURE_2D,Tt,ee,Bt.width,Bt.height,0,It,le,Bt.data)}else if(E.isDataArrayTexture)if(X){if(Dt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,ee,wt.width,wt.height,wt.depth),Ot)if(E.layerUpdates.size>0){const Tt=Iv(wt.width,wt.height,E.format,E.type);for(const St of E.layerUpdates){const Qt=wt.data.subarray(St*Tt/wt.data.BYTES_PER_ELEMENT,(St+1)*Tt/wt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,wt.width,wt.height,1,It,le,Qt)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,le,wt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,wt.width,wt.height,wt.depth,0,It,le,wt.data);else if(E.isData3DTexture)X?(Dt&&a.texStorage3D(o.TEXTURE_3D,Yt,ee,wt.width,wt.height,wt.depth),Ot&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,le,wt.data)):a.texImage3D(o.TEXTURE_3D,0,ee,wt.width,wt.height,wt.depth,0,It,le,wt.data);else if(E.isFramebufferTexture){if(Dt)if(X)a.texStorage2D(o.TEXTURE_2D,Yt,ee,wt.width,wt.height);else{let Tt=wt.width,St=wt.height;for(let Qt=0;Qt<Yt;Qt++)a.texImage2D(o.TEXTURE_2D,Qt,ee,Tt,St,0,It,le,null),Tt>>=1,St>>=1}}else if(de.length>0){if(X&&Dt){const Tt=ge(de[0]);a.texStorage2D(o.TEXTURE_2D,Yt,ee,Tt.width,Tt.height)}for(let Tt=0,St=de.length;Tt<St;Tt++)Bt=de[Tt],X?Ot&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,It,le,Bt):a.texImage2D(o.TEXTURE_2D,Tt,ee,It,le,Bt);E.generateMipmaps=!1}else if(X){if(Dt){const Tt=ge(wt);a.texStorage2D(o.TEXTURE_2D,Yt,ee,Tt.width,Tt.height)}Ot&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,It,le,wt)}else a.texImage2D(o.TEXTURE_2D,0,ee,It,le,wt);S(E)&&v(_t),jt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function rt(U,E,$){if(E.image.length!==6)return;const _t=Wt(U,E),Mt=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+$);const gt=s.get(Mt);if(Mt.version!==gt.__version||_t===!0){a.activeTexture(o.TEXTURE0+$);const jt=Oe.getPrimaries(Oe.workingColorSpace),bt=E.colorSpace===ar?null:Oe.getPrimaries(E.colorSpace),kt=E.colorSpace===ar||jt===bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Xt=E.isCompressedTexture||E.image[0].isCompressedTexture,wt=E.image[0]&&E.image[0].isDataTexture,It=[];for(let St=0;St<6;St++)!Xt&&!wt?It[St]=R(E.image[St],!0,u.maxCubemapSize):It[St]=wt?E.image[St].image:E.image[St],It[St]=Me(E,It[St]);const le=It[0],ee=f.convert(E.format,E.colorSpace),Bt=f.convert(E.type),de=N(E.internalFormat,ee,Bt,E.colorSpace),X=E.isVideoTexture!==!0,Dt=gt.__version===void 0||_t===!0,Ot=Mt.dataReady;let Yt=V(E,le);Jt(o.TEXTURE_CUBE_MAP,E);let Tt;if(Xt){X&&Dt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,de,le.width,le.height);for(let St=0;St<6;St++){Tt=It[St].mipmaps;for(let Qt=0;Qt<Tt.length;Qt++){const fe=Tt[Qt];E.format!==Di?ee!==null?X?Ot&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,fe.width,fe.height,ee,fe.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,fe.width,fe.height,ee,Bt,fe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,de,fe.width,fe.height,0,ee,Bt,fe.data)}}}else{if(Tt=E.mipmaps,X&&Dt){Tt.length>0&&Yt++;const St=ge(It[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,de,St.width,St.height)}for(let St=0;St<6;St++)if(wt){X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,It[St].width,It[St].height,ee,Bt,It[St].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,de,It[St].width,It[St].height,0,ee,Bt,It[St].data);for(let Qt=0;Qt<Tt.length;Qt++){const Xe=Tt[Qt].image[St].image;X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,Xe.width,Xe.height,ee,Bt,Xe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,de,Xe.width,Xe.height,0,ee,Bt,Xe.data)}}else{X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ee,Bt,It[St]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,de,ee,Bt,It[St]);for(let Qt=0;Qt<Tt.length;Qt++){const fe=Tt[Qt];X?Ot&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,ee,Bt,fe.image[St]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,de,ee,Bt,fe.image[St])}}}S(E)&&v(o.TEXTURE_CUBE_MAP),gt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function mt(U,E,$,_t,Mt,gt){const jt=f.convert($.format,$.colorSpace),bt=f.convert($.type),kt=N($.internalFormat,jt,bt,$.colorSpace),Xt=s.get(E),wt=s.get($);if(wt.__renderTarget=E,!Xt.__hasExternalTextures){const It=Math.max(1,E.width>>gt),le=Math.max(1,E.height>>gt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?a.texImage3D(Mt,gt,kt,It,le,E.depth,0,jt,bt,null):a.texImage2D(Mt,gt,kt,It,le,0,jt,bt,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Ct(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,Mt,wt.__webglTexture,0,Lt(E)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,Mt,wt.__webglTexture,gt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,E,$){if(o.bindRenderbuffer(o.RENDERBUFFER,U),E.depthBuffer){const _t=E.depthTexture,Mt=_t&&_t.isDepthTexture?_t.type:null,gt=D(E.stencilBuffer,Mt),jt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,bt=Lt(E);Ct(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt,gt,E.width,E.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt,gt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,gt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,U)}else{const _t=E.textures;for(let Mt=0;Mt<_t.length;Mt++){const gt=_t[Mt],jt=f.convert(gt.format,gt.colorSpace),bt=f.convert(gt.type),kt=N(gt.internalFormat,jt,bt,gt.colorSpace),Xt=Lt(E);$&&Ct(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt,kt,E.width,E.height):Ct(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xt,kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ot(E.depthTexture,0);const Mt=_t.__webglTexture,gt=Lt(E);if(E.depthTexture.format===pl)Ct(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(E.depthTexture.format===ml)Ct(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Et(U){const E=s.get(U),$=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const _t=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){const Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",Mt)};_t.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=_t}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const _t=U.texture.mipmaps;_t&&_t.length>0?At(E.__webglFramebuffer[0],U):At(E.__webglFramebuffer,U)}else if($){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=o.createRenderbuffer(),Ut(E.__webglDepthbuffer[_t],U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}else{const _t=U.texture.mipmaps;if(_t&&_t.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Ut(E.__webglDepthbuffer,U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(U,E,$){const _t=s.get(U);E!==void 0&&mt(_t.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&Et(U)}function z(U){const E=U.texture,$=s.get(U),_t=s.get(E);U.addEventListener("dispose",P);const Mt=U.textures,gt=U.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=E.version,d.memory.textures++),gt){$.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[bt]=[];for(let kt=0;kt<E.mipmaps.length;kt++)$.__webglFramebuffer[bt][kt]=o.createFramebuffer()}else $.__webglFramebuffer[bt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)$.__webglFramebuffer[bt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(jt)for(let bt=0,kt=Mt.length;bt<kt;bt++){const Xt=s.get(Mt[bt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Ct(U)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let bt=0;bt<Mt.length;bt++){const kt=Mt[bt];$.__webglColorRenderbuffer[bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[bt]);const Xt=f.convert(kt.format,kt.colorSpace),wt=f.convert(kt.type),It=N(kt.internalFormat,Xt,wt,kt.colorSpace,U.isXRRenderTarget===!0),le=Lt(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,le,It,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,$.__webglColorRenderbuffer[bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut($.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){a.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Jt(o.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let kt=0;kt<E.mipmaps.length;kt++)mt($.__webglFramebuffer[bt][kt],U,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt);else mt($.__webglFramebuffer[bt],U,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);S(E)&&v(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(jt){for(let bt=0,kt=Mt.length;bt<kt;bt++){const Xt=Mt[bt],wt=s.get(Xt);let It=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(It=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(It,wt.__webglTexture),Jt(It,Xt),mt($.__webglFramebuffer,U,Xt,o.COLOR_ATTACHMENT0+bt,It,0),S(Xt)&&v(It)}a.unbindTexture()}else{let bt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(bt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(bt,_t.__webglTexture),Jt(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let kt=0;kt<E.mipmaps.length;kt++)mt($.__webglFramebuffer[kt],U,E,o.COLOR_ATTACHMENT0,bt,kt);else mt($.__webglFramebuffer,U,E,o.COLOR_ATTACHMENT0,bt,0);S(E)&&v(bt),a.unbindTexture()}U.depthBuffer&&Et(U)}function xe(U){const E=U.textures;for(let $=0,_t=E.length;$<_t;$++){const Mt=E[$];if(S(Mt)){const gt=O(U),jt=s.get(Mt).__webglTexture;a.bindTexture(gt,jt),v(gt),a.unbindTexture()}}}const oe=[],$t=[];function zt(U){if(U.samples>0){if(Ct(U)===!1){const E=U.textures,$=U.width,_t=U.height;let Mt=o.COLOR_BUFFER_BIT;const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(U),bt=E.length>1;if(bt)for(let Xt=0;Xt<E.length;Xt++)a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Xt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Xt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const kt=U.texture.mipmaps;kt&&kt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Xt=0;Xt<E.length;Xt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Xt]);const wt=s.get(E[Xt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,$,_t,0,0,$,_t,Mt,o.NEAREST),g===!0&&(oe.length=0,$t.length=0,oe.push(o.COLOR_ATTACHMENT0+Xt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(gt),$t.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),bt)for(let Xt=0;Xt<E.length;Xt++){a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Xt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Xt]);const wt=s.get(E[Xt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Xt,o.TEXTURE_2D,wt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const E=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Lt(U){return Math.min(u.maxSamples,U.samples)}function Ct(U){const E=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(U){const E=d.render.frame;x.get(U)!==E&&(x.set(U,E),U.update())}function Me(U,E){const $=U.colorSpace,_t=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==ro&&$!==ar&&(Oe.getTransfer($)===je?(_t!==Di||Mt!==ya)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function ge(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=ct,this.resetTextureUnits=nt,this.setTexture2D=ot,this.setTexture2DArray=H,this.setTexture3D=ut,this.setTextureCube=Y,this.rebindTextures=Gt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ct}function MC(o,n){function a(s,u=ar){let f;const d=Oe.getTransfer(u);if(s===ya)return o.UNSIGNED_BYTE;if(s===Fp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Hp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Ax)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Rx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Tx)return o.BYTE;if(s===bx)return o.SHORT;if(s===dl)return o.UNSIGNED_SHORT;if(s===Bp)return o.INT;if(s===Zr)return o.UNSIGNED_INT;if(s===va)return o.FLOAT;if(s===xl)return o.HALF_FLOAT;if(s===Cx)return o.ALPHA;if(s===wx)return o.RGB;if(s===Di)return o.RGBA;if(s===pl)return o.DEPTH_COMPONENT;if(s===ml)return o.DEPTH_STENCIL;if(s===Dx)return o.RED;if(s===Gp)return o.RED_INTEGER;if(s===Ux)return o.RG;if(s===Vp)return o.RG_INTEGER;if(s===kp)return o.RGBA_INTEGER;if(s===_c||s===vc||s===xc||s===yc)if(d===je)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===_c)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===_c)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===vc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===yc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ap||s===rp||s===sp||s===op)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===ap)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===op)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lp||s===up||s===cp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===lp||s===up)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===_p||s===vp||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===Tp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===fp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_p)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bp||s===Ap||s===Rp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===bp)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ap)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Rp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Cp||s===wp||s===Dp||s===Up)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Cp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===wp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Dp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Up)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===hl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const EC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TC=`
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

}`;class bC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Xx(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Ma({vertexShader:EC,fragmentShader:TC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Yi(new Tl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AC extends oo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,m=null,x=null,p=null,y=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",S=new bC,v={},O=a.getContextAttributes();let N=null,D=null;const V=[],F=[],P=new ke;let j=null;const w=new Ci;w.viewport=new on;const C=new Ci;C.viewport=new on;const k=[w,C],nt=new YT;let ct=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=V[tt];return rt===void 0&&(rt=new Oh,V[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=V[tt];return rt===void 0&&(rt=new Oh,V[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=V[tt];return rt===void 0&&(rt=new Oh,V[tt]=rt),rt.getHandSpace()};function ot(tt){const rt=F.indexOf(tt.inputSource);if(rt===-1)return;const mt=V[rt];mt!==void 0&&(mt.update(tt.inputSource,tt.frame,m||d),mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){u.removeEventListener("select",ot),u.removeEventListener("selectstart",ot),u.removeEventListener("selectend",ot),u.removeEventListener("squeeze",ot),u.removeEventListener("squeezestart",ot),u.removeEventListener("squeezeend",ot),u.removeEventListener("end",H),u.removeEventListener("inputsourceschange",ut);for(let tt=0;tt<V.length;tt++){const rt=F[tt];rt!==null&&(F[tt]=null,V[tt].disconnect(rt))}ct=null,pt=null,S.reset();for(const tt in v)delete v[tt];n.setRenderTarget(N),M=null,y=null,p=null,u=null,D=null,ht.stop(),s.isPresenting=!1,n.setPixelRatio(j),n.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){f=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){h=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(tt){m=tt},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(tt){if(u=tt,u!==null){if(N=n.getRenderTarget(),u.addEventListener("select",ot),u.addEventListener("selectstart",ot),u.addEventListener("selectend",ot),u.addEventListener("squeeze",ot),u.addEventListener("squeezestart",ot),u.addEventListener("squeezeend",ot),u.addEventListener("end",H),u.addEventListener("inputsourceschange",ut),O.xrCompatible!==!0&&await a.makeXRCompatible(),j=n.getPixelRatio(),n.getSize(P),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ut=null,At=null;O.depth&&(At=O.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,mt=O.stencil?ml:pl,Ut=O.stencil?hl:Zr);const Et={colorFormat:a.RGBA8,depthFormat:At,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(Et),u.updateRenderState({layers:[y]}),n.setPixelRatio(1),n.setSize(y.textureWidth,y.textureHeight,!1),D=new Kr(y.textureWidth,y.textureHeight,{format:Di,type:ya,depthTexture:new kx(y.textureWidth,y.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:O.stencil,colorSpace:n.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const mt={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,mt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Kr(M.framebufferWidth,M.framebufferHeight,{format:Di,type:ya,colorSpace:n.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await u.requestReferenceSpace(h),ht.setContext(u),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ut(tt){for(let rt=0;rt<tt.removed.length;rt++){const mt=tt.removed[rt],Ut=F.indexOf(mt);Ut>=0&&(F[Ut]=null,V[Ut].disconnect(mt))}for(let rt=0;rt<tt.added.length;rt++){const mt=tt.added[rt];let Ut=F.indexOf(mt);if(Ut===-1){for(let Et=0;Et<V.length;Et++)if(Et>=F.length){F.push(mt),Ut=Et;break}else if(F[Et]===null){F[Et]=mt,Ut=Et;break}if(Ut===-1)break}const At=V[Ut];At&&At.connect(mt)}}const Y=new lt,q=new lt;function at(tt,rt,mt){Y.setFromMatrixPosition(rt.matrixWorld),q.setFromMatrixPosition(mt.matrixWorld);const Ut=Y.distanceTo(q),At=rt.projectionMatrix.elements,Et=mt.projectionMatrix.elements,Gt=At[14]/(At[10]-1),z=At[14]/(At[10]+1),xe=(At[9]+1)/At[5],oe=(At[9]-1)/At[5],$t=(At[8]-1)/At[0],zt=(Et[8]+1)/Et[0],Lt=Gt*$t,Ct=Gt*zt,te=Ut/(-$t+zt),Me=te*-$t;if(rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Me),tt.translateZ(te),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),At[10]===-1)tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const ge=Gt+te,U=z+te,E=Lt-Me,$=Ct+(Ut-Me),_t=xe*z/U*ge,Mt=oe*z/U*ge;tt.projectionMatrix.makePerspective(E,$,_t,Mt,ge,U),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function yt(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(u===null)return;let rt=tt.near,mt=tt.far;S.texture!==null&&(S.depthNear>0&&(rt=S.depthNear),S.depthFar>0&&(mt=S.depthFar)),nt.near=C.near=w.near=rt,nt.far=C.far=w.far=mt,(ct!==nt.near||pt!==nt.far)&&(u.updateRenderState({depthNear:nt.near,depthFar:nt.far}),ct=nt.near,pt=nt.far),nt.layers.mask=tt.layers.mask|6,w.layers.mask=nt.layers.mask&3,C.layers.mask=nt.layers.mask&5;const Ut=tt.parent,At=nt.cameras;yt(nt,Ut);for(let Et=0;Et<At.length;Et++)yt(At[Et],Ut);At.length===2?at(nt,w,C):nt.projectionMatrix.copy(w.projectionMatrix),Jt(tt,nt,Ut)};function Jt(tt,rt,mt){mt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Np*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(y===null&&M===null))return g},this.setFoveation=function(tt){g=tt,y!==null&&(y.fixedFoveation=tt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=tt)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(nt)},this.getCameraTexture=function(tt){return v[tt]};let Wt=null;function I(tt,rt){if(x=rt.getViewerPose(m||d),b=rt,x!==null){const mt=x.views;M!==null&&(n.setRenderTargetFramebuffer(D,M.framebuffer),n.setRenderTarget(D));let Ut=!1;mt.length!==nt.cameras.length&&(nt.cameras.length=0,Ut=!0);for(let z=0;z<mt.length;z++){const xe=mt[z];let oe=null;if(M!==null)oe=M.getViewport(xe);else{const zt=p.getViewSubImage(y,xe);oe=zt.viewport,z===0&&(n.setRenderTargetTextures(D,zt.colorTexture,zt.depthStencilTexture),n.setRenderTarget(D))}let $t=k[z];$t===void 0&&($t=new Ci,$t.layers.enable(z),$t.viewport=new on,k[z]=$t),$t.matrix.fromArray(xe.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(xe.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(oe.x,oe.y,oe.width,oe.height),z===0&&(nt.matrix.copy($t.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Ut===!0&&nt.cameras.push($t)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const z=p.getDepthInformation(mt[0]);z&&z.isValid&&z.texture&&S.init(z,u.renderState)}if(At&&At.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let z=0;z<mt.length;z++){const xe=mt[z].camera;if(xe){let oe=v[xe];oe||(oe=new Xx,v[xe]=oe);const $t=p.getCameraImage(xe);oe.sourceTexture=$t}}}}for(let mt=0;mt<V.length;mt++){const Ut=F[mt],At=V[mt];Ut!==null&&At!==void 0&&At.update(Ut,rt,m||d)}Wt&&Wt(tt,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),b=null}const ht=new qx;ht.setAnimationLoop(I),this.setAnimationLoop=function(tt){Wt=tt},this.dispose=function(){}}}const Hr=new Sa,RC=new _n;function CC(o,n){function a(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,Hx(o)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function u(S,v,O,N,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(S,v):v.isMeshToonMaterial?(f(S,v),p(S,v)):v.isMeshPhongMaterial?(f(S,v),x(S,v)):v.isMeshStandardMaterial?(f(S,v),y(S,v),v.isMeshPhysicalMaterial&&M(S,v,D)):v.isMeshMatcapMaterial?(f(S,v),b(S,v)):v.isMeshDepthMaterial?f(S,v):v.isMeshDistanceMaterial?(f(S,v),R(S,v)):v.isMeshNormalMaterial?f(S,v):v.isLineBasicMaterial?(d(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?g(S,v,O,N):v.isSpriteMaterial?m(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,a(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,a(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,a(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===Wn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,a(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===Wn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,a(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,a(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,a(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const O=n.get(v),N=O.envMap,D=O.envMapRotation;N&&(S.envMap.value=N,Hr.copy(D),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),S.envMapRotation.value.setFromMatrix4(RC.makeRotationFromEuler(Hr)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,a(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,a(v.aoMap,S.aoMapTransform))}function d(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,a(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function g(S,v,O,N){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*O,S.scale.value=N*.5,v.map&&(S.map.value=v.map,a(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,a(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,a(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,a(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function x(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function p(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function y(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,a(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,a(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,O){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,a(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,a(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,a(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,a(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,a(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Wn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,a(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,a(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,a(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,a(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,a(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,a(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,a(v.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,v){v.matcap&&(S.matcap.value=v.matcap)}function R(S,v){const O=n.get(v).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function wC(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(O,N){const D=N.program;s.uniformBlockBinding(O,D)}function m(O,N){let D=u[O.id];D===void 0&&(b(O),D=x(O),u[O.id]=D,O.addEventListener("dispose",S));const V=N.program;s.updateUBOMapping(O,V);const F=n.render.frame;f[O.id]!==F&&(y(O),f[O.id]=F)}function x(O){const N=p();O.__bindingPointIndex=N;const D=o.createBuffer(),V=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function p(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const N=u[O.id],D=O.uniforms,V=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,P=D.length;F<P;F++){const j=Array.isArray(D[F])?D[F]:[D[F]];for(let w=0,C=j.length;w<C;w++){const k=j[w];if(M(k,F,w,V)===!0){const nt=k.__offset,ct=Array.isArray(k.value)?k.value:[k.value];let pt=0;for(let ot=0;ot<ct.length;ot++){const H=ct[ot],ut=R(H);typeof H=="number"||typeof H=="boolean"?(k.__data[0]=H,o.bufferSubData(o.UNIFORM_BUFFER,nt+pt,k.__data)):H.isMatrix3?(k.__data[0]=H.elements[0],k.__data[1]=H.elements[1],k.__data[2]=H.elements[2],k.__data[3]=0,k.__data[4]=H.elements[3],k.__data[5]=H.elements[4],k.__data[6]=H.elements[5],k.__data[7]=0,k.__data[8]=H.elements[6],k.__data[9]=H.elements[7],k.__data[10]=H.elements[8],k.__data[11]=0):(H.toArray(k.__data,pt),pt+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,N,D,V){const F=O.value,P=N+"_"+D;if(V[P]===void 0)return typeof F=="number"||typeof F=="boolean"?V[P]=F:V[P]=F.clone(),!0;{const j=V[P];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return V[P]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function b(O){const N=O.uniforms;let D=0;const V=16;for(let P=0,j=N.length;P<j;P++){const w=Array.isArray(N[P])?N[P]:[N[P]];for(let C=0,k=w.length;C<k;C++){const nt=w[C],ct=Array.isArray(nt.value)?nt.value:[nt.value];for(let pt=0,ot=ct.length;pt<ot;pt++){const H=ct[pt],ut=R(H),Y=D%V,q=Y%ut.boundary,at=Y+q;D+=q,at!==0&&V-at<ut.storage&&(D+=V-at),nt.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=D,D+=ut.storage}}}const F=D%V;return F>0&&(D+=V-F),O.__size=D,O.__cache={},this}function R(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function S(O){const N=O.target;N.removeEventListener("dispose",S);const D=d.indexOf(N.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[N.id]),delete u[N.id],delete f[N.id]}function v(){for(const O in u)o.deleteBuffer(u[O]);d=[],u={},f={}}return{bind:g,update:m,dispose:v}}class DC{constructor(n={}){const{canvas:a=uT(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),R=new Int32Array(4);let S=null,v=null;const O=[],N=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let V=!1;this._outputColorSpace=vi;let F=0,P=0,j=null,w=-1,C=null;const k=new on,nt=new on;let ct=null;const pt=new Ye(0);let ot=0,H=a.width,ut=a.height,Y=1,q=null,at=null;const yt=new on(0,0,H,ut),Jt=new on(0,0,H,ut);let Wt=!1;const I=new Vx;let ht=!1,tt=!1;const rt=new _n,mt=new lt,Ut=new on,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Gt(){return j===null?Y:1}let z=s;function xe(A,Q){return a.getContext(A,Q)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Ip}`),a.addEventListener("webglcontextlost",Ot,!1),a.addEventListener("webglcontextrestored",Yt,!1),a.addEventListener("webglcontextcreationerror",Tt,!1),z===null){const Q="webgl2";if(z=xe(Q,A),z===null)throw xe(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let oe,$t,zt,Lt,Ct,te,Me,ge,U,E,$,_t,Mt,gt,jt,bt,kt,Xt,wt,It,le,ee,Bt,de;function X(){oe=new H2(z),oe.init(),ee=new MC(z,oe),$t=new L2(z,oe,n,ee),zt=new yC(z,oe),$t.reversedDepthBuffer&&y&&zt.buffers.depth.setReversed(!0),Lt=new k2(z),Ct=new oC,te=new SC(z,oe,zt,Ct,$t,ee,Lt),Me=new z2(D),ge=new F2(D),U=new ZT(z),Bt=new U2(z,U),E=new G2(z,U,Lt,Bt),$=new q2(z,E,U,Lt),wt=new X2(z,$t,te),bt=new O2(Ct),_t=new sC(D,Me,ge,oe,$t,Bt,bt),Mt=new CC(D,Ct),gt=new uC,jt=new mC(oe),Xt=new D2(D,Me,ge,zt,$,M,g),kt=new vC(D,$,$t),de=new wC(z,Lt,$t,zt),It=new N2(z,oe,Lt),le=new V2(z,oe,Lt),Lt.programs=_t.programs,D.capabilities=$t,D.extensions=oe,D.properties=Ct,D.renderLists=gt,D.shadowMap=kt,D.state=zt,D.info=Lt}X();const Dt=new AC(D,z);this.xr=Dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(H,ut,!1))},this.getSize=function(A){return A.set(H,ut)},this.setSize=function(A,Q,ft=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,ut=Q,a.width=Math.floor(A*Y),a.height=Math.floor(Q*Y),ft===!0&&(a.style.width=A+"px",a.style.height=Q+"px"),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(H*Y,ut*Y).floor()},this.setDrawingBufferSize=function(A,Q,ft){H=A,ut=Q,Y=ft,a.width=Math.floor(A*ft),a.height=Math.floor(Q*ft),this.setViewport(0,0,A,Q)},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,Q,ft,dt){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,Q,ft,dt),zt.viewport(k.copy(yt).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(Jt)},this.setScissor=function(A,Q,ft,dt){A.isVector4?Jt.set(A.x,A.y,A.z,A.w):Jt.set(A,Q,ft,dt),zt.scissor(nt.copy(Jt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(A){zt.setScissorTest(Wt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,ft=!0){let dt=0;if(A){let J=!1;if(j!==null){const Rt=j.texture.format;J=Rt===kp||Rt===Vp||Rt===Gp}if(J){const Rt=j.texture.type,Ft=Rt===ya||Rt===Zr||Rt===dl||Rt===hl||Rt===Fp||Rt===Hp,Vt=Xt.getClearColor(),Nt=Xt.getClearAlpha(),Zt=Vt.r,se=Vt.g,ie=Vt.b;Ft?(b[0]=Zt,b[1]=se,b[2]=ie,b[3]=Nt,z.clearBufferuiv(z.COLOR,0,b)):(R[0]=Zt,R[1]=se,R[2]=ie,R[3]=Nt,z.clearBufferiv(z.COLOR,0,R))}else dt|=z.COLOR_BUFFER_BIT}Q&&(dt|=z.DEPTH_BUFFER_BIT),ft&&(dt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Ot,!1),a.removeEventListener("webglcontextrestored",Yt,!1),a.removeEventListener("webglcontextcreationerror",Tt,!1),Xt.dispose(),gt.dispose(),jt.dispose(),Ct.dispose(),Me.dispose(),ge.dispose(),$.dispose(),Bt.dispose(),de.dispose(),_t.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",pn),Dt.removeEventListener("sessionend",Dn),Zi.stop()};function Ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const A=Lt.autoReset,Q=kt.enabled,ft=kt.autoUpdate,dt=kt.needsUpdate,J=kt.type;X(),Lt.autoReset=A,kt.enabled=Q,kt.autoUpdate=ft,kt.needsUpdate=dt,kt.type=J}function Tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function St(A){const Q=A.target;Q.removeEventListener("dispose",St),Qt(Q)}function Qt(A){fe(A),Ct.remove(A)}function fe(A){const Q=Ct.get(A).programs;Q!==void 0&&(Q.forEach(function(ft){_t.releaseProgram(ft)}),A.isShaderMaterial&&_t.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,ft,dt,J,Rt){Q===null&&(Q=At);const Ft=J.isMesh&&J.matrixWorld.determinant()<0,Vt=Al(A,Q,ft,dt,J);zt.setMaterial(dt,Ft);let Nt=ft.index,Zt=1;if(dt.wireframe===!0){if(Nt=E.getWireframeAttribute(ft),Nt===void 0)return;Zt=2}const se=ft.drawRange,ie=ft.attributes.position;let Ee=se.start*Zt,Be=(se.start+se.count)*Zt;Rt!==null&&(Ee=Math.max(Ee,Rt.start*Zt),Be=Math.min(Be,(Rt.start+Rt.count)*Zt)),Nt!==null?(Ee=Math.max(Ee,0),Be=Math.min(Be,Nt.count)):ie!=null&&(Ee=Math.max(Ee,0),Be=Math.min(Be,ie.count));const Je=Be-Ee;if(Je<0||Je===1/0)return;Bt.setup(J,dt,Vt,ft,Nt);let ze,Ue=It;if(Nt!==null&&(ze=U.get(Nt),Ue=le,Ue.setIndex(ze)),J.isMesh)dt.wireframe===!0?(zt.setLineWidth(dt.wireframeLinewidth*Gt()),Ue.setMode(z.LINES)):Ue.setMode(z.TRIANGLES);else if(J.isLine){let ae=dt.linewidth;ae===void 0&&(ae=1),zt.setLineWidth(ae*Gt()),J.isLineSegments?Ue.setMode(z.LINES):J.isLineLoop?Ue.setMode(z.LINE_LOOP):Ue.setMode(z.LINE_STRIP)}else J.isPoints?Ue.setMode(z.POINTS):J.isSprite&&Ue.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_l("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ae=J._multiDrawStarts,Pe=J._multiDrawCounts,ye=J._multiDrawCount,mn=Nt?U.get(Nt).bytesPerElement:1,Zn=Ct.get(dt).currentProgram.getUniforms();for(let Ne=0;Ne<ye;Ne++)Zn.setValue(z,"_gl_DrawID",Ne),Ue.render(ae[Ne]/mn,Pe[Ne])}else if(J.isInstancedMesh)Ue.renderInstances(Ee,Je,J.count);else if(ft.isInstancedBufferGeometry){const ae=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Pe=Math.min(ft.instanceCount,ae);Ue.renderInstances(Ee,Je,Pe)}else Ue.render(Ee,Je)};function Xe(A,Q,ft){A.transparent===!0&&A.side===_a&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,oi(A,Q,ft),A.side=cr,A.needsUpdate=!0,oi(A,Q,ft),A.side=_a):oi(A,Q,ft)}this.compile=function(A,Q,ft=null){ft===null&&(ft=A),v=jt.get(ft),v.init(Q),N.push(v),ft.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),A!==ft&&A.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights();const dt=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Rt=J.material;if(Rt)if(Array.isArray(Rt))for(let Ft=0;Ft<Rt.length;Ft++){const Vt=Rt[Ft];Xe(Vt,ft,J),dt.add(Vt)}else Xe(Rt,ft,J),dt.add(Rt)}),v=N.pop(),dt},this.compileAsync=function(A,Q,ft=null){const dt=this.compile(A,Q,ft);return new Promise(J=>{function Rt(){if(dt.forEach(function(Ft){Ct.get(Ft).currentProgram.isReady()&&dt.delete(Ft)}),dt.size===0){J(A);return}setTimeout(Rt,10)}oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ae=null;function tn(A){Ae&&Ae(A)}function pn(){Zi.stop()}function Dn(){Zi.start()}const Zi=new qx;Zi.setAnimationLoop(tn),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){Ae=A,Dt.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},Dt.addEventListener("sessionstart",pn),Dt.addEventListener("sessionend",Dn),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(Q),Q=Dt.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,Q,j),v=jt.get(A,N.length),v.init(Q),N.push(v),rt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),I.setFromProjectionMatrix(rt,ji,Q.reversedDepth),tt=this.localClippingEnabled,ht=bt.init(this.clippingPlanes,tt),S=gt.get(A,O.length),S.init(),O.push(S),Dt.enabled===!0&&Dt.isPresenting===!0){const Rt=D.xr.getDepthSensingMesh();Rt!==null&&uo(Rt,Q,-1/0,D.sortObjects)}uo(A,Q,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(q,at),Et=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Et&&Xt.addToRenderList(S,A),this.info.render.frame++,ht===!0&&bt.beginShadows();const ft=v.state.shadowsArray;kt.render(ft,A,Q),ht===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=S.opaque,J=S.transmissive;if(v.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if(J.length>0)for(let Ft=0,Vt=Rt.length;Ft<Vt;Ft++){const Nt=Rt[Ft];fr(dt,J,A,Nt)}Et&&Xt.render(A);for(let Ft=0,Vt=Rt.length;Ft<Vt;Ft++){const Nt=Rt[Ft];bl(S,A,Nt,Nt.viewport)}}else J.length>0&&fr(dt,J,A,Q),Et&&Xt.render(A),bl(S,A,Q);j!==null&&P===0&&(te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j)),A.isScene===!0&&A.onAfterRender(D,A,Q),Bt.resetDefaultState(),w=-1,C=null,N.pop(),N.length>0?(v=N[N.length-1],ht===!0&&bt.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function uo(A,Q,ft,dt){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)ft=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){dt&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const Ft=$.update(A),Vt=A.material;Vt.visible&&S.push(A,Ft,Vt,ft,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){const Ft=$.update(A),Vt=A.material;if(dt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ut.copy(Ft.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Vt)){const Nt=Ft.groups;for(let Zt=0,se=Nt.length;Zt<se;Zt++){const ie=Nt[Zt],Ee=Vt[ie.materialIndex];Ee&&Ee.visible&&S.push(A,Ft,Ee,ft,Ut.z,ie)}}else Vt.visible&&S.push(A,Ft,Vt,ft,Ut.z,null)}}const Rt=A.children;for(let Ft=0,Vt=Rt.length;Ft<Vt;Ft++)uo(Rt[Ft],Q,ft,dt)}function bl(A,Q,ft,dt){const J=A.opaque,Rt=A.transmissive,Ft=A.transparent;v.setupLightsView(ft),ht===!0&&bt.setGlobalState(D.clippingPlanes,ft),dt&&zt.viewport(k.copy(dt)),J.length>0&&Ki(J,Q,ft),Rt.length>0&&Ki(Rt,Q,ft),Ft.length>0&&Ki(Ft,Q,ft),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function fr(A,Q,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[dt.id]===void 0&&(v.state.transmissionRenderTarget[dt.id]=new Kr(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?xl:ya,minFilter:Yr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Rt=v.state.transmissionRenderTarget[dt.id],Ft=dt.viewport||k;Rt.setSize(Ft.z*D.transmissionResolutionScale,Ft.w*D.transmissionResolutionScale);const Vt=D.getRenderTarget(),Nt=D.getActiveCubeFace(),Zt=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(pt),ot=D.getClearAlpha(),ot<1&&D.setClearColor(16777215,.5),D.clear(),Et&&Xt.render(ft);const se=D.toneMapping;D.toneMapping=ur;const ie=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),v.setupLightsView(dt),ht===!0&&bt.setGlobalState(D.clippingPlanes,dt),Ki(A,ft,dt),te.updateMultisampleRenderTarget(Rt),te.updateRenderTargetMipmap(Rt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Be=0,Je=Q.length;Be<Je;Be++){const ze=Q[Be],Ue=ze.object,ae=ze.geometry,Pe=ze.material,ye=ze.group;if(Pe.side===_a&&Ue.layers.test(dt.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,dr(Ue,ft,dt,ae,Pe,ye),Pe.side=mn,Pe.needsUpdate=!0,Ee=!0}}Ee===!0&&(te.updateMultisampleRenderTarget(Rt),te.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Vt,Nt,Zt),D.setClearColor(pt,ot),ie!==void 0&&(dt.viewport=ie),D.toneMapping=se}function Ki(A,Q,ft){const dt=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Rt=A.length;J<Rt;J++){const Ft=A[J],Vt=Ft.object,Nt=Ft.geometry,Zt=Ft.group;let se=Ft.material;se.allowOverride===!0&&dt!==null&&(se=dt),Vt.layers.test(ft.layers)&&dr(Vt,Q,ft,Nt,se,Zt)}}function dr(A,Q,ft,dt,J,Rt){A.onBeforeRender(D,Q,ft,dt,J,Rt),A.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(D,Q,ft,dt,A,Rt),J.transparent===!0&&J.side===_a&&J.forceSinglePass===!1?(J.side=Wn,J.needsUpdate=!0,D.renderBufferDirect(ft,Q,dt,J,A,Rt),J.side=cr,J.needsUpdate=!0,D.renderBufferDirect(ft,Q,dt,J,A,Rt),J.side=_a):D.renderBufferDirect(ft,Q,dt,J,A,Rt),A.onAfterRender(D,Q,ft,dt,J,Rt)}function oi(A,Q,ft){Q.isScene!==!0&&(Q=At);const dt=Ct.get(A),J=v.state.lights,Rt=v.state.shadowsArray,Ft=J.state.version,Vt=_t.getParameters(A,J.state,Rt,Q,ft),Nt=_t.getProgramCacheKey(Vt);let Zt=dt.programs;dt.environment=A.isMeshStandardMaterial?Q.environment:null,dt.fog=Q.fog,dt.envMap=(A.isMeshStandardMaterial?ge:Me).get(A.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",St),Zt=new Map,dt.programs=Zt);let se=Zt.get(Nt);if(se!==void 0){if(dt.currentProgram===se&&dt.lightsStateVersion===Ft)return Ea(A,Vt),se}else Vt.uniforms=_t.getUniforms(A),A.onBeforeCompile(Vt,D),se=_t.acquireProgram(Vt,Nt),Zt.set(Nt,se),dt.uniforms=Vt.uniforms;const ie=dt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ie.clippingPlanes=bt.uniform),Ea(A,Vt),dt.needsLights=Rl(A),dt.lightsStateVersion=Ft,dt.needsLights&&(ie.ambientLightColor.value=J.state.ambient,ie.lightProbe.value=J.state.probe,ie.directionalLights.value=J.state.directional,ie.directionalLightShadows.value=J.state.directionalShadow,ie.spotLights.value=J.state.spot,ie.spotLightShadows.value=J.state.spotShadow,ie.rectAreaLights.value=J.state.rectArea,ie.ltc_1.value=J.state.rectAreaLTC1,ie.ltc_2.value=J.state.rectAreaLTC2,ie.pointLights.value=J.state.point,ie.pointLightShadows.value=J.state.pointShadow,ie.hemisphereLights.value=J.state.hemi,ie.directionalShadowMap.value=J.state.directionalShadowMap,ie.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ie.spotShadowMap.value=J.state.spotShadowMap,ie.spotLightMatrix.value=J.state.spotLightMatrix,ie.spotLightMap.value=J.state.spotLightMap,ie.pointShadowMap.value=J.state.pointShadowMap,ie.pointShadowMatrix.value=J.state.pointShadowMatrix),dt.currentProgram=se,dt.uniformsList=null,se}function hr(A){if(A.uniformsList===null){const Q=A.currentProgram.getUniforms();A.uniformsList=Sc.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function Ea(A,Q){const ft=Ct.get(A);ft.outputColorSpace=Q.outputColorSpace,ft.batching=Q.batching,ft.batchingColor=Q.batchingColor,ft.instancing=Q.instancing,ft.instancingColor=Q.instancingColor,ft.instancingMorph=Q.instancingMorph,ft.skinning=Q.skinning,ft.morphTargets=Q.morphTargets,ft.morphNormals=Q.morphNormals,ft.morphColors=Q.morphColors,ft.morphTargetsCount=Q.morphTargetsCount,ft.numClippingPlanes=Q.numClippingPlanes,ft.numIntersection=Q.numClipIntersection,ft.vertexAlphas=Q.vertexAlphas,ft.vertexTangents=Q.vertexTangents,ft.toneMapping=Q.toneMapping}function Al(A,Q,ft,dt,J){Q.isScene!==!0&&(Q=At),te.resetTextureUnits();const Rt=Q.fog,Ft=dt.isMeshStandardMaterial?Q.environment:null,Vt=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ro,Nt=(dt.isMeshStandardMaterial?ge:Me).get(dt.envMap||Ft),Zt=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,se=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ie=!!ft.morphAttributes.position,Ee=!!ft.morphAttributes.normal,Be=!!ft.morphAttributes.color;let Je=ur;dt.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Je=D.toneMapping);const ze=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ue=ze!==void 0?ze.length:0,ae=Ct.get(dt),Pe=v.state.lights;if(ht===!0&&(tt===!0||A!==C)){const nn=A===C&&dt.id===w;bt.setState(dt,A,nn)}let ye=!1;dt.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Pe.state.version||ae.outputColorSpace!==Vt||J.isBatchedMesh&&ae.batching===!1||!J.isBatchedMesh&&ae.batching===!0||J.isBatchedMesh&&ae.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ae.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ae.instancing===!1||!J.isInstancedMesh&&ae.instancing===!0||J.isSkinnedMesh&&ae.skinning===!1||!J.isSkinnedMesh&&ae.skinning===!0||J.isInstancedMesh&&ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ae.instancingMorph===!1&&J.morphTexture!==null||ae.envMap!==Nt||dt.fog===!0&&ae.fog!==Rt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==bt.numPlanes||ae.numIntersection!==bt.numIntersection)||ae.vertexAlphas!==Zt||ae.vertexTangents!==se||ae.morphTargets!==ie||ae.morphNormals!==Ee||ae.morphColors!==Be||ae.toneMapping!==Je||ae.morphTargetsCount!==Ue)&&(ye=!0):(ye=!0,ae.__version=dt.version);let mn=ae.currentProgram;ye===!0&&(mn=oi(dt,Q,J));let Zn=!1,Ne=!1,Ta=!1;const Ze=mn.getUniforms(),zn=ae.uniforms;if(zt.useProgram(mn.program)&&(Zn=!0,Ne=!0,Ta=!0),dt.id!==w&&(w=dt.id,Ne=!0),Zn||C!==A){zt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(z,"projectionMatrix",A.projectionMatrix),Ze.setValue(z,"viewMatrix",A.matrixWorldInverse);const Un=Ze.map.cameraPosition;Un!==void 0&&Un.setValue(z,mt.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&Ze.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ze.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Ne=!0,Ta=!0)}if(J.isSkinnedMesh){Ze.setOptional(z,J,"bindMatrix"),Ze.setOptional(z,J,"bindMatrixInverse");const nn=J.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ze.setValue(z,"boneTexture",nn.boneTexture,te))}J.isBatchedMesh&&(Ze.setOptional(z,J,"batchingTexture"),Ze.setValue(z,"batchingTexture",J._matricesTexture,te),Ze.setOptional(z,J,"batchingIdTexture"),Ze.setValue(z,"batchingIdTexture",J._indirectTexture,te),Ze.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Ze.setValue(z,"batchingColorTexture",J._colorsTexture,te));const ln=ft.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&wt.update(J,ft,mn),(Ne||ae.receiveShadow!==J.receiveShadow)&&(ae.receiveShadow=J.receiveShadow,Ze.setValue(z,"receiveShadow",J.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(zn.envMap.value=Nt,zn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&Q.environment!==null&&(zn.envMapIntensity.value=Q.environmentIntensity),Ne&&(Ze.setValue(z,"toneMappingExposure",D.toneMappingExposure),ae.needsLights&&Uc(zn,Ta),Rt&&dt.fog===!0&&Mt.refreshFogUniforms(zn,Rt),Mt.refreshMaterialUniforms(zn,dt,Y,ut,v.state.transmissionRenderTarget[A.id]),Sc.upload(z,hr(ae),zn,te)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Sc.upload(z,hr(ae),zn,te),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ze.setValue(z,"center",J.center),Ze.setValue(z,"modelViewMatrix",J.modelViewMatrix),Ze.setValue(z,"normalMatrix",J.normalMatrix),Ze.setValue(z,"modelMatrix",J.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const nn=dt.uniformsGroups;for(let Un=0,Jr=nn.length;Un<Jr;Un++){const Ni=nn[Un];de.update(Ni,mn),de.bind(Ni,mn)}}return mn}function Uc(A,Q){A.ambientLightColor.needsUpdate=Q,A.lightProbe.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function Rl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,Q,ft){const dt=Ct.get(A);dt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=Q,Ct.get(A.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){const ft=Ct.get(A);ft.__webglFramebuffer=Q,ft.__useDefaultFramebuffer=Q===void 0};const co=z.createFramebuffer();this.setRenderTarget=function(A,Q=0,ft=0){j=A,F=Q,P=ft;let dt=!0,J=null,Rt=!1,Ft=!1;if(A){const Nt=Ct.get(A);if(Nt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(z.FRAMEBUFFER,null),dt=!1;else if(Nt.__webglFramebuffer===void 0)te.setupRenderTarget(A);else if(Nt.__hasExternalTextures)te.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ie=A.depthTexture;if(Nt.__boundDepthTexture!==ie){if(ie!==null&&Ct.has(ie)&&(A.width!==ie.image.width||A.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(A)}}const Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);const se=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(se[Q])?J=se[Q][ft]:J=se[Q],Rt=!0):A.samples>0&&te.useMultisampledRTT(A)===!1?J=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(se)?J=se[ft]:J=se,k.copy(A.viewport),nt.copy(A.scissor),ct=A.scissorTest}else k.copy(yt).multiplyScalar(Y).floor(),nt.copy(Jt).multiplyScalar(Y).floor(),ct=Wt;if(ft!==0&&(J=co),zt.bindFramebuffer(z.FRAMEBUFFER,J)&&dt&&zt.drawBuffers(A,J),zt.viewport(k),zt.scissor(nt),zt.setScissorTest(ct),Rt){const Nt=Ct.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Nt.__webglTexture,ft)}else if(Ft){const Nt=Q;for(let Zt=0;Zt<A.textures.length;Zt++){const se=Ct.get(A.textures[Zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Zt,se.__webglTexture,ft,Nt)}}else if(A!==null&&ft!==0){const Nt=Ct.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,ft)}w=-1},this.readRenderTargetPixels=function(A,Q,ft,dt,J,Rt,Ft,Vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt){zt.bindFramebuffer(z.FRAMEBUFFER,Nt);try{const Zt=A.textures[Vt],se=Zt.format,ie=Zt.type;if(!$t.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-dt&&ft>=0&&ft<=A.height-J&&(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Vt),z.readPixels(Q,ft,dt,J,ee.convert(se),ee.convert(ie),Rt))}finally{const Zt=j!==null?Ct.get(j).__webglFramebuffer:null;zt.bindFramebuffer(z.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,Q,ft,dt,J,Rt,Ft,Vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt)if(Q>=0&&Q<=A.width-dt&&ft>=0&&ft<=A.height-J){zt.bindFramebuffer(z.FRAMEBUFFER,Nt);const Zt=A.textures[Vt],se=Zt.format,ie=Zt.type;if(!$t.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,Rt.byteLength,z.STREAM_READ),A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Vt),z.readPixels(Q,ft,dt,J,ee.convert(se),ee.convert(ie),0);const Be=j!==null?Ct.get(j).__webglFramebuffer:null;zt.bindFramebuffer(z.FRAMEBUFFER,Be);const Je=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cT(z,Je,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Rt),z.deleteBuffer(Ee),z.deleteSync(Je),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,ft=0){const dt=Math.pow(2,-ft),J=Math.floor(A.image.width*dt),Rt=Math.floor(A.image.height*dt),Ft=Q!==null?Q.x:0,Vt=Q!==null?Q.y:0;te.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,ft,0,0,Ft,Vt,J,Rt),zt.unbindTexture()};const pr=z.createFramebuffer(),Nc=z.createFramebuffer();this.copyTextureToTexture=function(A,Q,ft=null,dt=null,J=0,Rt=null){Rt===null&&(J!==0?(_l("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=J,J=0):Rt=0);let Ft,Vt,Nt,Zt,se,ie,Ee,Be,Je;const ze=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(ft!==null)Ft=ft.max.x-ft.min.x,Vt=ft.max.y-ft.min.y,Nt=ft.isBox3?ft.max.z-ft.min.z:1,Zt=ft.min.x,se=ft.min.y,ie=ft.isBox3?ft.min.z:0;else{const ln=Math.pow(2,-J);Ft=Math.floor(ze.width*ln),Vt=Math.floor(ze.height*ln),A.isDataArrayTexture?Nt=ze.depth:A.isData3DTexture?Nt=Math.floor(ze.depth*ln):Nt=1,Zt=0,se=0,ie=0}dt!==null?(Ee=dt.x,Be=dt.y,Je=dt.z):(Ee=0,Be=0,Je=0);const Ue=ee.convert(Q.format),ae=ee.convert(Q.type);let Pe;Q.isData3DTexture?(te.setTexture3D(Q,0),Pe=z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(te.setTexture2DArray(Q,0),Pe=z.TEXTURE_2D_ARRAY):(te.setTexture2D(Q,0),Pe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Q.unpackAlignment);const ye=z.getParameter(z.UNPACK_ROW_LENGTH),mn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Zn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ne=z.getParameter(z.UNPACK_SKIP_ROWS),Ta=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ze.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);const Ze=A.isDataArrayTexture||A.isData3DTexture,zn=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){const ln=Ct.get(A),nn=Ct.get(Q),Un=Ct.get(ln.__renderTarget),Jr=Ct.get(nn.__renderTarget);zt.bindFramebuffer(z.READ_FRAMEBUFFER,Un.__webglFramebuffer),zt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let Ni=0;Ni<Nt;Ni++)Ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,J,ie+Ni),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(Q).__webglTexture,Rt,Je+Ni)),z.blitFramebuffer(Zt,se,Ft,Vt,Ee,Be,Ft,Vt,z.DEPTH_BUFFER_BIT,z.NEAREST);zt.bindFramebuffer(z.READ_FRAMEBUFFER,null),zt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ct.has(A)){const ln=Ct.get(A),nn=Ct.get(Q);zt.bindFramebuffer(z.READ_FRAMEBUFFER,pr),zt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Nc);for(let Un=0;Un<Nt;Un++)Ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,J,ie+Un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,J),zn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Rt,Je+Un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Rt),J!==0?z.blitFramebuffer(Zt,se,Ft,Vt,Ee,Be,Ft,Vt,z.COLOR_BUFFER_BIT,z.NEAREST):zn?z.copyTexSubImage3D(Pe,Rt,Ee,Be,Je+Un,Zt,se,Ft,Vt):z.copyTexSubImage2D(Pe,Rt,Ee,Be,Zt,se,Ft,Vt);zt.bindFramebuffer(z.READ_FRAMEBUFFER,null),zt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else zn?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Pe,Rt,Ee,Be,Je,Ft,Vt,Nt,Ue,ae,ze.data):Q.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,Rt,Ee,Be,Je,Ft,Vt,Nt,Ue,ze.data):z.texSubImage3D(Pe,Rt,Ee,Be,Je,Ft,Vt,Nt,Ue,ae,ze):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Rt,Ee,Be,Ft,Vt,Ue,ae,ze.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Rt,Ee,Be,ze.width,ze.height,Ue,ze.data):z.texSubImage2D(z.TEXTURE_2D,Rt,Ee,Be,Ft,Vt,Ue,ae,ze);z.pixelStorei(z.UNPACK_ROW_LENGTH,ye),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ta),Rt===0&&Q.generateMipmaps&&z.generateMipmap(Pe),zt.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?te.setTextureCube(A,0):A.isData3DTexture?te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?te.setTexture2DArray(A,0):te.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){F=0,P=0,j=null,zt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(n),a.unpackColorSpace=Oe._getUnpackColorSpace()}}const UC={ratio:"16:9",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,title:"My journey"},NC=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,kr={lon:0,lat:0,zoom:1},sr=Math.PI/180,rr=(o,n=0,a=1)=>Math.min(a,Math.max(n,o));function ol(o){return o=rr(o),o*o*(3-2*o)}function vl(o,n){const a=Math.cos(o*sr);return new lt(a*Math.sin(n*sr),Math.sin(o*sr),a*Math.cos(n*sr))}const LC=o=>vl(o[2],o[3]);function or(o,n,a){const s=new lt().crossVectors(o,n);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new lt(1,0,0):new lt(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(n)*rr(a))}function OC(o){const n=o.map(u=>LC(u.place));let a=n.reduce((u,f)=>u.add(f),new lt).normalize();if(a.length()<.5&&(a=n[0]||vl(24,-22)),n.length>1&&a.dot(n[0])<.18&&(a=or(n[0],n[1],.5)),n.length>1){const u=or(n[0],n[1],.5),f=or(a,u,.51),d=vl(Math.asin(rr(f.y,-1,1))/sr*.61,Math.atan2(f.x,f.z)/sr);d.dot(n[0])>.2&&d.dot(n[1])>.2&&(a=d)}const s=o.slice(1).map((u,f)=>{const d=n[f],h=n[f+1],g=Pp(o[f].place,u.place),m=u.mode==="Flight"?Math.min(.2,g/36e3):0,x=y=>or(d,h,y).multiplyScalar(1+m*Math.sin(Math.PI*y)),p=Array.from({length:97},(y,M)=>x(M/96));return{a:d,b:h,length:g,path:x,samples:p,dest:u,weight:1+.48*Math.min(1,Math.sqrt(g/8800))}});return{legs:s,points:n,center:a,stops:o,total:vx(o),weights:s.reduce((u,f)=>u+f.weight,0)}}const zC={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`};function PC(o,n,a,s,u){o.save(),o.translate(n,a),o.rotate(s),o.scale(u/60,u/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ir(o,n,a,s,u,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+u+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=u*.36,o.shadowOffsetY=u*.08,o.fillText(n,a,s,f),o.restore()}function IC(){let o=75213;function n(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[n(),n(),n()**4,n()])}const BC=IC();async function FC(){const o=new DC({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),n=p=>new qT().loadAsync("./"+p),[a,s]=await Promise.all([n(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),n("clouds.png")]);a.wrapS=s.wrapS=Tc,a.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const u={earth:{value:a},cloud:{value:s},east:{value:new lt},north:{value:new lt},front:{value:new lt},extent:{value:new ke}},f=new PT,d=new jp,h=new Tl(2,2),g=new Ma({...zC,uniforms:u}),m=new Yi(h,g);m.frustumCulled=!1,f.add(m);function x(p,y,M,b,R=!1,S=kr){const v=p.getContext("2d",{alpha:!1}),O=p.width,N=p.height,D=O/2,V=N/2,{center:F,stops:P,legs:j,points:w}=y,C=M.seconds-(M.summary?.5:0),k=Math.min(1.25,C*.13),nt=C-k,ct=ol((b-nt)/k);let pt=rr(b/nt)*y.weights,ot=0;for(;ot<j.length-1&&pt>j[ot].weight;)pt-=j[ot++].weight;const H=j[ot],ut=H?rr(pt/H.weight):0,Y=R?.46:ol(ut)*.7+ut*.3;let q=F.clone(),at=1;if(H&&!R){const Lt=or(H.a,H.b,Y),Ct=Math.sin(Math.PI*ut)**2,te=or(H.a,H.b,.5),Me=ol(b/Math.min(1,nt*.16))*(1-ct);q=or(F,or(Lt,te,.48*Ct),Me);const ge=E=>Math.min(5.4,.98+2050/(j[rr(E,0,j.length-1)].length+300)),U=ge(ot);at=1+Me*((ut<.5?U+(ge(ot-1)-U)*.5*(1-ol(ut*2)):U+(ge(ot+1)-U)*.5*ol(ut*2-1))-1)}const yt=Math.atan2(q.x,q.z)/sr+S.lon,Jt=rr(Math.asin(rr(q.y,-1,1))/sr+S.lat,-89.98,89.98),Wt=u.front.value.copy(vl(Jt,yt)),I=u.east.value.copy(vl(0,yt+90)),ht=u.north.value.crossVectors(Wt,I).normalize(),rt=R&&M.ratio==="16:9"?Math.min(O*.89,N*.835):Math.min(O,N),mt=rt/600,Ut=rt*(O<N?.434:.459)*at*S.zoom,At=Lt=>({x:D+Ut*Lt.dot(I),y:V-Ut*Lt.dot(ht),z:Lt.dot(Wt)});if(u.extent.value.set(D/Ut,V/Ut),(o.domElement.width!==O||o.domElement.height!==N)&&o.setSize(O,N,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");o.render(f,d),v.drawImage(o.domElement,0,0,O,N),v.save();for(const[Lt,Ct,te,Me]of BC){const ge=Lt*O,U=Ct*N;if((ge-D)**2+(U-V)**2<Ut*Ut*1.01)continue;v.fillStyle=Me>.6?"#d4ecff":"#a0c9ff",v.globalAlpha=.16+Me*.62;const E=mt*(.35+te*1.2);v.fillRect(ge,U,E,E)}v.restore();const Et=b>=C&&M.summary&&!R,Gt=R||b>=nt,z=M.color,xe=H?At(H.path(Y)):null;v.lineJoin="round",v.lineCap="round";for(let Lt=0;Lt<j.length;Lt++){const Ct=j[Lt];if(!Gt&&Lt>ot)break;v.save(),v.globalAlpha=Gt||Lt===ot?1:.74,v.beginPath();let te=!1;const Me=!Gt&&Lt===ot?Math.floor(Y*96):96;for(let ge=0;ge<=Me;ge++){const U=At(Ct.samples[ge]);if(U.z<0){te=!1;continue}te?v.lineTo(U.x,U.y):v.moveTo(U.x,U.y),te=!0}Me<96&&xe&&te&&xe.z>0&&v.lineTo(xe.x,xe.y),Ct.dest.mode==="Hike"&&v.setLineDash([3*mt,5*mt]),v.strokeStyle="rgba(6,10,25,.6)",v.lineWidth=4.8*mt,v.stroke(),v.strokeStyle=z,v.shadowColor=z,v.shadowBlur=6*mt,v.lineWidth=3.1*mt,v.stroke(),v.restore()}const oe=w.map(At),$t=[],zt=Array.from(w.keys()).reverse();Gt||zt.sort((Lt,Ct)=>Math.abs(Lt-ot-1)-Math.abs(Ct-ot-1));for(const Lt of zt){const{x:Ct,y:te,z:Me}=oe[Lt];if(Me<0||!Gt&&Lt>ot+1||Ct<0||te<0||Ct>O||te>N||(v.save(),v.shadowBlur=6*mt,v.shadowColor="#04112c",v.beginPath(),v.arc(Ct,te,6*mt,0,Math.PI*2),v.fillStyle=z,v.fill(),v.lineWidth=2.6*mt,v.strokeStyle="#fff",v.stroke(),v.restore(),!M.labels||Et||!Gt&&Lt<ot||$t.length>=10))continue;const ge=ch(P[Lt].place),U=(O<N?23:18)*mt;v.font="700 "+U+"px Inter, sans-serif";const E=Math.min(v.measureText(ge).width/2,O*.18)+9*mt,$=U*.87,_t=Ct<D?-1:1,Mt=[[_t*(E+7*mt),0],[0,-$-12*mt],[0,$+12*mt],[-_t*(E+7*mt),0]];for(const[gt,jt]of Mt){const bt=Ct+gt,kt=te+jt;if(!(bt<E+mt*5||bt>O-E-mt*5||kt<$||kt>N-$)&&!$t.some(Xt=>Math.abs(bt-Xt.x)<E+Xt.dx&&Math.abs(kt-Xt.y)<$+Xt.dy)&&!oe.some(Xt=>Xt.z>=0&&Math.abs(bt-Xt.x)<E+4*mt&&Math.abs(kt-Xt.y)<$)){$t.push({x:bt,y:kt,dx:E,dy:$}),v.save(),v.fillStyle="rgba(6,16,35,.84)",v.beginPath(),v.roundRect(bt-E,kt-$,2*E,2*$,8*mt),v.fill(),v.restore(),ir(v,ge,bt,kt,U,2*E-14*mt);break}}}if(xe&&H&&xe.z>0&&(!Gt||R)){const Lt=At(H.path(Math.min(1,Y+.005))),Ct=At(H.path(Math.max(0,Y-.005))),te=Math.atan2(Lt.y-Ct.y,Lt.x-Ct.x);H.dest.mode==="Flight"?PC(v,xe.x,xe.y,te,mt*53):ir(v,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[H.dest.mode],xe.x,xe.y,mt*40,mt*60)}if(H&&!R&&M.caption&&!Gt){const Lt=v.createLinearGradient(0,0,0,N);Lt.addColorStop(0,"#0108197d"),Lt.addColorStop(.19,"#01081900"),Lt.addColorStop(.7,"#01081900"),Lt.addColorStop(1,"#010819a6"),v.fillStyle=Lt,v.fillRect(0,0,O,N);const Ct=_x(H.dest.date,!0);Ct&&ir(v,Ct.toUpperCase(),D,N*.072,mt*16,O*.8),ir(v,ch(P[ot].place)+"  →  "+ch(H.dest.place),D,N*.86,mt*26,O*.9),ir(v,H.dest.mode+"   ·   "+Xh(H.length*Y)+" km",D,N*.916,mt*17,O*.86)}Et&&(v.fillStyle="rgba(4,12,29,.50)",v.fillRect(0,0,O,N),ir(v,M.title||"My journey",D,V-45*mt,mt*47,O*.86),ir(v,Xh(y.total)+" km",D,V+17*mt,mt*31,O*.85),ir(v,P.length+" stops    ·    "+j.length+" legs",D,V+62*mt,mt*20,O*.8))}return{draw:x,dispose(){h.dispose(),g.dispose(),a.dispose(),s.dispose(),o.dispose()}}}function HC({stops:o,config:n,setConfig:a,onReady:s,blocked:u}){const f=re.useRef(null),d=re.useRef(null),[h,g]=re.useState(),[m,x]=re.useState(""),[[p,y],M]=re.useState([0,0]),[b,R]=re.useState(!1),[S,v]=re.useState(!1),[O,N]=re.useState(0),[D,V]=re.useState(!0),[F,P]=re.useState(kr),[j,w]=re.useState(""),C=re.useRef(null),k=re.useMemo(()=>OC(o),[o]),nt=NC(n),{seconds:ct}=n,pt=!!h&&o.length>=2&&!u;re.useEffect(()=>{let q=!0,at;return FC().then(yt=>{q?(g(yt),s(yt),at=yt):yt.dispose()}).catch(()=>x("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{q=!1,at?.dispose()}},[]),re.useEffect(()=>{const q=d.current,at=new ResizeObserver(()=>{const{width:yt,height:Jt}=q.getBoundingClientRect(),Wt=yt<620?96:126,I=Math.min(yt-16,(Jt-Wt)*nt),ht=Math.max(80,Math.round(I));M(D&&nt>1?[Math.round(yt),Math.round(Jt)]:[ht,Math.round(ht/nt)])});return at.observe(q),()=>at.disconnect()},[nt,D]),re.useEffect(()=>{v(!1),V(!0),P(kr),N(0)},[k,ct]),re.useEffect(()=>{u&&(v(!1),w(""))},[u]),re.useEffect(()=>{if(!h||!f.current||!p||u)return;const q=f.current,at=Math.min(2,devicePixelRatio,1920/p,1920/y),yt=Math.round(p*at),Jt=Math.round(y*at);(q.width!==yt||q.height!==Jt)&&(q.width=yt,q.height=Jt);try{h.draw(q,k,n,O,D,F)}catch(Wt){x(Wt.message)}},[h,k,p,y,n,O,D,F,u]),re.useEffect(()=>{if(!S)return;let q=0;const at=performance.now()-O*1e3,yt=Jt=>{const Wt=Math.min(ct,(Jt-at)/1e3);N(Wt),Wt>=ct?v(!1):q=requestAnimationFrame(yt)};return q=requestAnimationFrame(yt),()=>cancelAnimationFrame(q)},[S,ct]);function ot(){pt&&(S||(O>=ct&&N(0),V(!1),P(kr)),v(!S))}re.useEffect(()=>{function q(yt){yt.key==="Escape"&&(j?w(""):R(!1)),yt.code==="Space"&&yt.target===document.body&&pt&&!document.querySelector("dialog[open]")&&(yt.preventDefault(),ot())}const at=yt=>{yt.target.closest(".tools")||w("")};return document.addEventListener("keydown",q),document.addEventListener("pointerdown",at),()=>{document.removeEventListener("keydown",q),document.removeEventListener("pointerdown",at)}});const H=q=>"0:"+String(Math.floor(q)).padStart(2,"0");function ut(q){w(j===q?"":q)}function Y(q){a({...n,...q}),w("")}return B.jsxs("section",{ref:d,className:"stage "+(b?"expanded":""),"aria-label":"Video preview",children:[B.jsxs("div",{className:"tools",children:[B.jsxs("div",{className:"pop",children:[B.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":j==="ratio",onClick:()=>ut("ratio"),children:[nt===1?B.jsx(u1,{}):nt>1?B.jsx(WE,{}):B.jsx(KE,{}),n.ratio,B.jsx(kh,{})]}),j==="ratio"&&B.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((q,at)=>B.jsxs("button",{onClick:()=>Y({ratio:q}),children:[["Landscape","Portrait","Square"][at]," ",q," ",n.ratio===q&&B.jsx(cl,{})]},q))})]}),B.jsxs("div",{className:"pop",children:[B.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":j==="duration",onClick:()=>ut("duration"),children:[B.jsx(xE,{}),ct,"s",B.jsx(kh,{})]}),j==="duration"&&B.jsx("div",{className:"dropdown",children:[5,10,15,20,30].map(q=>B.jsxs("button",{onClick:()=>Y({seconds:q}),children:[q," seconds ",ct===q&&B.jsx(cl,{})]},q))})]}),B.jsxs("div",{className:"pop last",children:[B.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":j==="style",onClick:()=>ut("style"),children:[B.jsx(r1,{}),B.jsx("span",{children:"Customize"})]}),j==="style"&&B.jsxs("div",{className:"dropdown right settings",children:[B.jsx("b",{children:"Route color"}),B.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((q,at)=>B.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][at],onClick:()=>a({...n,color:q}),style:{background:q},children:q===n.color&&B.jsx(cl,{})},q))}),["labels","caption","summary"].map((q,at)=>B.jsxs("label",{children:[["Place labels","Travel details","End card"][at],B.jsx("input",{type:"checkbox",checked:n[q],onChange:()=>a({...n,[q]:!n[q]})})]},q)),n.summary&&B.jsx("input",{"aria-label":"End card title",value:n.title,maxLength:45,placeholder:"My journey",onChange:q=>a({...n,title:q.target.value})}),B.jsx("button",{className:"done",onClick:()=>w(""),children:"Done"})]})]})]}),B.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:nt<1?"portrait":D&&nt>1?"poster":"",style:{width:p,height:y},onPointerDown:q=>{!pt&&o.length>0||(v(!1),C.current=[q.clientX,q.clientY],q.currentTarget.setPointerCapture(q.pointerId))},onLostPointerCapture:()=>C.current=null,onPointerMove:q=>{if(!C.current)return;const[at,yt]=C.current;C.current=[q.clientX,q.clientY];const Jt=140/Math.min(p,y);P(Wt=>({...Wt,lon:Wt.lon-(q.clientX-at)*Jt,lat:Math.min(145,Math.max(-145,Wt.lat+(q.clientY-yt)*Jt))}))}}),(!h||m)&&B.jsx("div",{className:"loading",children:m||B.jsxs(B.Fragment,{children:[B.jsx(OE,{className:"spin"}),"Loading globe"]})}),(F!==kr||!D&&!S)&&B.jsxs("button",{className:"glass reset",onClick:()=>{P(kr),V(!0),v(!1),N(0)},children:[B.jsx(mx,{}),"Reset view"]}),B.jsxs("div",{className:"player",children:[B.jsx("button",{className:"play",onClick:ot,"aria-label":S?"Pause":"Play",disabled:!pt,children:S?B.jsx(GE,{fill:"currentColor"}):B.jsx(qE,{fill:"currentColor"})}),B.jsxs("div",{className:"timer",children:[H(O)," ",B.jsx("span",{children:"/"})," ",B.jsx("span",{children:H(ct)})]}),B.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:ct,step:1/30,value:O,disabled:!pt,style:{background:"linear-gradient(90deg,white "+O/ct*100+"%,#ffffff40 0)"},onChange:q=>{v(!1),P(kr),V(!1),N(+q.target.value)}}),B.jsx("button",{className:"icon","aria-label":b?"Exit full screen":"Full screen",onClick:()=>R(!b),children:b?B.jsx(FE,{}):B.jsx(IE,{})})]})]})}const lx=[kE,f1,uE,CE,i1,rE,iE],Kx="wayfare.editor.1";function GC(){try{const o=JSON.parse(localStorage.getItem(Kx)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=fl)return o}catch{}return{stops:Rc,config:UC}}const ux=GC();function Qx({p:o}){const[n,a]=re.useState(!1);return o[1]&&!n?B.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>a(!0)}):B.jsx(hx,{className:"pin"})}function ul({title:o,children:n,close:a}){const s=re.useRef(null);return re.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),B.jsx("dialog",{ref:s,onCancel:u=>{u.preventDefault(),a()},onClick:u=>{u.target===s.current&&a()},"aria-label":o,children:B.jsxs("div",{className:"modal",children:[B.jsxs("div",{className:"between",children:[B.jsx("h2",{children:o}),B.jsx("button",{className:"icon","aria-label":"Close",onClick:a,children:B.jsx(gx,{})})]}),n]})})}function VC({stop:o,choose:n,ready:a}){const[s,u]=re.useState(""),[f,d]=re.useState(o?.date||""),[h,g]=re.useState(0),m=s?yx(s):[...o?[o.place]:[],...Rc.map(p=>p.place).filter(p=>p[0]!==o?.place[0])],x=p=>n({place:p,date:f,mode:o?.mode||"Flight"});return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"search",children:[B.jsx($E,{}),B.jsx("input",{"data-focus":!0,placeholder:"City or airport code",autoComplete:"off",value:s,"aria-label":"Search places",onChange:p=>{u(p.target.value),g(0)},onKeyDown:p=>{if(p.key==="Enter"&&m[h]&&x(m[h]),p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();const y=Math.max(0,Math.min(m.length-1,h+(p.key==="ArrowDown"?1:-1)));g(y),document.getElementById("hit"+y)?.scrollIntoView({block:"nearest"})}}})]}),B.jsxs("label",{className:"datefield",children:["Arrival date (optional)",B.jsx("input",{type:"date",value:f,onChange:p=>d(p.target.value)})]}),B.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),B.jsxs("div",{className:"results",children:[m.map((p,y)=>B.jsxs("button",{id:"hit"+y,className:h===y?"picked":"",onClick:()=>x(p),children:[B.jsx(Qx,{p},p[1]),B.jsxs("div",{children:[B.jsxs("strong",{children:[p[0]," ",p[5]&&" · "+p[5]]}),B.jsxs("span",{children:[p[6]?p[6]+", ":p[4]?p[4]+", ":"",zp(p[1])]})]}),B.jsx(px,{})]},y+p[0])),!m.length&&B.jsx("p",{children:a==="loading"?"Loading cities…":a==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Try another spelling, or enter coordinates below."})]}),B.jsxs("p",{className:"hint",children:["For any other location, type its name and coordinates, for example ",B.jsx("b",{children:"Mt Fuji @ 35.36,138.73"}),"."]})]})}function kC({renderer:o,stops:n,config:a,close:s}){const[u,f]=re.useState(1080),[d,h]=re.useState(-1),[g,m]=re.useState(""),[x,p]=re.useState(),y=re.useRef(null),M=re.useRef("");re.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(M.current)},[]);async function b(){m(""),h(0);const v=new AbortController;y.current=v;try{await document.fonts.ready;const{renderMovie:O}=await zM(async()=>{const{renderMovie:V}=await import("./export-Ba0999Vk.js");return{renderMovie:V}},[],import.meta.url),{blob:N,type:D}=await O(o,n,a,u,v.signal,h);if(v.signal.aborted)return;M.current=URL.createObjectURL(N),p({url:M.current,type:D,size:N.size})}catch(O){v.signal.aborted||(m(O.message||"Export failed. Try 720p."),h(-1))}}const R=a.ratio==="16:9",S=u===1080?1920:1280;return B.jsxs(ul,{title:x?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[B.jsxs("p",{children:[R?S:u," × ",a.ratio==="9:16"?S:u,"  ·  ",a.seconds," ","seconds  ·  30 fps"]}),x?B.jsxs(B.Fragment,{children:[B.jsx("video",{controls:!0,playsInline:!0,src:x.url}),B.jsxs("a",{className:"primary wide",download:"wayfare-"+u+"p."+x.type,href:x.url,children:[B.jsx(dx,{})," Download ",x.type.toUpperCase()," · ",(x.size/1e6).toFixed(1)," MB"]})]}):d<0?B.jsxs(B.Fragment,{children:[B.jsx("div",{className:"choice",children:[1080,720].map(v=>B.jsxs("button",{onClick:()=>f(v),className:u===v?"on":"",children:[v,"p ",v===1080?"Full HD":"HD"]},v))}),B.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&B.jsx("p",{className:"error",role:"alert",children:g}),B.jsxs("button",{className:"primary wide",onClick:b,children:["Create video ",B.jsx(fx,{})]})]}):B.jsxs(B.Fragment,{children:[B.jsx("progress",{value:d,max:"1"}),B.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),B.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function XC(){const[o,n]=re.useState(ux.stops),[a,s]=re.useState(ux.config),[u,f]=re.useState(),[d,h]=re.useState("loading"),[g,m]=re.useState(""),[x,p]=re.useState(""),[y,M]=re.useState(0),[b,R]=re.useState(!1),[S,v]=re.useState(""),[O,N]=re.useState(""),[D,V]=re.useState(""),F=re.useRef(-1),P=re.useRef(null),[j,w]=re.useState(!0);re.useEffect(()=>{v1().then(()=>h("ok")).catch(()=>h("failed"))},[]),re.useEffect(()=>{try{localStorage.setItem(Kx,JSON.stringify({stops:o,config:a}))}catch{w(!1)}},[o,a]),re.useEffect(()=>{function q(yt){yt.target.closest("[data-popup]")||p("")}const at=yt=>{yt.key==="Escape"&&p("")};return document.addEventListener("pointerdown",q),document.addEventListener("keydown",at),()=>{document.removeEventListener("pointerdown",q),document.removeEventListener("keydown",at)}},[]);function C(q=""){p(""),V(""),m(q)}function k(q){p(x===q?"":q)}function nt(q){n(q),p(""),R(!1),N(""),v(""),C()}function ct(q){M(q),C("search")}function pt(q,at){const yt=o.slice();yt[q]=at,n(yt),p("")}function ot(q,at){if(q<0||at<0||at>=o.length||q===at)return;const yt=[...o];yt.splice(at,0,...yt.splice(q,1)),n(yt),p("")}async function H(q){try{await navigator.clipboard.writeText(q),V("Copied"),setTimeout(()=>V(""),2200)}catch{document.querySelector("dialog textarea")?.select(),V("Selected — use Copy")}}const ut=B.jsxs("button",{className:"ai",onClick:()=>C("ai"),children:[B.jsx("span",{className:"magic",children:B.jsx(o1,{})}),B.jsxs("span",{children:[B.jsx("strong",{children:"Get AI prompt"}),B.jsx("small",{children:"Turn travel notes into an itinerary"})]}),B.jsx(hE,{})]}),Y=()=>C();return B.jsxs(B.Fragment,{children:[B.jsxs("header",{children:[B.jsxs("div",{className:"brand",children:[B.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),B.jsxs("div",{className:"actions",children:[B.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>C("help"),children:[B.jsx(mE,{}),B.jsx("span",{children:"How it works"})]}),B.jsxs("button",{className:"primary export",disabled:!u||o.length<2,onClick:()=>C("export"),children:[B.jsx(dx,{}),"Export video"]})]})]}),B.jsxs("main",{children:[B.jsxs("aside",{children:[B.jsxs("div",{className:"head",children:[B.jsxs("div",{className:"between",children:[B.jsx("h1",{children:"Your itinerary"}),B.jsxs("div",{className:"pop","data-popup":!0,children:[B.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>k("options"),children:B.jsx(TE,{})}),x==="options"&&B.jsxs("div",{className:"dropdown right",children:[B.jsxs("button",{onClick:()=>C("text"),disabled:!o.length,children:[B.jsx(AE,{}),"View as text"]}),B.jsxs("button",{onClick:()=>C("reset"),children:[B.jsx(mx,{}),"Restore example"]}),B.jsxs("button",{onClick:()=>C("clear"),disabled:!o.length,children:[B.jsx(h1,{}),"Clear itinerary"]})]})]})]}),B.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",B.jsx("i",{}),Xh(vx(o))," km"]}),B.jsxs("div",{className:"choice",children:[B.jsxs("button",{className:b?"":"on",onClick:()=>R(!1),children:[B.jsx(NE,{}),"Manual"]}),B.jsxs("button",{className:b?"on":"",onClick:()=>R(!0),children:[B.jsx(_E,{}),"Paste itinerary"]})]})]}),B.jsx("div",{className:"scroll",ref:P,children:b?B.jsxs("div",{className:"paste",children:[B.jsx("h3",{children:"Paste your route"}),B.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",B.jsx("button",{className:"inline",onClick:()=>C("ai"),children:"AI prompt"}),"."]}),B.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+qh,value:S,onChange:q=>{v(q.target.value),N("")}}),B.jsxs("div",{className:"between",children:[B.jsx("button",{className:"link",onClick:()=>{v(qh),N("")},children:"Use example"}),B.jsx("button",{className:"link",onClick:()=>{v(Wu(o)),N("")},children:"Use current stops"})]}),O&&B.jsx("p",{className:"error",role:"alert",children:O}),B.jsxs("button",{className:"primary wide",disabled:!S.trim()||d==="loading",onClick:()=>{try{nt(x1(S))}catch(q){N(q.message)}},children:["Replace itinerary ",B.jsx(fx,{})]}),B.jsx("p",{className:"hint",children:"Check the matched places after import. Add a country code to distinguish cities with the same name."})]}):B.jsxs(B.Fragment,{children:[!o.length&&B.jsxs("div",{className:"empty",children:[B.jsx(hx,{}),B.jsx("h3",{children:"Where are you starting?"}),B.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),B.jsx("div",{className:"route",children:o.map((q,at)=>{const yt=q.place,Jt=lx[Mc.indexOf(q.mode)];return B.jsxs("div",{className:"stop",onDragOver:Wt=>Wt.preventDefault(),onDrop:Wt=>{Wt.preventDefault(),ot(F.current,at),F.current=-1},children:[at>0&&B.jsx("div",{className:"leg",children:B.jsxs("div",{className:"pop","data-popup":!0,children:[B.jsxs("button",{className:"travel","aria-label":"Travel to "+yt[0],onClick:()=>k("leg"+at),children:[B.jsx(Jt,{}),q.mode,B.jsx(kh,{})]}),x==="leg"+at&&B.jsx("div",{className:"dropdown methods "+(at>=3?"up":""),children:Mc.map((Wt,I)=>{const ht=lx[I];return B.jsxs("button",{onClick:()=>pt(at,{...q,mode:Wt}),children:[B.jsx(ht,{}),Wt,Wt===q.mode&&B.jsx(cl,{})]},Wt)})})]})}),B.jsxs("div",{className:"entry",children:[B.jsxs("div",{className:"pop handle","data-popup":!0,children:[B.jsx("button",{draggable:!0,"aria-label":"Move "+yt[0],title:"Drag or move stop",onClick:()=>k("move"+at),onDragStart:Wt=>{F.current=at,Wt.dataTransfer.setData("text/plain",String(at))},onDragEnd:()=>F.current=-1,children:B.jsx(DE,{})}),x==="move"+at&&B.jsxs("div",{className:"dropdown "+(at>=3?"up":""),children:[B.jsxs("button",{disabled:!at,onClick:()=>ot(at,at-1),children:[B.jsx(eE,{}),"Move up"]}),B.jsxs("button",{disabled:at===o.length-1,onClick:()=>ot(at,at+1),children:[B.jsx(JM,{}),"Move down"]})]})]}),B.jsxs("button",{className:"place",onClick:()=>ct(at),children:[B.jsx(Qx,{p:yt},yt[1]),B.jsxs("div",{children:[B.jsxs("strong",{children:[yt[0],yt[5]?" · "+yt[5]:""]}),B.jsx("span",{children:zp(yt[1])})]})]}),B.jsxs("label",{className:"date",title:"Edit arrival date",children:[B.jsx(oE,{}),_x(q.date)||"Date",B.jsx("input",{type:"date",value:q.date,"aria-label":yt[0]+" date",onClick:Wt=>{try{Wt.currentTarget.showPicker()}catch{}},onChange:Wt=>pt(at,{...q,date:Wt.target.value})})]}),B.jsx("button",{className:"icon remove","aria-label":"Remove "+yt[0],onClick:()=>n(o.filter((Wt,I)=>at!==I)),children:B.jsx(gx,{})})]})]},at)})}),B.jsxs("button",{className:"add",disabled:o.length>=fl,onClick:()=>ct(o.length),children:[B.jsx(px,{}),o.length>=fl?"120 stop limit":"Add stop"]})]})}),B.jsxs("div",{className:"foot",children:[ut,!j&&B.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),B.jsx(HC,{stops:o,config:a,setConfig:s,onReady:f,blocked:g==="export"})]}),g==="search"&&B.jsx(ul,{title:y===o.length?"Add stop":"Edit stop",close:Y,children:B.jsx(VC,{ready:d,stop:o[y],choose:q=>{const at=y===o.length;pt(y,q),Y(),at&&requestAnimationFrame(()=>P.current?.scrollTo({top:P.current.scrollHeight,behavior:"smooth"}))}})}),(g==="ai"||g==="text")&&B.jsxs(ul,{title:g==="ai"?"Get AI prompt":"Your itinerary as text",close:Y,children:[B.jsx("p",{children:g==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),B.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:q=>q.currentTarget.select(),value:g==="ai"?dv:Wu(o)}),B.jsxs("div",{className:"buttons",children:[B.jsx("button",{className:"secondary",onClick:()=>{g==="text"&&v(Wu(o)),R(!0),Y(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),B.jsxs("button",{className:"primary",onClick:()=>H(g==="ai"?dv:Wu(o)),children:[D?B.jsx(cl,{}):B.jsx(SE,{}),D||(g==="ai"?"Copy prompt":"Copy text")]})]})]}),g==="help"&&B.jsxs(ul,{title:"How it works",close:Y,children:[B.jsx("h3",{children:"1. Build your route"}),B.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them."}),B.jsx("h3",{children:"2. Preview your journey"}),B.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel."}),B.jsx("h3",{children:"3. Download your video"}),B.jsx("p",{children:"Choose a format and duration, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),B.jsxs("p",{className:"privacy",children:[B.jsx(e1,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),B.jsxs("small",{children:["Imagery by NASA Earth Observatory. Locations from"," ",B.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",B.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),B.jsx("button",{className:"primary wide",onClick:Y,children:"Got it"})]}),(g==="clear"||g==="reset")&&B.jsxs(ul,{title:g==="clear"?"Clear itinerary?":"Restore example?",close:Y,children:[B.jsx("p",{children:"This will replace all stops and any text you have pasted."}),B.jsxs("div",{className:"buttons",children:[B.jsx("button",{className:"secondary",onClick:Y,children:"Cancel"}),B.jsx("button",{className:"primary",onClick:()=>nt(g==="clear"?[]:Rc),children:g==="clear"?"Clear itinerary":"Restore example"})]})]}),g==="export"&&u&&B.jsx(kC,{renderer:u,config:a,stops:o,close:Y})]})}qM.createRoot(document.getElementById("root")).render(B.jsx(XC,{}));export{NC as a,OC as i};
