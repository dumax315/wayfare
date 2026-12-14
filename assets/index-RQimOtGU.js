(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();const u1="modulepreload",f1=function(o,e){return new URL(o,e).href},__={},d1=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(v){return Promise.all(v.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");l=m(i.map(v=>{if(v=f1(v,s),v in __)return;__[v]=!0;const p=v.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let E=d.length-1;E>=0;E--){const R=d[E];if(R.href===v&&(!p||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${y}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":u1,p||(S.as="script"),S.crossOrigin="",S.href=v,g&&S.setAttribute("nonce",g),document.head.appendChild(S),p)return new Promise((E,R)=>{S.addEventListener("load",E),S.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${v}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return l.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var mh={exports:{}},al={};var x_;function h1(){if(x_)return al;x_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return al.Fragment=e,al.jsx=i,al.jsxs=i,al}var y_;function p1(){return y_||(y_=1,mh.exports=h1()),mh.exports}var O=p1(),gh={exports:{}},de={};var S_;function m1(){if(S_)return de;S_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(P){return P===null||typeof P!="object"?null:(P=S&&P[S]||P["@@iterator"],typeof P=="function"?P:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function L(P,ut,k){this.props=P,this.context=ut,this.refs=x,this.updater=k||R}L.prototype.isReactComponent={},L.prototype.setState=function(P,ut){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,ut,"setState")},L.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function C(){}C.prototype=L.prototype;function A(P,ut,k){this.props=P,this.context=ut,this.refs=x,this.updater=k||R}var z=A.prototype=new C;z.constructor=A,M(z,L.prototype),z.isPureReactComponent=!0;var B=Array.isArray;function F(){}var q={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function D(P,ut,k){var nt=k.ref;return{$$typeof:o,type:P,key:ut,ref:nt!==void 0?nt:null,props:k}}function V(P,ut){return D(P.type,ut,P.props)}function et(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function ot(P){var ut={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(k){return ut[k]})}var ct=/\/+/g;function rt(P,ut){return typeof P=="object"&&P!==null&&P.key!=null?ot(""+P.key):ut.toString(36)}function j(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(ut){P.status==="pending"&&(P.status="fulfilled",P.value=ut)},function(ut){P.status==="pending"&&(P.status="rejected",P.reason=ut)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function ft(P,ut,k,nt,Et){var Ut=typeof P;(Ut==="undefined"||Ut==="boolean")&&(P=null);var Ct=!1;if(P===null)Ct=!0;else switch(Ut){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(P.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=P._init,ft(Ct(P._payload),ut,k,nt,Et)}}if(Ct)return Et=Et(P),Ct=nt===""?"."+rt(P,0):nt,B(Et)?(k="",Ct!=null&&(k=Ct.replace(ct,"$&/")+"/"),ft(Et,ut,k,"",function(H){return H})):Et!=null&&(et(Et)&&(Et=V(Et,k+(Et.key==null||P&&P.key===Et.key?"":(""+Et.key).replace(ct,"$&/")+"/")+Ct)),ut.push(Et)),1;Ct=0;var St=nt===""?".":nt+":";if(B(P))for(var Xt=0;Xt<P.length;Xt++)nt=P[Xt],Ut=St+rt(nt,Xt),Ct+=ft(nt,ut,k,Ut,Et);else if(Xt=E(P),typeof Xt=="function")for(P=Xt.call(P),Xt=0;!(nt=P.next()).done;)nt=nt.value,Ut=St+rt(nt,Xt++),Ct+=ft(nt,ut,k,Ut,Et);else if(Ut==="object"){if(typeof P.then=="function")return ft(j(P),ut,k,nt,Et);throw ut=String(P),Error("Objects are not valid as a React child (found: "+(ut==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":ut)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(P,ut,k){if(P==null)return P;var nt=[],Et=0;return ft(P,nt,"","",function(Ut){return ut.call(k,Ut,Et++)}),nt}function xt(P){if(P._status===-1){var ut=P._result,k=ut();k.then(function(nt){(P._status===0||P._status===-1)&&(P._status=1,P._result=nt,k.status===void 0&&(k.status="fulfilled",k.value=nt))},function(nt){(P._status===0||P._status===-1)&&(P._status=2,P._result=nt,k.status===void 0&&(k.status="rejected",k.reason=nt))}),P._status===-1&&(P._status=0,P._result=k)}if(P._status===1)return P._result.default;throw P._result}var G=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ut=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(ut))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)};function pt(P){var ut=q.T,k={};k.types=ut!==null?ut.types:null,q.T=k;try{var nt=P(),Et=q.S;Et!==null&&Et(k,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(F,G)}catch(Ut){G(Ut)}finally{ut!==null&&k.types!==null&&(ut.types=k.types),q.T=ut}}function Tt(P){var ut=q.T;if(ut!==null){var k=ut.types;k===null?ut.types=[P]:k.indexOf(P)===-1&&k.push(P)}else pt(Tt.bind(null,P))}var ce={map:Z,forEach:function(P,ut,k){Z(P,function(){ut.apply(this,arguments)},k)},count:function(P){var ut=0;return Z(P,function(){ut++}),ut},toArray:function(P){return Z(P,function(ut){return ut})||[]},only:function(P){if(!et(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return de.Activity=p,de.Children=ce,de.Component=L,de.Fragment=i,de.Profiler=l,de.PureComponent=A,de.StrictMode=s,de.Suspense=g,de.ViewTransition=y,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,de.__COMPILER_RUNTIME={__proto__:null,c:function(P){return q.H.useMemoCache(P)}},de.addTransitionType=Tt,de.cache=function(P){return function(){return P.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(P,ut,k){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var nt=M({},P.props),Et=P.key;if(ut!=null)for(Ut in ut.key!==void 0&&(Et=""+ut.key),ut)!U.call(ut,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ut.ref===void 0||(nt[Ut]=ut[Ut]);var Ut=arguments.length-2;if(Ut===1)nt.children=k;else if(1<Ut){for(var Ct=Array(Ut),St=0;St<Ut;St++)Ct[St]=arguments[St+2];nt.children=Ct}return D(P.type,Et,nt)},de.createContext=function(P){return P={$$typeof:d,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:f,_context:P},P},de.createElement=function(P,ut,k){var nt,Et={},Ut=null;if(ut!=null)for(nt in ut.key!==void 0&&(Ut=""+ut.key),ut)U.call(ut,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(Et[nt]=ut[nt]);var Ct=arguments.length-2;if(Ct===1)Et.children=k;else if(1<Ct){for(var St=Array(Ct),Xt=0;Xt<Ct;Xt++)St[Xt]=arguments[Xt+2];Et.children=St}if(P&&P.defaultProps)for(nt in Ct=P.defaultProps,Ct)Et[nt]===void 0&&(Et[nt]=Ct[nt]);return D(P,Ut,Et)},de.createRef=function(){return{current:null}},de.forwardRef=function(P){return{$$typeof:h,render:P}},de.isValidElement=et,de.lazy=function(P){return{$$typeof:v,_payload:{_status:-1,_result:P},_init:xt}},de.memo=function(P,ut){return{$$typeof:m,type:P,compare:ut===void 0?null:ut}},de.startTransition=pt,de.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},de.use=function(P){return q.H.use(P)},de.useActionState=function(P,ut,k){return q.H.useActionState(P,ut,k)},de.useCallback=function(P,ut){return q.H.useCallback(P,ut)},de.useContext=function(P){return q.H.useContext(P)},de.useDebugValue=function(){},de.useDeferredValue=function(P,ut){return q.H.useDeferredValue(P,ut)},de.useEffect=function(P,ut){return q.H.useEffect(P,ut)},de.useEffectEvent=function(P){return q.H.useEffectEvent(P)},de.useId=function(){return q.H.useId()},de.useImperativeHandle=function(P,ut,k){return q.H.useImperativeHandle(P,ut,k)},de.useInsertionEffect=function(P,ut){return q.H.useInsertionEffect(P,ut)},de.useLayoutEffect=function(P,ut){return q.H.useLayoutEffect(P,ut)},de.useMemo=function(P,ut){return q.H.useMemo(P,ut)},de.useOptimistic=function(P,ut){return q.H.useOptimistic(P,ut)},de.useReducer=function(P,ut,k){return q.H.useReducer(P,ut,k)},de.useRef=function(P){return q.H.useRef(P)},de.useState=function(P){return q.H.useState(P)},de.useSyncExternalStore=function(P,ut,k){return q.H.useSyncExternalStore(P,ut,k)},de.useTransition=function(){return q.H.useTransition()},de.version="19.3.1",de}var M_;function Jp(){return M_||(M_=1,gh.exports=m1()),gh.exports}var Jt=Jp(),vh={exports:{}},rl={},_h={exports:{}},xh={};var E_;function g1(){return E_||(E_=1,(function(o){function e(j,ft){var Z=j.length;j.push(ft);t:for(;0<Z;){var xt=Z-1>>>1,G=j[xt];if(0<l(G,ft))j[xt]=ft,j[Z]=G,Z=xt;else break t}}function i(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var ft=j[0],Z=j.pop();if(Z!==ft){j[0]=Z;t:for(var xt=0,G=j.length,pt=G>>>1;xt<pt;){var Tt=2*(xt+1)-1,ce=j[Tt],P=Tt+1,ut=j[P];if(0>l(ce,Z))P<G&&0>l(ut,ce)?(j[xt]=ut,j[P]=Z,xt=P):(j[xt]=ce,j[Tt]=Z,xt=Tt);else if(P<G&&0>l(ut,Z))j[xt]=ut,j[P]=Z,xt=P;else break t}}return ft}function l(j,ft){var Z=j.sortIndex-ft.sortIndex;return Z!==0?Z:j.id-ft.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],v=1,p=null,y=3,S=!1,E=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function A(j){for(var ft=i(m);ft!==null;){if(ft.callback===null)s(m);else if(ft.startTime<=j)s(m),ft.sortIndex=ft.expirationTime,e(g,ft);else break;ft=i(m)}}function z(j){if(R=!1,A(j),!E)if(i(g)!==null)E=!0,B||(B=!0,et());else{var ft=i(m);ft!==null&&rt(z,ft.startTime-j)}}var B=!1,F=-1,q=5,U=-1;function D(){return M?!0:!(o.unstable_now()-U<q)}function V(){if(M=!1,B){var j=o.unstable_now();U=j;var ft=!0;try{t:{E=!1,R&&(R=!1,L(F),F=-1),S=!0;var Z=y;try{e:{for(A(j),p=i(g);p!==null&&!(p.expirationTime>j&&D());){var xt=p.callback;if(typeof xt=="function"){p.callback=null,y=p.priorityLevel;var G=xt(p.expirationTime<=j);if(j=o.unstable_now(),typeof G=="function"){p.callback=G,A(j),ft=!0;break e}p===i(g)&&s(g),A(j)}else s(g);p=i(g)}if(p!==null)ft=!0;else{var pt=i(m);pt!==null&&rt(z,pt.startTime-j),ft=!1}}break t}finally{p=null,y=Z,S=!1}ft=void 0}}finally{ft?et():B=!1}}}var et;if(typeof C=="function")et=function(){C(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,ct=ot.port2;ot.port1.onmessage=V,et=function(){ct.postMessage(null)}}else et=function(){x(V,0)};function rt(j,ft){F=x(function(){j(o.unstable_now())},ft)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(j){switch(y){case 1:case 2:case 3:var ft=3;break;default:ft=y}var Z=y;y=ft;try{return j()}finally{y=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,ft){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=y;y=j;try{return ft()}finally{y=Z}},o.unstable_scheduleCallback=function(j,ft,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,j){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=Z+G,j={id:v++,callback:ft,priorityLevel:j,startTime:Z,expirationTime:G,sortIndex:-1},Z>xt?(j.sortIndex=Z,e(m,j),i(g)===null&&j===i(m)&&(R?(L(F),F=-1):R=!0,rt(z,Z-xt))):(j.sortIndex=G,e(g,j),E||S||(E=!0,B||(B=!0,et()))),j},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(j){var ft=y;return function(){var Z=y;y=ft;try{return j.apply(this,arguments)}finally{y=Z}}}})(xh)),xh}var T_;function v1(){return T_||(T_=1,_h.exports=g1()),_h.exports}var yh={exports:{}},wn={};var b_;function _1(){if(b_)return wn;b_=1;var o=Jp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:v,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,y)},wn.flushSync=function(v){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:R}):y==="script"&&s.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},wn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(v,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,p){return v(p)},wn.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var A_;function x1(){if(A_)return yh.exports;A_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),yh.exports=_1(),yh.exports}var R_;function y1(){if(R_)return rl;R_=1;var o=v1(),e=Jp(),i=x1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===r)return g(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var _=!1,b=c.child;b;){if(b===a){_=!0,a=c,r=u;break}if(b===r){_=!0,r=c,a=u;break}b=b.sibling}if(!_){for(b=u.child;b;){if(b===a){_=!0,a=u,r=c;break}if(b===r){_=!0,r=u,a=c;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,L=null;function C(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function A(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var F=Object.assign,q=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),ft=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),Tt=Symbol.for("react.legacy_hidden"),ce=Symbol.for("react.memo_cache_sentinel"),P=Symbol.for("react.view_transition"),ut=Symbol.for("react.recoverable"),k=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=k&&t[k]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ot:return"Profiler";case et:return"StrictMode";case ft:return"Suspense";case Z:return"SuspenseList";case pt:return"Activity";case P:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case rt:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Ut(t.type)||"Memo";case G:n=t._payload,t=t._init;try{return Ut(t(n))}catch{}}return null}var Ct=Array.isArray,St=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},De=[],ee=-1;function $t(t){return{current:t}}function Pt(t){0>ee||(t.current=De[ee],De[ee]=null,ee--)}function oe(t,n){ee++,De[ee]=t.current,t.current=n}var Vt=$t(null),Ot=$t(null),se=$t(null),fe=$t(null);function N(t,n){switch(oe(se,n),oe(Ot,t),oe(Vt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Rv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Rv(n),t=Cv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(Vt),oe(Vt,t)}function T(){Pt(Vt),Pt(Ot),Pt(se)}function $(t){var n=t.memoizedState;n!==null&&(Ps._currentValue=n.memoizedState,oe(fe,t)),n=Vt.current;var a=Cv(n,t.type);n!==a&&(oe(Ot,t),oe(Vt,a))}function gt(t){Ot.current===t&&(Pt(Vt),Pt(Ot)),fe.current===t&&(Pt(fe),Ps._currentValue=H)}var Mt,mt;function Bt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+mt}var Dt=!1;function Wt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(It){var W=It}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(It){W=It}_t=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(It){W=It}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(It){if(It&&W&&typeof It.stack=="string")return[It.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],b=u[1];if(_&&b){var I=_.split(`
`),Q=b.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===Q.length)for(r=I.length-1,c=Q.length-1;1<=r&&0<=c&&I[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==Q[c]){var st=`
`+I[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function te(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Wt(t.type,!1);case 11:return Wt(t.type.render,!1);case 1:return Wt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=te(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Nt=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,jt=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,pe=o.unstable_requestPaint,Y=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,he=o.log,Xe=o.unstable_setDisableYieldValue,be=null,en=null;function pn(t){if(typeof he=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(be,t)}catch{}}var Dn=Math.clz32?Math.clz32:Ul,Ji=Math.log,po=Math.LN2;function Ul(t){return t>>>=0,t===0?32:31-(Ji(t)/po|0)|0}var dr=256,$i=262144,hr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?c=li(r):(_&=b,_!==0?c=li(_):a||(a=b&~t,a!==0&&(c=li(a))))):(b=r&~u,b!==0?c=li(b):_!==0?c=li(_):a||(a=r&~t,a!==0&&(c=li(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Nl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),c=1<<r;n|=t[r],a&=~c}return n}function Vu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),t}function mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function mr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ku(t,n,a,r,c,u){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=_&~a;0<a;){var st=31-Dn(a),_t=1<<st;b[st]=0,I[st]=-1;var W=Q[st];if(W!==null)for(Q[st]=null,st=0;st<W.length;st++){var at=W[st];at!==null&&(at.lane&=-536870913)}a&=~_t}r!==0&&w(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function dt(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=Xt.p;return t!==0?t:(t=window.event,t===void 0?32:f_(t.type))}function Ht(t,n){var a=Xt.p;try{return Xt.p=t,n()}finally{Xt.p=a}}var kt=Math.random().toString(36).slice(2),Lt="__reactFiber$"+kt,Zt="__reactProps$"+kt,le="__reactContainer$"+kt,ae="__reactEvents$"+kt,Me="__reactListeners$"+kt,Be="__reactHandles$"+kt,$e="__reactResources$"+kt,ze="__reactMarker$"+kt,Ue="__reactLoad$"+kt;function re(t){delete t[Lt],delete t[Zt],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Lt])return n;for(var a=t.parentNode;a;){if(n=a[le]||a[Lt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=jv(t);t!==null;){if(a=t[Lt])return a;t=jv(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[Lt]||t[le]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function ba(t){t[Ue]=void 0}var Ze=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$r={},zi={};function wy(t){return Nt.call(zi,t)?!0:Nt.call($r,t)?!1:Un.test(t)?zi[t]=!0:($r[t]=!0,!1)}var Le=!1;function hm(){var t=Le;return Le=!1,t}function Ol(t,n,a){if(wy(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function pm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Dy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xu(t){if(!t._valueTracker){var n=pm(t)?"checked":"value";t._valueTracker=Dy(t,n,""+t[n])}}function mm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=pm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Uy=/[\n"\\]/g;function ci(t){return t.replace(Uy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ju(t,n,a,r,c,u,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?qu(t,Kn(t.value)):qu(t,Kn(n)):a!=null?qu(t,Kn(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Kn(b):t.removeAttribute("name")}function gm(t,n,a,r,c,u,_,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Xu(t);return}a=a!=null?""+Kn(a):"",n=n!=null?""+Kn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Xu(t)}function qu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ts(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function vm(t,n,a){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kn(a):""}function _m(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Xu(t)}function es(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ny=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ny.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function ym(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(xm(t,c,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&xm(t,u,n[u])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ly=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Oy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(t){return Oy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var Wu=null;function Zu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ns=null,is=null;function Sm(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[Zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ju(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Zt]||null;if(!c)throw Error(s(90));ju(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&mm(r)}break t;case"textarea":vm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ts(t,!!a.multiple,n,!1)}}}var Ku=!1;function Mm(t,n,a){if(Ku)return t(n,a);Ku=!0;try{var r=t(n);return r}finally{if(Ku=!1,(ns!==null||is!==null)&&(Pc(),ns&&(n=ns,t=is,is=ns=null,Sm(n),t)))for(n=0;n<t.length;n++)Sm(t[n])}}function go(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Zt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qu=!1;if(ea)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Qu=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Qu=!1}var Aa=null,Ju=null,Il=null;function Em(){if(Il)return Il;var t,n=Ju,a=n.length,r,c="value"in Aa?Aa.value:Aa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[u-r];r++);return Il=c.slice(t,1<r?1-r:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function Tm(){return!1}function In(t){function n(a,r,c,u,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:Tm,this.isPropagationStopped=Tm,this}return F(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=In(Ra),_o=F({},Ra,{view:0,detail:0}),zy=In(_o),$u,tf,xo,Gl=F({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?($u=t.screenX-xo.screenX,tf=t.screenY-xo.screenY):tf=$u=0,xo=t),$u)},movementY:function(t){return"movementY"in t?t.movementY:tf}}),bm=In(Gl),Py=F({},Gl,{dataTransfer:0}),Iy=In(Py),By=F({},_o,{relatedTarget:0}),ef=In(By),Fy=F({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),Hy=In(Fy),Gy=F({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Vy=In(Gy),ky=F({},Ra,{data:0}),Am=In(ky),Xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=qy[t])?!!n[t]:!1}function nf(){return Yy}var Wy=F({},_o,{key:function(t){if(t.key){var n=Xy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Zy=In(Wy),Ky=F({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rm=In(Ky),Qy=F({},Ra,{submitter:0}),Jy=In(Qy),$y=F({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nf}),tS=In($y),eS=F({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),nS=In(eS),iS=F({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),aS=In(iS),rS=F({},Ra,{newState:0,oldState:0,source:0}),sS=In(rS),oS=[9,13,27,32],af=ea&&"CompositionEvent"in window,yo=null;ea&&"documentMode"in document&&(yo=document.documentMode);var lS=ea&&"TextEvent"in window&&!yo,Cm=ea&&(!af||yo&&8<yo&&11>=yo),wm=" ",Dm=!1;function Um(t,n){switch(t){case"keyup":return oS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function cS(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(Dm=!0,wm);case"textInput":return t=n.data,t===wm&&Dm?null:t;default:return null}}function uS(t,n){if(as)return t==="compositionend"||!af&&Um(t,n)?(t=Em(),Il=Ju=Aa=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Cm&&n.locale!=="ko"?null:n.data;default:return null}}var fS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!fS[t.type]:n==="textarea"}function Om(t,n,a,r){ns?is?is.push(r):is=[r]:ns=r,n=Vc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var So=null,Mo=null;function dS(t){Sv(t,0)}function Vl(t){var n=mn(t);if(mm(n))return t}function zm(t,n){if(t==="change")return n}var Pm=!1;if(ea){var rf;if(ea){var sf="oninput"in document;if(!sf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),sf=typeof Im.oninput=="function"}rf=sf}else rf=!1;Pm=rf&&(!document.documentMode||9<document.documentMode)}function Bm(){So&&(So.detachEvent("onpropertychange",Fm),Mo=So=null)}function Fm(t){if(t.propertyName==="value"&&Vl(Mo)){var n=[];Om(n,Mo,t,Zu(t)),Mm(dS,n)}}function hS(t,n,a){t==="focusin"?(Bm(),So=n,Mo=a,So.attachEvent("onpropertychange",Fm)):t==="focusout"&&Bm()}function pS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vl(Mo)}function mS(t,n){if(t==="click")return Vl(n)}function gS(t,n){if(t==="input"||t==="change")return Vl(n)}function vS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:vS;function Eo(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Nt.call(n,c)||!Qn(t[c],n[c]))return!1}return!0}function of(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gm(t,n){var a=Hm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Hm(a)}}function Vm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Vm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function km(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=of(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=of(t.document)}return n}function lf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var _S=ea&&"documentMode"in document&&11>=document.documentMode,rs=null,cf=null,To=null,uf=!1;function Xm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||rs==null||rs!==of(r)||(r=rs,"selectionStart"in r&&lf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),To&&Eo(To,r)||(To=r,r=Vc(cf,"onSelect"),0<r.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=rs)))}function gr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ss={animationend:gr("Animation","AnimationEnd"),animationiteration:gr("Animation","AnimationIteration"),animationstart:gr("Animation","AnimationStart"),transitionrun:gr("Transition","TransitionRun"),transitionstart:gr("Transition","TransitionStart"),transitioncancel:gr("Transition","TransitionCancel"),transitionend:gr("Transition","TransitionEnd")},ff={},jm={};ea&&(jm=document.createElement("div").style,"AnimationEvent"in window||(delete ss.animationend.animation,delete ss.animationiteration.animation,delete ss.animationstart.animation),"TransitionEvent"in window||delete ss.transitionend.transition);function vr(t){if(ff[t])return ff[t];if(!ss[t])return t;var n=ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in jm)return ff[t]=n[a];return t}var qm=vr("animationend"),Ym=vr("animationiteration"),Wm=vr("animationstart"),xS=vr("transitionrun"),yS=vr("transitionstart"),SS=vr("transitioncancel"),Zm=vr("transitionend"),Km=new Map,df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");df.push("scrollEnd");function yi(t,n){Km.set(t,n),ln(n,[t])}var MS=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var a=MS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Qm(t){if(t==null||typeof t=="string")return t;var n=null,a=As;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ia(t,n){return t=Qm(t),n=Qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],os=0,hf=0;function Xl(){for(var t=os,n=hf=os=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}u!==0&&Jm(a,c,u)}}function jl(t,n,a,r){ui[os++]=t,ui[os++]=n,ui[os++]=a,ui[os++]=r,hf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function pf(t,n,a,r){return jl(t,n,a,r),ql(t)}function _r(t,n){return jl(t,null,null,n),ql(t)}function Jm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Dn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function ql(t){if(50<qo)throw qo=0,zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ls={};function ES(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,r){return new ES(t,n,a,r)}function mf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function $m(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Yl(t,n,a,r,c,u){var _=0;if(r=t,typeof r=="function")mf(r)&&(_=1);else if(typeof r=="string")_=QM(t,a,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case pt:return t=Vn(31,a,n,c),t.elementType=pt,t.lanes=u,t;case V:return xr(a.children,c,u,n);case et:_=8,c|=24;break;case ot:return t=Vn(12,a,n,c|2),t.elementType=ot,t.lanes=u,t;case ft:return t=Vn(13,a,n,c),t.elementType=ft,t.lanes=u,t;case Z:return t=Vn(19,a,n,c),t.elementType=Z,t.lanes=u,t;case Tt:case P:return t=c|32,t=Vn(30,a,n,t),t.elementType=P,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case rt:_=10;break t;case ct:_=9;break t;case j:_=11;break t;case xt:_=14;break t;case G:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function xr(t,n,a,r){return t=Vn(7,t,r,n),t.lanes=a,t}function gf(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function tg(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function vf(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var eg=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=eg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},eg.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var cs=[],us=0,Wl=null,bo=0,di=[],hi=0,Ca=null,Ii=1,Bi="";function ra(t,n){cs[us++]=bo,cs[us++]=Wl,Wl=t,bo=n}function ng(t,n,a){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ca=t;var r=Ii;t=Bi;var c=32-Dn(r)-1;r&=~(1<<c),a+=1;var u=32-Dn(n)+c;if(30<u){var _=c-c%5;u=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Ii=1<<32-Dn(n)+c|a<<c|r,Bi=u+t}else Ii=1<<u|a<<c|r,Bi=t}function Zl(t){t.return!==null&&(ra(t,1),ng(t,1,0))}function _f(t){for(;t===Wl;)Wl=cs[--us],cs[us]=null,bo=cs[--us],cs[us]=null;for(;t===Ca;)Ca=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function ig(t,n){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ii=n.id,Bi=n.overflow,Ca=t}var yn=null,Ke=null,Se=!1,wa=null,pi=!1,xf=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(fi(n,t)),xf}function ag(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Lt]=t,n[Zt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<Wo.length;a++)Te(Wo[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),gm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),_m(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||bv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Da(t,!0)}function Kl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function fs(t){if(t!==yn)return!1;if(!Se)return Kl(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Da(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Xv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Xv(t)}else n===27?(n=Ke,qa(t.type)?(t=ah,ah=null,Ke=t):Ke=n):Ke=yn?gi(t.stateNode.nextSibling):null;return!0}function yr(){Ke=yn=null,Se=!1}function yf(){var t=wa;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),wa=null),t}function Ao(t){wa===null?wa=[t]:wa.push(t)}var Sf=$t(null),Sr=null,sa=null;function Ua(t,n,a){oe(Sf,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=Sf.current,Pt(Sf)}function Ql(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Mf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var _=c.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=c;for(var I=0;I<n.length;I++)if(b.context===n[I]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),Ql(u.return,a,t),r||(_=null);break t}u=b.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,u=_.alternate,u!==null&&(u.lanes|=a),Ql(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),Ql(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Mr(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=c.type;Qn(c.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(c===fe.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Ps):t=[Ps])}c=c.return}return t!==null&&Mf(n,t,a,r),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Er(t){Sr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return rg(Sr,t)}function $l(t,n){return Sr===null&&Er(t),rg(t,n)}function rg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(s(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var TS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},bS=o.unstable_scheduleCallback,AS=o.unstable_NormalPriority,cn={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new TS,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&bS(AS,function(){t.controller.abort()})}function sg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Co=null;function RS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var wo=null,Tf=0,Tr=0,ds=null;function CS(t,n){if(wo===null){var a=wo=[];Tf=0,Tr=Hd(),ds={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Tf++,n.then(og,og),n}function og(){if(--Tf===0&&(Co=null,wo!==null)){ds!==null&&(ds.status="fulfilled");var t=wo;wo=null,Tr=0,ds=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function wS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var lg=St.S;St.S=function(t,n){if(tv=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&CS(t,n),Co!==null)for(var a=Ds;a!==null;)sg(a,Co),a=a.next;if(a=t.types,a!==null){for(var r=Ds;r!==null;)sg(r,a),r=r.next;if(Tr!==0){r=Co,r===null&&(r=Co=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}lg!==null&&lg(t,n)};var br=$t(null);function bf(){var t=br.current;return t!==null?t:We.pooledCache}function tc(t,n){n===null?oe(br,br.current):oe(br,n.pool)}function cg(){var t=bf();return t===null?null:{parent:cn._currentValue,pool:t}}var hs=Error(s(460)),Af=Error(s(474)),ec=Error(s(542)),nc={then:function(){}};function ug(t){return t=t.status,t==="fulfilled"||t==="rejected"}function fg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t}throw Rr=n,hs}}function Ar(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rr=a,hs):a}}var Rr=null;function dg(){if(Rr===null)throw Error(s(459));var t=Rr;return Rr=null,t}function hg(t){if(t===hs||t===ec)throw Error(s(483))}var ps=null,Do=0;function ic(t){var n=Do;return Do+=1,ps===null&&(ps=[]),fg(ps,t,n)}function Na(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function pg(t){function n(K,X){if(t){var it=K.deletions;it===null?(K.deletions=[X],K.flags|=16):it.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function c(K,X){return K=aa(K,X),K.index=0,K.sibling=null,K}function u(K,X,it){return K.index=it,t?(it=K.alternate,it!==null?(it=it.index,it<X?(K.flags|=2,X):it):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,X,it,vt){return X===null||X.tag!==6?(X=gf(it,K.mode,vt),X.return=K,X):(X=c(X,it),X.return=K,X)}function I(K,X,it,vt){var qt=it.type;return qt===V?(K=st(K,X,it.props.children,vt,it.key),Na(K,it),K):X!==null&&(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===G&&Ar(qt)===X.type)?(X=c(X,it.props),Na(X,it),X.return=K,X):(X=Yl(it.type,it.key,it.props,null,K.mode,vt),Na(X,it),X.return=K,X)}function Q(K,X,it,vt){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=vf(it,K.mode,vt),X.return=K,X):(X=c(X,it.children||[]),X.return=K,X)}function st(K,X,it,vt,qt){return X===null||X.tag!==7?(X=xr(it,K.mode,vt,qt),X.return=K,X):(X=c(X,it),X.return=K,X)}function _t(K,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=gf(""+X,K.mode,it),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return it=Yl(X.type,X.key,X.props,null,K.mode,it),Na(it,X),it.return=K,it;case D:return X=vf(X,K.mode,it),X.return=K,X;case G:return X=Ar(X),_t(K,X,it)}if(Ct(X)||nt(X))return X=xr(X,K.mode,it,null),X.return=K,X;if(typeof X.then=="function")return _t(K,ic(X),it);if(X.$$typeof===rt)return _t(K,$l(K,X),it);ac(K,X)}return null}function W(K,X,it,vt){var qt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return qt!==null?null:b(K,X,""+it,vt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case U:return it.key===qt?I(K,X,it,vt):null;case D:return it.key===qt?Q(K,X,it,vt):null;case G:return it=Ar(it),W(K,X,it,vt)}if(Ct(it)||nt(it))return qt!==null?null:st(K,X,it,vt,null);if(typeof it.then=="function")return W(K,X,ic(it),vt);if(it.$$typeof===rt)return W(K,X,$l(K,it),vt);ac(K,it)}return null}function at(K,X,it,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return K=K.get(it)||null,b(X,K,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case U:return K=K.get(vt.key===null?it:vt.key)||null,I(X,K,vt,qt);case D:return K=K.get(vt.key===null?it:vt.key)||null,Q(X,K,vt,qt);case G:return vt=Ar(vt),at(K,X,it,vt,qt)}if(Ct(vt)||nt(vt))return K=K.get(it)||null,st(X,K,vt,qt,null);if(typeof vt.then=="function")return at(K,X,it,ic(vt),qt);if(vt.$$typeof===rt)return at(K,X,it,$l(X,vt),qt);ac(X,vt)}return null}function It(K,X,it,vt){for(var qt=null,Re=null,ie=X,ue=X=0,dn=null;ie!==null&&ue<it.length;ue++){ie.index>ue?(dn=ie,ie=null):dn=ie.sibling;var we=W(K,ie,it[ue],vt);if(we===null){ie===null&&(ie=dn);break}t&&ie&&we.alternate===null&&n(K,ie),X=u(we,X,ue),Re===null?qt=we:Re.sibling=we,Re=we,ie=dn}if(ue===it.length)return a(K,ie),Se&&ra(K,ue),qt;if(ie===null){for(;ue<it.length;ue++)ie=_t(K,it[ue],vt),ie!==null&&(X=u(ie,X,ue),Re===null?qt=ie:Re.sibling=ie,Re=ie);return Se&&ra(K,ue),qt}for(ie=r(ie);ue<it.length;ue++)dn=at(ie,K,ue,it[ue],vt),dn!==null&&(t&&(we=dn.alternate,we!==null&&ie.delete(we.key===null?ue:we.key)),X=u(dn,X,ue),Re===null?qt=dn:Re.sibling=dn,Re=dn);return t&&ie.forEach(function(Qa){return n(K,Qa)}),Se&&ra(K,ue),qt}function Kt(K,X,it,vt){if(it==null)throw Error(s(151));for(var qt=null,Re=null,ie=X,ue=X=0,dn=null,we=it.next();ie!==null&&!we.done;ue++,we=it.next()){ie.index>ue?(dn=ie,ie=null):dn=ie.sibling;var Qa=W(K,ie,we.value,vt);if(Qa===null){ie===null&&(ie=dn);break}t&&ie&&Qa.alternate===null&&n(K,ie),X=u(Qa,X,ue),Re===null?qt=Qa:Re.sibling=Qa,Re=Qa,ie=dn}if(we.done)return a(K,ie),Se&&ra(K,ue),qt;if(ie===null){for(;!we.done;ue++,we=it.next())we=_t(K,we.value,vt),we!==null&&(X=u(we,X,ue),Re===null?qt=we:Re.sibling=we,Re=we);return Se&&ra(K,ue),qt}for(ie=r(ie);!we.done;ue++,we=it.next())we=at(ie,K,ue,we.value,vt),we!==null&&(t&&(dn=we.alternate,dn!==null&&ie.delete(dn.key===null?ue:dn.key)),X=u(we,X,ue),Re===null?qt=we:Re.sibling=we,Re=we);return t&&ie.forEach(function(c1){return n(K,c1)}),Se&&ra(K,ue),qt}function ge(K,X,it,vt){if(typeof it=="object"&&it!==null&&it.type===V&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case U:t:{for(var qt=it.key;X!==null;){if(X.key===qt){if(qt=it.type,qt===V){if(X.tag===7){a(K,X.sibling),vt=c(X,it.props.children),Na(vt,it),vt.return=K,K=vt;break t}}else if(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===G&&Ar(qt)===X.type){a(K,X.sibling),vt=c(X,it.props),Na(vt,it),vt.return=K,K=vt;break t}a(K,X);break}else n(K,X);X=X.sibling}it.type===V?(vt=xr(it.props.children,K.mode,vt,it.key),Na(vt,it),vt.return=K,K=vt):(vt=Yl(it.type,it.key,it.props,null,K.mode,vt),Na(vt,it),vt.return=K,K=vt)}return _(K);case D:t:{for(qt=it.key;X!==null;){if(X.key===qt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(K,X.sibling),vt=c(X,it.children||[]),vt.return=K,K=vt;break t}else{a(K,X);break}else n(K,X);X=X.sibling}vt=vf(it,K.mode,vt),vt.return=K,K=vt}return _(K);case G:return it=Ar(it),ge(K,X,it,vt)}if(Ct(it))return It(K,X,it,vt);if(nt(it)){if(qt=nt(it),typeof qt!="function")throw Error(s(150));return it=qt.call(it),Kt(K,X,it,vt)}if(typeof it.then=="function")return ge(K,X,ic(it),vt);if(it.$$typeof===rt)return ge(K,X,$l(K,it),vt);ac(K,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(K,X.sibling),vt=c(X,it),vt.return=K,K=vt):(a(K,X),vt=gf(it,K.mode,vt),vt.return=K,K=vt),_(K)):a(K,X)}return function(K,X,it,vt){try{Do=0;var qt=ge(K,X,it,vt);return ps=null,qt}catch(ie){if(ie===hs||ie===ec)throw ie;var Re=Vn(29,ie,null,K.mode);return Re.lanes=vt,Re.return=K,Re}}}var Cr=pg(!0),mg=pg(!1),La=!1;function Rf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ql(t),Jm(t,null,a),n}return jl(t,r,n,a),ql(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function wf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=_:u=u.next=_,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Df=!1;function No(){if(Df){var t=ds;if(t!==null)throw t}}function Lo(t,n,a,r){Df=!1;var c=t.updateQueue;La=!1;var u=c.firstBaseUpdate,_=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var I=b,Q=I.next;I.next=null,_===null?u=Q:_.next=Q,_=I;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==_&&(b===null?st.firstBaseUpdate=Q:b.next=Q,st.lastBaseUpdate=I))}if(u!==null){var _t=c.baseState;_=0,st=Q=I=null,b=u;do{var W=b.lane&-536870913,at=W!==b.lane;if(at?(Ae&W)===W:(r&W)===W){W!==0&&W===Tr&&(Df=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=t,Kt=b;W=n;var ge=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){_t=It.call(ge,_t,W);break t}_t=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,W=typeof It=="function"?It.call(ge,_t,W):It,W==null)break t;_t=F({},_t,W);break t;case 2:La=!0}}W=b.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[W]:at.push(W))}else at={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Q=st=at,I=_t):st=st.next=at,_|=W;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;at=b,b=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);st===null&&(I=_t),c.baseState=I,c.firstBaseUpdate=Q,c.lastBaseUpdate=st,u===null&&(c.shared.lanes=0),Va|=_,t.lanes=_,t.memoizedState=_t}}function gg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function vg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)gg(a[t],n)}var Pa=$t(null),rc=$t(0);function _g(t,n){t=da,oe(rc,t),oe(Pa,n),da=t|n.baseLanes}function Uf(){oe(rc,da),oe(Pa,Pa.current)}function Nf(){da=rc.current,Pt(Pa),Pt(rc)}var bn=$t(null),Nn=null;function Ia(t){var n=t.alternate;oe(An,An.current&1),oe(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function Lf(t){oe(An,An.current),oe(bn,t),Nn===null&&(Nn=t)}function xg(t){t.tag===22?(oe(An,An.current),oe(bn,t),Nn===null&&(Nn=t)):Ba()}function Ba(){oe(An,An.current),oe(bn,bn.current)}function Jn(t){Pt(bn),Nn===t&&(Nn=null),Pt(An)}var An=$t(0);function Oo(t,n){oe(bn,bn.current),oe(An,n)}function Of(t){Pt(An),Pt(bn),Nn===t&&(Nn=null)}function sc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nh(a)||ih(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,me=null,je=null,un=null,oc=!1,ms=!1,wr=!1,lc=0,zo=0,gs=null,DS=0;function rn(){throw Error(s(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function Pf(t,n,a,r,c,u){return la=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=t===null||t.memoizedState===null?n0:i0,wr=!1,u=a(r,c),wr=!1,ms&&(u=Sg(n,a,r,c)),yg(t),u}function yg(t){St.H=mc;var n=je!==null&&je.next!==null;if(la=0,un=je=me=null,oc=!1,zo=0,gs=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Jl(t)&&(fn=!0))}function Sg(t,n,a,r){me=t;var c=0;do{if(ms&&(gs=null),zo=0,ms=!1,25<=c)throw Error(s(301));if(c+=1,un=je=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}St.H=BS,u=n(a,r)}while(ms);return u}function US(){var t=St.H,n=t.useState()[0];return n=typeof n.then=="function"?Po(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(me.flags|=1024),n}function If(){var t=lc!==0;return lc=0,t}function Bf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ff(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}la=0,un=je=me=null,ms=!1,zo=lc=0,gs=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?me.memoizedState=un=t:un=un.next=t,un}function on(){if(je===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=un===null?me.memoizedState:un.next;if(n!==null)un=n,je=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},un===null?me.memoizedState=un=t:un=un.next=t}return un}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(t){var n=zo;return zo+=1,gs===null&&(gs=[]),t=fg(gs,t,n),n=me,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?n0:i0),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Po(t);if(t.$$typeof===ut)return;if(t.$$typeof===rt)return Tn(t)}throw Error(s(438,String(t)))}function Hf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ce;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=on();return Gf(n,je,t)}function Gf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var _=c.next;c.next=u.next,u.next=_}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var b=_=null,I=null,Q=n,st=!1;do{var _t=Q.lane&-536870913;if(_t!==Q.lane?(Ae&_t)===_t:(la&_t)===_t){var W=Q.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),_t===Tr&&(st=!0);else if((la&W)===W){Q=Q.next,W===Tr&&(st=!0);continue}else _t={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=_t,_=u):I=I.next=_t,me.lanes|=W,Va|=W;_t=Q.action,wr&&a(u,_t),u=Q.hasEagerState?Q.eagerState:a(u,_t)}else W={lane:_t,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=W,_=u):I=I.next=W,me.lanes|=_t,Va|=_t;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?_=u:I.next=b,!Qn(u,t.memoizedState)&&(fn=!0,st&&(a=ds,a!==null)))throw a;t.memoizedState=u,t.baseState=_,t.baseQueue=I,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Vf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do u=t(u,_.action),_=_.next;while(_!==c);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function Mg(t,n,a){var r=me,c=on(),u=Se;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Qn((je||c).memoizedState,a);if(_&&(c.memoizedState=a,fn=!0),c=c.queue,jf(bg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,vs(t?9:8,{destroy:void 0},Tg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));u||(la&127)!==0||Eg(r,n,a)}return a}function Eg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=cc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Tg(t,n,a,r){n.value=a,n.getSnapshot=r,Ag(n)&&Rg(t)}function bg(t,n,a){return a(function(){Ag(n)&&Rg(t)})}function Ag(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function Rg(t){var n=_r(t,2);n!==null&&qn(n,t,2)}function kf(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),wr){pn(!0);try{a()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function Cg(t,n,a,r){return t.baseState=a,Gf(t,je,typeof r=="function"?r:ca)}function NS(t,n,a,r,c){if(pc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};St.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,wg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function wg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=St.T,_={};_.types=u!==null?u.types:null,St.T=_;try{var b=a(c,r),I=St.S;I!==null&&I(_,b),Dg(t,n,b)}catch(Q){Xf(t,n,Q)}finally{u!==null&&_.types!==null&&(u.types=_.types),St.T=u}}else try{u=a(c,r),Dg(t,n,u)}catch(Q){Xf(t,n,Q)}}function Dg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ug(t,n,r)},function(r){return Xf(t,n,r)}):Ug(t,n,a)}function Ug(t,n,a){n.status="fulfilled",n.value=a,Ng(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,wg(t,a)))}function Xf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Ng(n),n=n.next;while(n!==r)}t.action=null}function Ng(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Lg(t,n){return n}function Og(t,n){if(Se){var a=We.formState;if(a!==null){t:{var r=me;if(Se){if(Ke){e:{for(var c=Ke,u=pi;c.nodeType!==8;){if(!u){c=null;break e}if(c=gi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Ke=gi(c.nextSibling),r=c.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lg,lastRenderedState:n},a.queue=r,a=$g.bind(null,me,r),r.dispatch=a,r=kf(!1),u=Kf.bind(null,me,!1,r.queue),r=Bn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=NS.bind(null,me,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function zg(t){var n=on();return Pg(n,je,t)}function Pg(t,n,a){if(n=Gf(t,n,Lg)[0],t=fc(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Po(n)}catch(_){throw _===hs?ec:_}else r=n;n=on();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(me.flags|=2048,vs(9,{destroy:void 0},LS.bind(null,c,a),null)),[r,u,t]}function LS(t,n){t.action=n}function Ig(t){var n=on(),a=je;if(a!==null)return Pg(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function vs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=cc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Bg(){return on().memoizedState}function dc(t,n,a,r){var c=Bn();me.flags|=t,c.memoizedState=vs(1|n,{destroy:void 0},a,r===void 0?null:r)}function hc(t,n,a,r){var c=on();r=r===void 0?null:r;var u=c.memoizedState.inst;je!==null&&r!==null&&zf(r,je.memoizedState.deps)?c.memoizedState=vs(n,u,a,r):(me.flags|=t,c.memoizedState=vs(1|n,u,a,r))}function Fg(t,n){dc(8390656,8,t,n)}function jf(t,n){hc(2048,8,t,n)}function OS(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=cc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Hg(t){var n=on().memoizedState;return OS({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Gg(t,n){return hc(4,2,t,n)}function Vg(t,n){return hc(4,4,t,n)}function kg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Xg(t,n,a){a=a!=null?a.concat([t]):null,hc(4,4,kg.bind(null,n,t),a)}function qf(){}function jg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&zf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function qg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&zf(n,r[1]))return r[0];if(r=t(),wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r}function Yf(t,n,a){return a===void 0||(la&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=nv(),me.lanes|=t,Va|=t,a)}function Yg(t,n,a,r){return Qn(a,n)?a:Pa.current!==null?(t=Yf(t,a,r),Qn(t,n)||(fn=!0),t):(la&106)===0||(la&1073741824)!==0&&(Ae&261930)===0?(fn=!0,t.memoizedState=a):(t=nv(),me.lanes|=t,Va|=t,n)}function Wg(t,n,a,r,c){var u=Xt.p;Xt.p=u!==0&&8>u?u:8;var _=St.T,b={};b.types=_!==null?_.types:null,St.T=b,Kf(t,!1,n,a);try{var I=c(),Q=St.S;if(Q!==null&&Q(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var st=wS(I,r);Io(t,n,st,ni(t))}else Io(t,n,r,ni(t))}catch(_t){Io(t,n,{then:function(){},status:"rejected",reason:_t},ni())}finally{Xt.p=u,_!==null&&b.types!==null&&(_.types=b.types),St.T=_}}function zS(){}function Wf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Zg(t).queue;Wg(t,c,n,H,a===null?zS:function(){return Kg(t),a(r)})}function Zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Kg(t){var n=Zg(t);n.next===null&&(n=t.alternate.memoizedState),Io(t,n.next.queue,{},ni())}function Zf(){return Tn(Ps)}function Qg(){return on().memoizedState}function Jg(){return on().memoizedState}function PS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ni();t=Oa(a);var r=za(n,t,a);r!==null&&(qn(r,n,a),Uo(r,n,a)),n={cache:Ef()},t.payload=n;return}n=n.return}}function IS(t,n,a){var r=ni();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?t0(n,a):(a=pf(t,n,a,r),a!==null&&(qn(a,t,r),e0(a,n,r)))}function $g(t,n,a){var r=ni();Io(t,n,a,r)}function Io(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))t0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,b=u(_,a);if(c.hasEagerState=!0,c.eagerState=b,Qn(b,_))return jl(t,n,c,0),We===null&&Xl(),!1}catch{}if(a=pf(t,n,c,r),a!==null)return qn(a,t,r),e0(a,n,r),!0}return!1}function Kf(t,n,a,r){if(r={lane:2,revertLane:Hd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(s(479))}else n=pf(t,a,r,2),n!==null&&qn(n,t,2)}function pc(t){var n=t.alternate;return t===me||n!==null&&n===me}function t0(t,n){ms=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function e0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var mc={readContext:Tn,use:uc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},n0={readContext:Tn,use:uc,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:Fg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dc(4194308,4,kg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dc(4194308,4,t,n)},useInsertionEffect:function(t,n){dc(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var r=t();if(wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Bn();if(a!==void 0){var c=a(n);if(wr){pn(!0);try{a(n)}finally{pn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=IS.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=kf(t);var n=t.queue,a=$g.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(t,n){var a=Bn();return Yf(a,t,n)},useTransition:function(){var t=kf(!1);return t=Wg.bind(null,me,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=me,c=Bn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Ae&127)!==0||Eg(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Fg(bg.bind(null,r,u,t),[t]),r.flags|=2048,vs(9,{destroy:void 0},Tg.bind(null,r,u,a,n),null),a},useId:function(){var t=Bn(),n=We.identifierPrefix;if(Se){var a=Bi,r=Ii;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=DS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Zf,useFormState:Og,useActionState:Og,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Kf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Hf,useCacheRefresh:function(){return Bn().memoizedState=PS.bind(null,me)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},i0={readContext:Tn,use:uc,useCallback:jg,useContext:Tn,useEffect:jf,useImperativeHandle:Xg,useInsertionEffect:Gg,useLayoutEffect:Vg,useMemo:qg,useReducer:fc,useRef:Bg,useState:function(){return fc(ca)},useDebugValue:qf,useDeferredValue:function(t,n){var a=on();return Yg(a,je.memoizedState,t,n)},useTransition:function(){var t=fc(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Po(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Zf,useFormState:zg,useActionState:zg,useOptimistic:function(t,n){var a=on();return Cg(a,je,t,n)},useMemoCache:Hf,useCacheRefresh:Jg,useEffectEvent:Hg},BS={readContext:Tn,use:uc,useCallback:jg,useContext:Tn,useEffect:jf,useImperativeHandle:Xg,useInsertionEffect:Gg,useLayoutEffect:Vg,useMemo:qg,useReducer:Vf,useRef:Bg,useState:function(){return Vf(ca)},useDebugValue:qf,useDeferredValue:function(t,n){var a=on();return je===null?Yf(a,t,n):Yg(a,je.memoizedState,t,n)},useTransition:function(){var t=Vf(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Po(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:Zf,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=on();return je!==null?Cg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Hf,useCacheRefresh:Jg,useEffectEvent:Hg};function Qf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:F({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),Uo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),Uo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ni(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(qn(n,t,a),Uo(n,t,a))}};function a0(t,n,a,r,c,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!Eo(a,r)||!Eo(c,u):!0}function r0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Jf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=F({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function s0(t){kl(t)}function o0(t){console.error(t)}function l0(t){kl(t)}function gc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function c0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function $f(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){gc(t,n)},a}function u0(t){return t=Oa(t),t.tag=3,t}function f0(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){c0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){c0(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function FS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Mr(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Id(t,r,c)),!1;case 22:return a.flags|=65536,r===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Id(t,r,c)),!1}throw Error(s(435,a.tag))}return Id(t,r,c),Ic(),!1}if(Se)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==xf&&(t=Error(s(422),{cause:r}),Ao(fi(t,a)))):(r!==xf&&(n=Error(s(423),{cause:r}),Ao(fi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=fi(r,a),c=$f(t.stateNode,r,c),wf(t,c),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,a),jo===null?jo=[u]:jo.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=$f(a.stateNode,r,t),wf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=u0(c),f0(c,t,a,r),wf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var td=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?mg(n,null,a,r):Cr(n,t.child,a,r)}function d0(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Er(n),r=Pf(t,n,a,_,u,c),b=If(),t!==null&&!fn?(Bf(t,n,c),ua(t,n,c)):(Se&&b&&Zl(n),n.flags|=1,gn(t,n,r,c),n.child)}function h0(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!mf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,p0(t,n,u,r,c)):(t=Yl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ld(t,c)){var _=u.memoizedProps;if(a=a.compare,a=a!==null?a:Eo,a(_,r)&&t.ref===n.ref)return ua(t,n,c)}return n.flags|=1,t=aa(u,r),t.ref=n.ref,t.return=n,n.child=t}function p0(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Eo(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,ld(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ua(t,n,c)}return ed(t,n,a,r,c)}function m0(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return g0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?_g(n,u):Uf(),xg(n);else return r=n.lanes=536870912,g0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(tc(n,u.cachePool),_g(n,u),Ba(),n.memoizedState=null):(t!==null&&tc(n,null),Uf(),Ba());return gn(t,n,c,a),n.child}function Bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function g0(t,n,a,r,c){var u=bf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),Uf(),xg(n),t!==null&&Mr(t,n,r,!0),n.childLanes=c,null}function vc(t,n){return n=_c({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function v0(t,n,a){return Cr(n,t.child,null,a),t=vc(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function HS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=vc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Bo(null,t);if(Lf(n),(t=Ke)?(t=kv(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=tg(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return vc(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(Lf(n),c)if(n.flags&256)n.flags&=-257,n=v0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Mr(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Pa.current===null){if(r=We,r!==null&&(_=dt(r,a),_!==0&&_!==u.retryLane))throw u.retryLane=_,_r(t,_),qn(r,t,_),td;Ic()}n=v0(t,n,a)}else t=u.treeContext,Ke=gi(_.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&ig(n,t),n=vc(n,r),n.flags|=134221824;return n}return t=aa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _s(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ed(t,n,a,r,c){return Er(n),a=Pf(t,n,a,r,void 0,c),r=If(),t!==null&&!fn?(Bf(t,n,c),ua(t,n,c)):(Se&&r&&Zl(n),n.flags|=1,gn(t,n,a,c),n.child)}function _0(t,n,a,r,c,u){return Er(n),n.updateQueue=null,a=Sg(n,r,a,c),yg(t),r=If(),t!==null&&!fn?(Bf(t,n,u),ua(t,n,u)):(Se&&r&&Zl(n),n.flags|=1,gn(t,n,a,u),n.child)}function x0(t,n,a,r,c){if(Er(n),n.stateNode===null){var u=ls,_=a.contextType;typeof _=="object"&&_!==null&&(u=Tn(_)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Jf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Rf(n),_=a.contextType,u.context=typeof _=="object"&&_!==null?Tn(_):ls,u.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Qf(n,a,_,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&Jf.enqueueReplaceState(u,u.state,null),Lo(n,r,u,c),No(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,I=Dr(a,b);u.props=I;var Q=u.context,st=a.contextType;_=ls,typeof st=="object"&&st!==null&&(_=Tn(st));var _t=a.getDerivedStateFromProps;st=typeof _t=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Q!==_)&&r0(n,u,r,_),La=!1;var W=n.memoizedState;u.state=W,Lo(n,r,u,c),No(),Q=n.memoizedState,b||W!==Q||La?(typeof _t=="function"&&(Qf(n,a,_t,r),Q=n.memoizedState),(I=La||a0(n,a,I,r,W,Q,_))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),u.props=r,u.state=Q,u.context=_,r=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Cf(t,n),_=n.memoizedProps,st=Dr(a,_),u.props=st,_t=n.pendingProps,W=u.context,Q=a.contextType,I=ls,typeof Q=="object"&&Q!==null&&(I=Tn(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==_t||W!==I)&&r0(n,u,r,I),La=!1,W=n.memoizedState,u.state=W,Lo(n,r,u,c),No();var at=n.memoizedState;_!==_t||W!==at||La||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof b=="function"&&(Qf(n,a,b,r),at=n.memoizedState),(st=La||a0(n,a,st,r,W,at,I)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,at,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,at,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),u.props=r,u.state=at,u.context=I,r=st):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,_s(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Cr(n,t.child,null,c),n.child=Cr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ua(t,n,c),t}function y0(t,n,a,r){return yr(),n.flags|=256,gn(t,n,a,r),n.child}var nd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function id(t){return{baseLanes:t,cachePool:cg()}}function ad(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function S0(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(c?Ia(n):Ba(),(t=Ke)?(t=kv(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=tg(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return ih(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Ba(),c=n.mode,u=_c({mode:"hidden",children:u},c),r=xr(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=id(a),r.childLanes=ad(t,_,a),n.memoizedState=nd,Bo(null,r)):(Ia(n),rd(n,u))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return GS(t,n,u,_,r,I,b,a)}return c?(Ba(),c=r.fallback,u=n.mode,b=t.child,I=b.sibling,r=aa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,I!==null?c=aa(I,c):(c=xr(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Bo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=id(a):(u=c.cachePool,u!==null?(b=cn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=cg(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=ad(t,_,a),n.memoizedState=nd,Bo(t.child,r)):(Ia(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function rd(t,n){return n=_c({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function _c(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return Cr(n,t.child,null,a),t=rd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function GS(t,n,a,r,c,u,_,b){if(a)return n.flags&256?(Ia(n),n.flags&=-257,xc(t,n,b)):n.memoizedState!==null?(Ba(),n.child=t.child,n.flags|=128,null):(Ba(),u=c.fallback,_=n.mode,c=_c({mode:"visible",children:c.children},_),u=xr(u,_,b,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Cr(n,t.child,null,b),c=n.child,c.memoizedState=id(b),c.childLanes=ad(t,r,b),n.memoizedState=nd,Bo(null,c));if(Ia(n),ih(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ao({value:c,source:null,stack:null})),xc(t,n,b)}if(fn||Mr(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Pa.current!==null)return xc(t,n,b);if(r=We,r!==null&&(c=dt(r,b),c!==0&&c!==_.retryLane))throw _.retryLane=c,_r(t,c),qn(r,t,c),td;return nh(u)||Ic(),xc(t,n,b)}return nh(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=gi(u.nextSibling),yn=n,Se=!0,wa=null,pi=!1,t!==null&&ig(n,t),n=rd(n,c.children),n.flags|=134221824,n)}function M0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Ql(t.return,n,a)}function E0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&sc(a)===null&&(n=t),t=t.sibling}return n}function yc(t,n,a,r,c,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=u)}function sd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function od(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var _=An.current;if(n.flags&128)return Oo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Oo(n,_),c==="backwards"&&t!==null?(sd(t),gn(t,n,r,a),sd(t)):gn(t,n,r,a),r=Se?bo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&M0(t,a,n);else if(t.tag===19)M0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=E0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,sd(n)),yc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&sc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}yc(n,!0,a,null,u,r);break;case"together":yc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=E0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),yc(n,!1,c,a,u,r)}return n.child}function T0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ua(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Mr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ld(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function VS(t,n,a){switch(n.tag){case 3:N(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),yr();break;case 27:case 5:$(n);break;case 4:N(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ia(n),n.flags|=128,null;r=Mr(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?S0(t,n,a):(Ia(n),t=ua(t,n,a),t!==null?t.sibling:null)}Ia(n);break;case 19:if(n.flags&128)return od(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Mr(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return od(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Oo(n,An.current),r)break;return null;case 22:return n.lanes=0,m0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return ua(t,n,a)}function b0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!ld(t,a)&&(n.flags&128)===0)return fn=!1,VS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,Se&&(n.flags&1048576)!==0&&ng(n,bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ar(n.elementType),n.type=t,typeof t=="function")mf(t)?(r=Dr(t,r),n.tag=1,n=x0(null,n,t,r,a)):(n.tag=0,n=ed(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===j){n.tag=11,n=d0(null,n,t,r,a);break t}else if(c===xt){n.tag=14,n=h0(null,n,t,r,a);break t}else if(c===rt){n.tag=10,n.type=t,n=T0(null,n,a);break t}}throw n=Ut(t)||t,Error(s(306,n,""))}}return n;case 0:return ed(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Dr(r,n.pendingProps),x0(t,n,r,c,a);case 3:t:{if(N(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Cf(t,n),Lo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ua(n,cn,r),r!==u.cache&&Mf(n,[cn],a,!0),No(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=y0(t,n,r,a);break t}else if(r!==c){c=fi(Error(s(424)),n),Ao(c),n=y0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=gi(t.firstChild),yn=n,Se=!0,wa=null,pi=!0,a=mg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(yr(),r===c){n=ua(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return _s(t,n),t===null?(a=Kv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=wv(n.type,n.pendingProps,se.current,n)):n.memoizedState=Kv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return $(n),t===null&&Se&&(r=n.stateNode=qv(n.type,n.pendingProps,se.current),yn=n,pi=!0,c=Ke,qa(n.type)?(ah=c,Ke=gi(r.firstChild)):Ke=c),gn(t,n,n.pendingProps.children,a),_s(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((c=r=Ke)&&(r=PM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Ke=gi(r.firstChild),pi=!1,c=!0):c=!1),c||Da(n)),$(n),c=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,Zd(c,u)?r=null:_!==null&&Zd(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Pf(t,n,US,null,null,a),Ps._currentValue=c),_s(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Ke)&&(a=IM(a,n.pendingProps,pi),a!==null?(n.stateNode=a,yn=n,Ke=null,t=!0):t=!1),t||Da(n)),null;case 13:return S0(t,n,a);case 4:return N(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Cr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return d0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,_s(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return T0(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Er(n),c=Tn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return h0(t,n,n.type,n.pendingProps,a);case 15:return p0(t,n,n.type,n.pendingProps,a);case 19:return od(t,n,a);case 31:return HS(t,n,a);case 22:return m0(t,n,a,n.pendingProps);case 24:return Er(n),r=Tn(cn),t===null?(c=bf(),c===null&&(c=We,u=Ef(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Rf(n),Ua(n,cn,c)):((t.lanes&a)!==0&&(Cf(t,n),Lo(n,null,null,a),No()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ua(n,cn,r)):(r=u.cache,Ua(n,cn,r),r!==c.cache&&Mf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&Zl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:_s(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function fa(t){t.flags|=4}function cd(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?t_(n,r):t_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(sv())t.flags|=8192;else throw Rr=nc,Af}else t.flags&=-16777217}function A0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!e_(n))if(sv())t.flags|=8192;else throw Rr=nc,Af}function Sc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,Es|=n)}function Fo(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function kS(t,n,a){var r=n.pendingProps;switch(_f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),oa(cn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fs(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,yf())),Qe(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(fa(n),u!==null?(Qe(n),A0(n,u)):(Qe(n),cd(n,c,null,r,a))):u?u!==t.memoizedState?(fa(n),Qe(n),A0(n,u)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&fa(n),Qe(n),cd(n,c,t,r,a)),null;case 27:if(gt(n),a=se.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Vt.current,fs(n)?ag(n):(t=qv(c,r,a),n.stateNode=t,fa(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(u=Vt.current,fs(n))ag(n);else{var _=Ko(se.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}u[Lt]=n,u[Zt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Cn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&fa(n)}}return Qe(n),n.subtreeFlags&=-33554433,cd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=se.current,fs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Lt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||bv(t.nodeValue,a)),t||Da(n,!0)}else t=Ko(t).createTextNode(r),t[Lt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=fs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Lt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=fs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Lt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Sc(n,n.updateQueue),Qe(n),null);case 4:return T(),t===null&&Xd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return oa(n.type),Qe(n),null;case 19:if(Of(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Fo(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=sc(t),u!==null){for(n.flags|=128,Fo(r,!1),t=u.updateQueue,n.updateQueue=t,Sc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)$m(a,t),a=a.sibling;return Oo(n,An.current&1|2),Se&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Lc&&(n.flags|=128,c=!0,Fo(r,!1),n.lanes=4194304)}else{if(!c)if(t=sc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Sc(n,t),Fo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!Se)return Qe(n),null}else 2*Y()-r.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,c=!0,Fo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,u=An.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Oo(n,u):(a=u,oe(bn,n),oe(An,a),Nn===null&&(Nn=n)),Se&&ra(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return Jn(n),Nf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Sc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pt(br),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function XS(t,n){switch(_f(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(cn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Of(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return oa(n.type),null;case 22:case 23:return Jn(n),Nf(),t!==null&&Pt(br),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(cn),null;case 25:return null;default:return null}}function R0(t,n){switch(_f(n),n.tag){case 3:oa(cn),T();break;case 26:case 27:case 5:gt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Of(n);break;case 10:oa(n.type);break;case 22:case 23:Jn(n),Nf(),t!==null&&Pt(br);break;case 24:oa(cn)}}function Ho(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,_=a.inst;r=u(),_.destroy=r}a=a.next}while(a!==c)}}catch(b){Ve(n,n.return,b)}}function Fa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,c=n;var I=a,Q=b;try{Q()}catch(st){Ve(c,I,st)}}}r=r.next}while(r!==u)}}catch(st){Ve(n,n.return,st)}}function C0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{vg(n,a)}catch(r){Ve(t,t.return,r)}}}function w0(t,n,a){a.props=Dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=na(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Pv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ii(t);p(t.child,!1,OM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ve(t,n,b)}}function Rn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(t,n,c)}else a.current=null}function Mc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Vv(t.stateNode,n[a])}function D0(t){for(var n=t.return;n!==null&&(fd(n)&&Vv(t.stateNode,n.stateNode),!ud(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(fd(n)&&zM(t.stateNode,n.stateNode),!ud(n));)n=n.return}function ud(t){return t.tag===5||t.tag===3||t.tag===27}function fd(t){return t&&t.tag===7&&t.stateNode!==null}function dd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(t,t.return,c)}}function hd(t,n,a){try{var r=t.stateNode;gM(r,t.type,a,n),r[Zt]=n}catch(c){Ve(t,t.return,c)}}function U0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function pd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||U0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function md(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),Mc(t,r),Le=!0;else if(c!==4&&(c===27&&(Mc(t,r),r=null,qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(md(t,n,a,r),t=t.sibling;t!==null;)md(t,n,a,r),t=t.sibling}function Ec(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Mc(t,r),Le=!0;else if(c!==4&&(c===27&&(Mc(t,r),r=null,qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Ec(t,n,a,r),t=t.sibling;t!==null;)Ec(t,n,a,r),t=t.sibling}function N0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Cn(n,r,a),n[Lt]=t,n[Zt]=a}catch(u){Ve(t,t.return,u)}}var Tc=!1,$n=null;function L0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Hi=null;function O0(){var t=Hi;return Hi=null,t}var kn=0;function xs(t,n,a,r,c){return kn=0,z0(t.child,n,a,r,c)}function z0(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=Jd(_);r.push(b),b.view&&(u=!0)}else u||Jd(_).view&&(u=!0);Tc=!0,Ov(_,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||z0(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?zv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function bc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(bc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(xs(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function gd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=na(r,a),u=ia(r.default,a.paired?r.share:r.enter);u!=="none"?xs(t,c,u,null,!1)?(bc(t),a.paired||n||Rs(t,r.onEnter)):Gi(t.child,!1):bc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t,n),t=t.sibling;else bc(t)}function vd(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ia(a.default,a.share);if(u!=="none"&&(xs(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Rs(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}vd(t)}t=t.sibling}}}function _d(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),r=$n!==null?$n.get(a):void 0,c=ia(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(xs(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,$n.delete(a),Rs(t,n.onShare)):Rs(t,n.onExit):Gi(t.child,!1)),$n!==null&&vd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_d(t),t=t.sibling;else $n!==null&&vd(t)}function P0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&xs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}function xd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}xd(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),xd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else xd(t)}function I0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&I0(t),t=t.sibling}function yd(t,n,a,r,c,u,_){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&kn<u.length){var Q=u[kn],st=Jd(I);(Q.view||st.view)&&(b=!0);var _t;if(_t=(t.flags&4)===0)if(st.clip)_t=!0;else{_t=Q.rect;var W=st.rect;_t=_t.y!==W.y||_t.x!==W.x||_t.height!==W.height||_t.width!==W.width}_t&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ov(I,kn===0?a:a+"_"+kn,c),b&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(I,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:yd(t,n.child,a,r,c,u,_)&&(b=!0));n=n.sibling}return b}function B0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=na(a,r),u=ia(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;kn=0,c=yd(r,b,c,c,u,_,!1),(t.flags&4)!==0&&c&&Rs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&B0(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,Sd=!1,F0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ki=!1,Vo=!1,Rc=!1,Md=!1;function jS(t,n,a){if(t=t.containerInfo,Yd=Is,t=km(t),lf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,I=-1,Q=-1,st=0,_t=0,W=t,at=null;e:for(;;){for(var It;W!==r||u!==0&&W.nodeType!==3||(I=b+u),W!==_||c!==0&&W.nodeType!==3||(Q=b+c),W.nodeType===3&&(b+=W.nodeValue.length),(It=W.firstChild)!==null;)at=W,W=It;for(;;){if(W===t)break e;if(at===r&&++st===u&&(I=b),at===_&&++_t===c&&(Q=b),(It=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=It}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Wd={focusedElem:t,selectionRange:r},Is=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&_d(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&L0(t),Cc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&_d(r),Cc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&L0(t),Cc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(a&&P0(t),Cc(a))}}$n=null}function Cc(t){for(;Mn!==null;){var n=Mn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Dr(n.type,c);a=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ve(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)eh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":eh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=na(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ia(c.default,c.update),c!=="none"&&xs(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function H0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),r&4&&Ho(5,a);break;case 1:if(Xi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ve(a,a.return,_)}else{var c=Dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ve(a,a.return,_)}}r&64&&C0(a),r&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{vg(t,n)}catch(_){Ve(a,a.return,_)}}break;case 27:n===null&&r&4&&N0(a);case 26:case 5:Xi(t,a),n===null&&r&4&&dd(a),r&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),r&4&&X0(t,a);break;case 13:Xi(t,a),r&4&&j0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=iM.bind(null,a),BM(t,a))));break;case 22:if(r=a.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,c=Fe,Sn=r,(Fe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Xi(t,a),Sn=n,Fe=c}break;case 30:Xi(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:Xi(t,a)}}function Ed(t,n){for(t=t.child;t!==null;)G0(t,n),t=t.sibling}function G0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){Ve(t,t.return,I)}Td(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(I){Ve(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?Lv(b,!0):Lv(t.stateNode,!1)}catch(I){Ve(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ed(t,n);break;default:Ed(t,n)}}function Td(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:G0(a,r);break t;case 22:a.memoizedState===null&&Td(a,r);break t;default:Td(a,r)}}t=t.sibling}}function V0(t){var n=t.alternate;n!==null&&(t.alternate=null,V0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&re(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Xn=!1;function Si(t,n,a){for(a=a.child;a!==null;)k0(t,n,a),a=a.sibling}function k0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Fe||Rn(a,n),Si(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Rn(a,n),Go(a);var r=tn,c=Xn;qa(a.type)&&(tn=a.stateNode,Xn=!1),Si(t,n,a),Yv(a.stateNode,a.type,a.memoizedProps),tn=r,Xn=c;break;case 5:Fe||Rn(a,n),Go(a);case 6:if(a.tag===6&&Go(a),r=tn,c=Xn,tn=null,Si(t,n,a),tn=r,Xn=c,tn!==null)if(Xn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}else try{tn.removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}break;case 18:tn!==null&&(Xn?(t=tn,Nv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Bs(t)):Nv(tn,a.stateNode));break;case 4:r=tn,c=Xn,tn=a.stateNode.containerInfo,Xn=!0,Si(t,n,a),tn=r,Xn=c;break;case 0:case 11:case 14:case 15:Fa(2,a,n),Fe||Fa(4,a,n),Si(t,n,a);break;case 1:Fe||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&w0(a,n,r)),Si(t,n,a);break;case 21:Si(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Si(t,n,a),Fe=r;break;case 30:Rn(a,n),Si(t,n,a);break;case 7:Fe||Rn(a,n),Si(t,n,a);break;default:Si(t,n,a)}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(a){Ve(n,n.return,a)}}}function j0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(a){Ve(n,n.return,a)}}function qS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new F0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new F0),n;default:throw Error(s(435,t.tag))}}function wc(t,n){var a=qS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=aM.bind(null,t,r);r.then(c,c)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],_=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(qa(I.type)){tn=I.stateNode,Xn=!1;break t}break;case 5:tn=I.stateNode,Xn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Xn=!0;break t}I=I.return}if(tn===null)throw Error(s(160));k0(_,b,u),tn=null,Xn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)q0(n,t,a),n=n.sibling}var Mi=null;function q0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Fn(n,t,a),Hn(t),c&4&&(Fa(3,t,t.return),Ho(3,t),Fa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Mi,Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=wv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[Lt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Cn(r,n,a),r[Lt]=t,Ne(r),n=r;break t;case"link":if(u=$v("link","href",c).get(n+(a.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=$v("meta","content",c).get(n+(a.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(_,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Lt]=t,Ne(r),n=r}t.stateNode=n}else Sn||lh(u,t.type,t.stateNode);else t.stateNode=Jv(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Sn||lh(u,t.type,t.stateNode):Jv(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&hd(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&c&4&&hd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Fn(n,t,a),Vi=u,Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{es(n,""),Le=!0}catch(st){Ve(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,hd(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Sd=!0);break;case 6:if(Fn(n,t,a),Hn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(Le=!1,Xc=null,u=Mi,Mi=Qo(n.containerInfo),Fn(n,t,a),Mi=u,Hn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Bs(n.containerInfo)}catch(st){Ve(t,t.return,st)}Sd&&(Sd=!1,Y0(t)),Le=!1;break;case 4:c=Vi,Vi=Sn,r=hm(),u=Mi,Mi=Qo(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Mi=u,Le&&Vo&&(Rc=!0),Le=r,Vi=c;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Nc=Y()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=Sn,I=Fe,Q=Vi;Sn=b||u,Vi=Q||u,Fe=I||_,Fn(n,t,a),Fe=I,Vi=Q,Sn=b,Hn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Sn||Fe||(n=_||Fe,a=Sn,r=Fe,Sn=u||Sn,Fe=n,Ha(t,2),Sn=a,Fe=r),!u&&Vi||Ed(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:c&512&&(Fe||r===null||Rn(r,r.return)),c=hm(),u=Vo,_=(a&335544064)===a,b=t.memoizedProps,Vo=_&&ia(b.default,b.update)!=="none",Fn(n,t,a),Hn(t),_&&r!==null&&Le&&(t.flags|=4),Vo=u,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(U0(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(fd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(ud(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,I=pd(t);Ec(t,I,b,_);break;case 5:var Q=a.stateNode;a.flags&32&&(es(Q,""),a.flags&=-33);var st=pd(t);Ec(t,st,Q,_);break;case 3:case 4:var _t=a.stateNode.containerInfo,W=pd(t);md(t,W,_t,_);break;default:throw Error(s(161))}}catch(at){Ve(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Y0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function ys(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)W0(n,t),n=n.sibling;else B0(n)}function W0(t,n){var a=t.alternate;if(a===null)gd(t,!1);else switch(t.tag){case 3:if(Md=ki=!1,O0(),ys(n,t),!ki&&!Rc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];zv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Md=!0}Hi=null;break;case 5:ys(n,t);break;case 4:r=ki,ki=!1,ys(n,t),ki&&(Rc=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?gd(t,!1):ys(n,t));break;case 30:r=ki,c=O0(),ki=!1,ys(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=na(u,_),_=na(a.memoizedProps,_);var b=ia(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=yd(t,a,n,_,b,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rs(t,t.memoizedProps.onUpdate),Hi=c):c!==null&&(c.push.apply(c,Hi),Hi=c),ki=(t.flags&32)!==0?!0:r;break;default:ys(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)H0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Fa(4,a,a.return),Ha(a,r);break;case 1:Rn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&w0(a,a.return,c),Ha(a,r);break;case 27:(r&2)!==0&&Yv(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||Go(a),Ha(a,r);break;case 6:Go(a);break;case 26:Rn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:Rn(a,a.return),Ha(a,r);break;case 7:Rn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,_=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(c,u,a),Ho(4,u);break;case 1:if(Ei(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Ve(r,r.return,st)}if(r=u,c=r.updateQueue,c!==null){var I=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)gg(Q[c],I)}catch(st){Ve(r,r.return,st)}}b&&_&64&&C0(u),Fi(u,u.return);break;case 27:(a&2)!==0&&N0(u);case 5:u.tag!==5&&u.tag!==27||D0(u),Ei(c,u,a),b&&r===null&&_&4&&dd(u),Fi(u,u.return);break;case 6:D0(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||Sn||lh(Qo(I.ownerDocument),u.type,I),Ei(c,u,a),b&&r===null&&_&4&&dd(u),Fi(u,u.return);break;case 12:Ei(c,u,a);break;case 31:Ei(c,u,a),b&&_&4&&X0(c,u);break;case 13:Ei(c,u,a),b&&_&4&&j0(c,u);break;case 22:u.memoizedState===null&&Ei(c,u,a),Fi(u,u.return);break;case 30:Ei(c,u,a),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ei(c,u,a)}n=n.sibling}}function bd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ro(a))}function Ad(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function mi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Z0(t,n,a,r),n=n.sibling;else c&&I0(n)}function Z0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,r),u&2048&&Ho(9,n);break;case 1:mi(t,n,a,r);break;case 3:mi(t,n,a,r),c&&Md&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Ro(u)));break;case 12:if(u&2048){mi(t,n,a,r),u=n.stateNode;try{var _=n.memoizedProps,b=_.id,I=_.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Ve(n,n.return,Q)}}else mi(t,n,a,r);break;case 31:mi(t,n,a,r);break;case 13:mi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Ac(b),_._visibility&2?mi(t,n,a,r):ko(t,n)):(c&&b!==null&&b.memoizedState!==null&&Ac(n),_._visibility&2?mi(t,n,a,r):(_._visibility|=2,Ss(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&bd(b,n);break;case 24:mi(t,n,a,r),u&2048&&Ad(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(t,n,a,r);break;default:mi(t,n,a,r)}}function Ss(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,b=a,I=r,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Ss(u,_,b,I,c),Ho(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?Ss(u,_,b,I,c):ko(u,_):(st._visibility|=2,Ss(u,_,b,I,c)),c&&Q&2048&&bd(_.alternate,_);break;case 24:Ss(u,_,b,I,c),c&&Q&2048&&Ad(_.alternate,_);break;default:Ss(u,_,b,I,c)}n=n.sibling}}function ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:ko(a,r),c&2048&&bd(r.alternate,r);break;case 24:ko(a,r),c&2048&&Ad(r.alternate,r);break;default:ko(a,r)}n=n.sibling}}var Ur=8192;function Nr(t,n,a){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)K0(t,n,a),t=t.sibling}function K0(t,n,a){switch(t.tag){case 26:Nr(t,n,a),t.flags&Ur&&(t.memoizedState!==null?JM(a,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&i_(a,t)));break;case 5:Nr(t,n,a),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&i_(a,t));break;case 3:case 4:var r=Mi;Mi=Qo(t.stateNode.containerInfo),Nr(t,n,a),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Nr(t,n,a),Ur=r):Nr(t,n,a));break;case 30:if((t.flags&Ur)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,$n===null&&($n=new Map),$n.set(r,c)}Nr(t,n,a);break;default:Nr(t,n,a)}}function Q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Xo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,$0(r,t)}Q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)J0(t),t=t.sibling}function J0(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Fa(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):Xo(t);break;default:Xo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,$0(r,t)}Q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function $0(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Fa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ro(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else t:for(a=t;Mn!==null;){r=Mn;var c=r.sibling,u=r.return;if(V0(r),r===a){Mn=null;break t}if(c!==null){c.return=u,Mn=c;break t}Mn=u}}}var YS={getCacheForType:function(t){var n=Tn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(cn).controller.signal}},WS=typeof WeakMap=="function"?WeakMap:Map,Ie=0,We=null,Ee=null,Ae=0,Ge=0,ti=null,Ga=!1,Ms=!1,Rd=!1,da=0,sn=0,Va=0,Lr=0,Uc=0,ei=0,Es=0,jo=null,jn=null,Cd=!1,Nc=0,tv=0,Lc=1/0,Oc=null,ka=null,nn=0,Ti=null,Or=null,ji=0,wd=0,Dd=null,ev=null,Ts=null,bs=null,As=null,qo=0,zc=null;function ni(){return(Ie&2)!==0&&Ae!==0?Ae&-Ae:St.T!==null?Hd():Rt()}function nv(){if(ei===0)if((Ae&536870912)===0||Se){var t=$i;$i<<=1,($i&3932160)===0&&($i=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function Rs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Pv(na(t.memoizedProps,a))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function qn(t,n,a){(t===We&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Xa(t,Ae,ei,!1)),mr(t,a),((Ie&2)===0||t!==We)&&(t===We&&((Ie&2)===0&&(Lr|=a),sn===4&&Xa(t,Ae,ei,!1)),qi(t))}function iv(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),c=r?QS(t,n):Nd(t,n,!0),u=r;do{if(c===0){Ms&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!ZS(a)){c=Nd(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;c=jo;var I=b.current.memoizedState.isDehydrated;if(I&&(Cs(b,_).flags|=256),_=Nd(b,_,!1),_!==2&&_!==6){if(Rd&&!I){b.errorRecoveryDisabledLanes|=u,Lr|=u,c=4;break t}u=jn,jn=c,u!==null&&(jn===null?jn=u:jn.push.apply(jn,u))}c=_}if(u=!1,c!==2)continue}}if(c===1){Cs(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ei,!Ga);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Nc+300-Y(),10<c)){if(Xa(r,n,ei,!Ga),pr(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=Qd(av.bind(null,r,a,jn,Oc,Cd,n,ei,Lr,Es,Ga,u,"Throttled",-0,0),c);break t}av(r,a,jn,Oc,Cd,n,ei,Lr,Es,Ga,u,null,-0,0)}}break}while(!0);qi(t)}function av(t,n,a,r,c,u,_,b,I,Q,st,_t,W,at){t.timeoutHandle=-1;var It=n.subtreeFlags,Kt=(u&335544064)===u;if(_t=null,(Kt||It&8192||(It&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,K0(n,u,_t),Kt&&(It=_t,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(It.count++,It.waitingForViewTransition=!0,It=tl.bind(It),Kt.finished.then(It,It))),It=(u&62914560)===u?Nc-Y():(u&4194048)===u?tv-Y():0,It=$M(_t,It),It!==null)){ji=u,t.cancelPendingCommit=It(dv.bind(null,t,n,u,a,r,c,_,b,I,Q,st,_t,null,W,at)),Xa(t,u,_,!Q);return}dv(t,n,u,a,r,c,_,b,I,Q,st,_t)}function ZS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!Qn(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=Nl(t,n),n&=~Uc,n&=~Lr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Dn(c),_=1<<u;r[u]=-1,c&=~_}a!==0&&w(t,a,n)}function Pc(){return(Ie&6)===0?(Yo(0),!1):!0}function Ud(){if(Ee!==null){if(Ge===0)var t=Ee.return;else t=Ee,sa=Sr=null,Ff(t),ps=null,Do=0,t=Ee;for(;t!==null;)R0(t.alternate,t),t=t.return;Ee=null}}function Cs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,xM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Ud(),We=t,Ee=a=aa(t.current,null),Ae=n,Ge=0,ti=null,Ga=!1,Ms=Ta(t,n),Rd=!1,Es=ei=Uc=Lr=Va=sn=0,jn=jo=null,Cd=!1,da=Nl(t,n),Xl(),a}function rv(t,n){me=null,St.H=mc,n===hs||n===ec?(n=dg(),Ge=3):n===Af?(n=dg(),Ge=4):Ge=n===td?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Ee===null&&(sn=1,gc(t,fi(n,t.current)))}function sv(){var t=bn.current;return t===null?!0:(Ae&4194048)===Ae?Nn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Nn:!1}function ov(){var t=St.H;return St.H=mc,t===null?mc:t}function lv(){var t=St.A;return St.A=YS,t}function Ic(){sn=4,Ga||(Ae&4194048)!==Ae&&bn.current!==null||(Ms=!0),(Va&134217727)===0&&(Lr&134217727)===0||We===null||Xa(We,Ae,ei,!1)}function Nd(t,n,a){var r=Ie;Ie|=2;var c=ov(),u=lv();(We!==t||Ae!==n)&&(Oc=null,Cs(t,n)),n=!1;var _=sn;t:do try{if(Ge!==0&&Ee!==null){var b=Ee,I=ti;switch(Ge){case 8:Ud(),_=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var Q=Ge;if(Ge=0,ti=null,ws(t,b,I,Q),a&&Ms){_=0;break t}break;default:Q=Ge,Ge=0,ti=null,ws(t,b,I,Q)}}KS(),_=sn;break}catch(st){rv(t,st)}while(!0);return n&&t.shellSuspendCounter++,sa=Sr=null,Ie=r,St.H=c,St.A=u,Ee===null&&(We=null,Ae=0,Xl()),_}function KS(){for(;Ee!==null;)cv(Ee)}function QS(t,n){var a=Ie;Ie|=2;var r=ov(),c=lv();We!==t||Ae!==n?(Oc=null,Lc=Y()+500,Cs(t,n)):Ms=Ta(t,n);t:do try{if(Ge!==0&&Ee!==null){n=Ee;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,ws(t,n,u,1);break;case 2:case 9:if(ug(u)){Ge=0,ti=null,uv(n);break}n=function(){Ge!==2&&Ge!==9||We!==t||(Ge=7),qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:ug(u)?(Ge=0,ti=null,uv(n)):(Ge=0,ti=null,ws(t,n,u,7));break;case 5:var _=null;switch(Ee.tag){case 26:_=Ee.memoizedState;case 5:case 27:var b=Ee;if(_?e_(_):b.stateNode.complete){Ge=0,ti=null;var I=b.sibling;if(I!==null)Ee=I;else{var Q=b.return;Q!==null?(Ee=Q,Bc(Q)):Ee=null}break e}}Ge=0,ti=null,ws(t,n,u,5);break;case 6:Ge=0,ti=null,ws(t,n,u,6);break;case 8:Ud(),sn=6;break t;default:throw Error(s(462))}}JS();break}catch(st){rv(t,st)}while(!0);return sa=Sr=null,St.H=r,St.A=c,Ie=a,Ee!==null?0:(We=null,Ae=0,Xl(),sn)}function JS(){for(;Ee!==null&&!Ft();)cv(Ee)}function cv(t){var n=b0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Bc(t):Ee=n}function uv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=_0(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=_0(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Ff(n);var r=n;r===yn&&(Se?(Kl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Kl(r),Se=!0));default:R0(a,n),n=Ee=$m(n,da),n=b0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Bc(t):Ee=n}function ws(t,n,a,r){sa=Sr=null,Ff(n),ps=null,Do=0;var c=n.return;try{if(FS(t,c,n,a,Ae)){sn=1,gc(t,fi(a,t.current)),Ee=null;return}}catch(u){if(c!==null)throw Ee=c,u;sn=1,gc(t,fi(a,t.current)),Ee=null;return}n.flags&32768?(Se||r===1?t=!0:Ms||(Ae&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),fv(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){fv(n,Ga);return}t=n.return;var a=kS(n.alternate,n,da);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);sn===0&&(sn=5)}function fv(t,n){do{var a=XS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);sn=6,Ee=null}function dv(t,n,a,r,c,u,_,b,I,Q,st,_t){t.cancelPendingCommit=null;do Fc();while(nn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,Ae=0),Or=n,Ti=t,ji=a,Dd=c,ev=r,$S(t,n,a,_,b,I,_t)}}function $S(t,n,a,r,c,u,_){var b=n.lanes|n.childLanes;if(wd=b,b|=hf,ku(t,a,b,r,c,u),bs=null,(a&335544064)===a?(As=RS(t),r=10262):(As=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,rM(bt,function(){return Pd(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null,c=Xt.p,Xt.p=2,u=Ie,Ie|=4;try{jS(t,n,a)}finally{Ie=u,Xt.p=c,St.T=r}}nn=1,Tc?Ts=bM(_,t.containerInfo,As,Ld,Od,eM,zd,Pd,tM):(Ld(),Od(),zd())}function tM(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function eM(){nn===3&&(nn=0,W0(Or,Ti),nn=4)}function Ld(){if(nn===1){nn=0;var t=Ti,n=Or,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null;var c=Xt.p;Xt.p=2;var u=Ie;Ie|=4;try{Vo=Rc=!1,q0(n,t,a),a=Wd;var _=km(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&Vm(b.ownerDocument.documentElement,b)){if(I!==null&&lf(b)){var Q=I.start,st=I.end;if(st===void 0&&(st=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(st,b.value.length);else{var _t=b.ownerDocument||document,W=_t&&_t.defaultView||window;if(W.getSelection){var at=W.getSelection(),It=b.textContent.length,Kt=Math.min(I.start,It),ge=I.end===void 0?Kt:Math.min(I.end,It);!at.extend&&Kt>ge&&(_=ge,ge=Kt,Kt=_);var K=Gm(b,Kt),X=Gm(b,ge);if(K&&X&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==X.node||at.focusOffset!==X.offset)){var it=_t.createRange();it.setStart(K.node,K.offset),at.removeAllRanges(),Kt>ge?(at.addRange(it),at.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),at.addRange(it))}}}}for(_t=[],at=b;at=at.parentNode;)at.nodeType===1&&_t.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var vt=_t[b];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Is=!!Yd,Wd=Yd=null}finally{Ie=u,Xt.p=c,St.T=r}}t.current=n,nn=2}}function Od(){if(nn===2){nn=0;var t=Ti,n=Or,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var r=Xt.p;Xt.p=2;var c=Ie;Ie|=4;try{H0(t,n.alternate,n)}finally{Ie=c,Xt.p=r,St.T=a}}nn=3}}function zd(){if(nn===4||nn===3){nn=0;var t=Ts;Ts=null,pe();var n=Ti,a=Or,r=ji,c=ev,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Or=Ti=null,hv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),tt(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=St.T,u=Xt.p,Xt.p=2,St.T=null;try{for(var _=n.onRecoverableError,b=0;b<c.length;b++){var I=c[b];_(I.value,{componentStack:I.stack})}}finally{St.T=a,Xt.p=u}}if(c=bs,_=As,As=null,c!==null&&(bs=null,_===null&&(_=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(_),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Fc(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===zc?qo++:(qo=0,zc=n):(qo=0,zc=null),Yo(0)}}function hv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Fc(){return Ts!==null&&(Ts.skipTransition(),Ts=null),Ld(),Od(),zd(),Pd()}function Pd(){if(nn!==5)return!1;var t=Ti,n=wd;wd=0;var a=tt(ji),r=St.T,c=Xt.p;try{Xt.p=32>a?32:a,St.T=null,a=Dd,Dd=null;var u=Ti,_=ji;if(nn=0,Or=Ti=null,ji=0,(Ie&6)!==0)throw Error(s(331));var b=Ie;if(Ie|=4,J0(u.current),Z0(u,u.current,_,a),Ie=b,Yo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{Xt.p=c,St.T=r,hv(t,n)}}function pv(t,n,a){n=fi(a,n),n=$f(t.stateNode,n,2),t=za(t,n,2),t!==null&&(mr(t,2),qi(t))}function Ve(t,n,a){if(t.tag===3)pv(t,t,a);else for(;n!==null;){if(n.tag===3){pv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=u0(2),r=za(n,a,2),r!==null&&(f0(a,r,n,t),mr(r,2),qi(r));break}}n=n.return}}function Id(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new WS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Rd=!0,c.add(a),t=nM.bind(null,t,n,a),n.then(t,t))}function nM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>Y()-Nc)&&(Ie&2)===0?Cs(t,0):Uc|=a,Es===Ae&&(Es=0)),qi(t)}function mv(t,n){n===0&&(n=Ll()),t=_r(t,n),t!==null&&(mr(t,n),qi(t))}function iM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),mv(t,a)}function aM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),mv(t,a)}function rM(t,n){return ne(t,n)}var Ds=null,Us=null,Bd=!1,Hc=!1,Fd=!1,ja=0;function qi(t){t!==Us&&t.next===null&&(Us===null?Ds=Us=t:Us=Us.next=t),Hc=!0,Bd||(Bd=!0,oM())}function Yo(t,n){if(!Fd&&Hc){Fd=!0;do for(var a=!1,r=Ds;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var _=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=c&~(_&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,xv(r,u))}else u=Ae,u=pr(r,r===We?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ta(r,u)||(a=!0,xv(r,u));r=r.next}while(a);Fd=!1}}function sM(){gv()}function gv(){Hc=Bd=!1;var t=0;ja!==0&&_M()&&(t=ja);for(var n=Y(),a=null,r=Ds;r!==null;){var c=r.next,u=vv(r,n);u===0?(r.next=null,a===null?Ds=c:a.next=c,c===null&&(Us=a)):(a=r,(t!==0||(u&3)!==0)&&(Hc=!0)),r=c}nn!==0&&nn!==5||Yo(t),ja!==0&&(ja=0)}function vv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-Dn(u),b=1<<_,I=c[_];I===-1?((b&a)===0||(b&r)!==0)&&(c[_]=Vu(b,n)):I<=n&&(t.expiredLanes|=b),u&=~b}if(n=We,a=Ae,a=pr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&jt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&jt(r),tt(a)){case 2:case 8:a=Yt;break;case 32:a=bt;break;case 268435456:a=Qt;break;default:a=bt}return r=_v.bind(null,t),a=ne(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&jt(r),t.callbackPriority=2,t.callbackNode=null,2}function _v(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var r=Ae;return r=pr(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(iv(t,r,n),vv(t,Y()),t.callbackNode!=null&&t.callbackNode===a?_v.bind(null,t):null)}function xv(t,n){if(Fc())return null;iv(t,n,!0)}function oM(){yM(function(){(Ie&6)!==0?ne(zt,sM):gv()})}function Hd(){if(ja===0){var t=Tr;t===0&&(t=dr,dr<<=1,(dr&261888)===0&&(dr=256)),ja=t}return ja}function yv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Pl(t)}function lM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=yv((c[Zt]||null).action),_=r.submitter;_&&(n=(n=_[Zt]||null)?yv(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var b=new Hl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var I=new FormData(c,_);Wf(a,{pending:!0,data:I,method:c.method,action:u},null,I)}}else typeof u=="function"&&(b.preventDefault(),I=new FormData(c,_),Wf(a,{pending:!0,data:I,method:c.method,action:u},u,I))},currentTarget:c}]})}}for(var Gd=0;Gd<df.length;Gd++){var Vd=df[Gd],cM=Vd.toLowerCase(),uM=Vd[0].toUpperCase()+Vd.slice(1);yi(cM,"on"+uM)}yi(qm,"onAnimationEnd"),yi(Ym,"onAnimationIteration"),yi(Wm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(xS,"onTransitionRun"),yi(yS,"onTransitionStart"),yi(SS,"onTransitionCancel"),yi(Zm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function Sv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],I=b.instance,Q=b.currentTarget;if(b=b.listener,I!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Q;try{u(c)}catch(st){kl(st)}c.currentTarget=null,u=I}else for(_=0;_<r.length;_++){if(b=r[_],I=b.instance,Q=b.currentTarget,b=b.listener,I!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Q;try{u(c)}catch(st){kl(st)}c.currentTarget=null,u=I}}}}function Te(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var r=t+"__bubble";a.has(r)||(Mv(n,t,2,!1),a.add(r))}function kd(t,n,a){var r=0;n&&(r|=4),Mv(a,t,r,n)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function Xd(t){if(!t[Gc]){t[Gc]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(fM.has(a)||kd(a,!1,t),kd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gc]||(n[Gc]=!0,kd("selectionchange",!1,n))}}function Mv(t,n,a,r){switch(f_(n)){case 2:var c=i1;break;case 8:c=a1;break;default:c=uh}a=c.bind(null,n,a,t),c=void 0,!Qu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function jd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===c)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;b!==null;){if(_=Pe(b),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=u=_;continue t}b=b.parentNode}}r=r.return}Mm(function(){var Q=u,st=Zu(a),_t=[];t:{var W=Km.get(t);if(W!==void 0){var at=Hl,It=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":at=Zy;break;case"focusin":It="focus",at=ef;break;case"focusout":It="blur",at=ef;break;case"beforeblur":case"afterblur":at=ef;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=tS;break;case qm:case Ym:case Wm:at=Hy;break;case Zm:at=nS;break;case"scroll":case"scrollend":at=zy;break;case"wheel":at=aS;break;case"copy":case"cut":case"paste":at=Vy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Rm;break;case"submit":at=Jy;break;case"toggle":case"beforetoggle":at=sS}var Kt=(n&4)!==0,ge=!Kt&&(t==="scroll"||t==="scrollend"),K=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var X=Q,it;X!==null;){var vt=X;if(it=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||it===null||K===null||(vt=go(X,K),vt!=null&&Kt.push(Zo(X,vt,it))),ge)break;X=X.return}0<Kt.length&&(W=new at(W,It,null,a,st),_t.push({event:W,listeners:Kt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&a!==Wu&&(It=a.relatedTarget||a.fromElement)&&(Pe(It)||It[le]))break t;(W||at)&&(It=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=Q,at=at?Pe(at):null,at!==null&&(ge=f(at),Kt=at.tag,at!==ge||Kt!==5&&Kt!==27&&Kt!==6)&&(at=null)):(W=null,at=Q),W!==at&&(Kt=bm,vt="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Rm,vt="onPointerLeave",K="onPointerEnter",X="pointer"),ge=W==null?It:mn(W),it=at==null?It:mn(at),It=new Kt(vt,X+"leave",W,a,st),It.target=ge,It.relatedTarget=it,vt=null,Pe(st)===Q&&(Kt=new Kt(K,X+"enter",at,a,st),Kt.target=it,Kt.relatedTarget=ge,vt=Kt),ge=vt,Kt=W&&at?B(W,at,dM):null,W!==null&&Ev(_t,It,W,Kt,!1),at!==null&&ge!==null&&Ev(_t,ge,at,Kt,!0)))}t:{if(W=Q?mn(Q):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var qt=zm;else if(Lm(W))if(Pm)qt=gS;else{qt=pS;var Re=hS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&Yu(Q.elementType)&&(qt=zm):qt=mS;if(qt&&(qt=qt(t,Q))){Om(_t,qt,a,st);break t}Re&&Re(t,W,Q)}switch(Re=Q?mn(Q):window,t){case"focusin":(Lm(Re)||Re.contentEditable==="true")&&(rs=Re,cf=Q,To=null);break;case"focusout":To=cf=rs=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,Xm(_t,a,st);break;case"selectionchange":if(_S)break;case"keydown":case"keyup":Xm(_t,a,st)}var ie;if(af)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else as?Um(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(Cm&&a.locale!=="ko"&&(as||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&as&&(ie=Em()):(Aa=st,Ju="value"in Aa?Aa.value:Aa.textContent,as=!0)),Re=Vc(Q,ue),0<Re.length&&(ue=new Am(ue,t,null,a,st),_t.push({event:ue,listeners:Re}),ie?ue.data=ie:(ie=Nm(a),ie!==null&&(ue.data=ie)))),(ie=lS?cS(t,a):uS(t,a))&&(ue=Vc(Q,"onBeforeInput"),0<ue.length&&(Re=new Am("onBeforeInput","beforeinput",null,a,st),_t.push({event:Re,listeners:ue}),Re.data=ie)),lM(_t,t,Q,a,st)}Sv(_t,n)})}function Zo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=go(t,a),c!=null&&r.unshift(Zo(t,c,u)),c=go(t,n),c!=null&&r.push(Zo(t,c,u))),t.tag===3)return r;t=t.return}return[]}function dM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ev(t,n,a,r,c){for(var u=n._reactName,_=[];a!==null&&a!==r;){var b=a,I=b.alternate,Q=b.stateNode;if(b=b.tag,I!==null&&I===r)break;b!==5&&b!==26&&b!==27||Q===null||(I=Q,c?(Q=go(a,u),Q!=null&&_.unshift(Zo(a,Q,I))):c||(Q=go(a,u),Q!=null&&_.push(Zo(a,Q,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var hM=/\r\n?/g,pM=/\u0000|\uFFFD/g;function Tv(t){return(typeof t=="string"?t:""+t).replace(hM,`
`).replace(pM,"")}function bv(t,n){return n=Tv(n),Tv(t)===n}function ke(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||es(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&es(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":ym(t,r,u);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Pl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Pl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Pl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Ol(t,"popover",r);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ol(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ly.get(a)||a,Ol(t,a,r);else return}Le=!0}function qd(t,n,a,r,c,u){switch(a){case"style":ym(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")es(t,r);else if(typeof r=="number"||typeof r=="bigint")es(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ol(t,a,r)}return}Le=!0}function Cn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var _=a[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,_,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=u=_=c=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":_=st;break;case"checked":I=st;break;case"defaultChecked":Q=st;break;case"value":u=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:ke(t,n,r,st,a,null)}}gm(t,u,b,I,Q,_,c,!1);return;case"select":Te("invalid",t),r=_=u=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":u=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:ke(t,n,c,b,a,null)}n=u,a=_,t.multiple=!!r,n!=null?ts(t,!!r,n,!1):a!=null&&ts(t,!!r,a,!0);return;case"textarea":Te("invalid",t),u=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":c=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,_,b,a,null)}_m(t,r,c,u);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,I,r,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)Te(Wo[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Q,r,a,null)}return;default:if(Yu(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&qd(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ke(t,n,b,r,a,null))}var mM={};function gM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,_=null,b=null,I=null,Q=null,st=null;for(at in a){var _t=a[at];if(a.hasOwnProperty(at)&&_t!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=_t;default:r.hasOwnProperty(at)||ke(t,n,at,null,r,_t)}}for(var W in r){var at=r[W];if(_t=a[W],r.hasOwnProperty(W)&&(at!=null||_t!=null))switch(W){case"type":at!==_t&&(Le=!0),u=at;break;case"name":at!==_t&&(Le=!0),c=at;break;case"checked":at!==_t&&(Le=!0),Q=at;break;case"defaultChecked":at!==_t&&(Le=!0),st=at;break;case"value":at!==_t&&(Le=!0),_=at;break;case"defaultValue":at!==_t&&(Le=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==_t&&ke(t,n,W,at,r,_t)}}ju(t,_,b,I,Q,st,u,c);return;case"select":at=_=b=W=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":at=I;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,I)}for(c in r)if(u=r[c],I=a[c],r.hasOwnProperty(c)&&(u!=null||I!=null))switch(c){case"value":u!==I&&(Le=!0),W=u;break;case"defaultValue":u!==I&&(Le=!0),b=u;break;case"multiple":u!==I&&(Le=!0),_=u;default:u!==I&&ke(t,n,c,u,r,I)}n=b,a=_,r=at,W!=null?ts(t,!!a,W,!1):!!r!=!!a&&(n!=null?ts(t,!!a,n,!0):ts(t,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,c)}for(_ in r)if(c=r[_],u=a[_],r.hasOwnProperty(_)&&(c!=null||u!=null))switch(_){case"value":c!==u&&(Le=!0),W=c;break;case"defaultValue":c!==u&&(Le=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&ke(t,n,_,c,r,u)}vm(t,W,at);return;case"option":for(var It in a)W=a[It],a.hasOwnProperty(It)&&W!=null&&!r.hasOwnProperty(It)&&(It==="selected"?t.selected=!1:ke(t,n,It,null,r,W));for(I in r)W=r[I],at=a[I],r.hasOwnProperty(I)&&W!==at&&(W!=null||at!=null)&&(I==="selected"?(W!==at&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):ke(t,n,I,W,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)W=a[Kt],a.hasOwnProperty(Kt)&&W!=null&&!r.hasOwnProperty(Kt)&&ke(t,n,Kt,null,r,W);for(Q in r)if(W=r[Q],at=a[Q],r.hasOwnProperty(Q)&&W!==at&&(W!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:ke(t,n,Q,W,r,at)}return;default:if(Yu(n)){for(var ge in a)W=a[ge],a.hasOwnProperty(ge)&&W!==void 0&&!r.hasOwnProperty(ge)&&qd(t,n,ge,void 0,r,W);for(st in r)W=r[st],at=a[st],!r.hasOwnProperty(st)||W===at||W===void 0&&at===void 0||qd(t,n,st,W,r,at);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&ke(t,n,K,null,r,W);for(_t in r)W=r[_t],at=a[_t],!r.hasOwnProperty(_t)||W===at||W==null&&at==null||ke(t,n,_t,W,r,at)}function Av(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,_=c.initiatorType,b=c.duration;if(u&&b&&Av(_)){for(_=0,b=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>b)break;var st=I.transferSize,_t=I.initiatorType;st&&Av(_t)&&(I=I.responseEnd,_+=st*(I<b?1:(b-Q)/(I-Q)))}if(--r,n+=8*(u+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yd=null,Wd=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function Rv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function wv(t,n,a,r){return a=Ko(a).createElement(t),a[Lt]=r,a[Zt]=n,Cn(a,t,n),Ne(a),a}function Zd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kd=null;function _M(){var t=window.event;return t&&t.type==="popstate"?t===Kd?!1:(Kd=t,!0):(Kd=null,!1)}var Qd=typeof setTimeout=="function"?setTimeout:void 0,xM=typeof clearTimeout=="function"?clearTimeout:void 0,Dv=typeof Promise=="function"?Promise:void 0,Uv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qd,yM=typeof queueMicrotask=="function"?queueMicrotask:typeof Dv<"u"?function(t){return Dv.resolve(null).then(t).catch(SM)}:Qd;function SM(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function Nv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Bs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")rh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,rh(a);for(var u=a.firstChild;u;){var _=u.nextSibling,b=u.nodeName;u[ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=_}}else a==="body"&&rh(t.ownerDocument.body);a=c}while(a);Bs(n)}function Lv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Ov(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function zv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function MM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Jd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return MM(n,a,t)}function EM(t){return t.documentElement.clientHeight}function TM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function bM(t,n,a,r,c,u,_,b,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var st=Q.startViewTransition({update:function(){var W=Q.defaultView,at=W.navigation&&W.navigation.transition,It=Q.fonts.status;r();var Kt=[];if(It==="loaded"&&(EM(Q),Q.fonts.status==="loading"&&Kt.push(Q.fonts.ready)),It=Kt.length,t!==null)for(var ge=t.suspenseyImages,K=0,X=0;X<ge.length;X++){var it=ge[X];if(!it.complete){var vt=it.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<W.innerHeight&&vt.left<W.innerWidth){if(K+=n_(it),K>jc){Kt.length=It;break}it=new Promise(TM.bind(it)),Kt.push(it)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,W]):W).then(u,u);if(c(),at)return at.finished.then(u,u);u()},types:a});Q.__reactViewTransition=st;var _t=[];return st.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var It=W[at],Kt=It.effect,ge=Kt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){_t.push(It),It=Kt.getKeyframes();for(var K=ge=void 0,X=!0,it=0;it<It.length;it++){var vt=It[it],qt=vt.width;if(ge===void 0)ge=qt;else if(ge!==qt){X=!1;break}if(qt=vt.height,K===void 0)K=qt;else if(K!==qt){X=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}X&&ge!==void 0&&K!==void 0&&(Kt.setKeyframes(It),X=getComputedStyle(Kt.target,Kt.pseudoElement),X.width!==ge||X.height!==K)&&(X=It[0],X.width=ge,X.height=K,X=It[It.length-1],X.width=ge,X.height=K,Kt.setKeyframes(It))}}_()},function(W){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&I(W)}finally{r(),c(),_()}}),st.finished.finally(function(){for(var W=0;W<_t.length;W++)_t[W].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),b()}),st}catch{return r(),c(),_(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:F({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pv(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Bv(u,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ns(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),p(this._fragmentFiber.child,!1,AM,t,b,r)}this._eventListeners=u}};function AM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Bv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Ns(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,RM,t,a,c),r.splice(n,1),u!==null&&u()}};function RM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ns(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Iv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Bv(t,n,a,r){if(t.length===0)return-1;r=Iv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Iv(u.optionsOrUseCapture)===r)return c}return-1}ii.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Fv,t,void 0,void 0)};function Fv(t,n){return t.tag===6?!1:(t=M(t),FM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,$d,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Fv(n[a],t);a--);};function $d(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Ko(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,CM,t,void 0,void 0))};function CM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,wM,t,void 0,void 0)};function wM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,DM,t,void 0,void 0);for(var a=n=0;a<bi.length;a++){var r=bi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function DM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var bi=[],th=!1;function UM(t,n,a){bi.push({fragmentInstance:t,observer:n,instance:a}),th||(th=!0,HM(function(){th=!1;var r=bi;bi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,NM,t,void 0,void 0),t};function NM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,$d,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||LM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function LM(t,n,a,r,c){var u=Pe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=B(a,u,z),n===null?n=!1:(p(n,!0,C,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=B(r,u,z),n===null?n=!1:(p(n,!0,A,u,r),u=x,L=x=null,n=u!==null)),n):!1}function Hv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,$d,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Hv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Hv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function OM(t,n){return t=M(t),Gv(t,n),!1}function Gv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Vv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var _=0,b=0;b<bi.length;b++){var I=bi[b];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(bi[_++]=I)}bi.length=_,u.observe(t)}),Gv(t,n))}function zM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?UM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function eh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":eh(a),re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function PM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function IM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function kv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function nh(t){return t.data==="$?"||t.data==="$~"}function ih(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function BM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ah=null;function Xv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function jv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function FM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function HM(t){Uv(function(){Uv(function(n){return t(n)})})}function qv(t,n,a){switch(n=Ko(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Yv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(t,n,r,null,mM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),re(t)}function rh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);re(t)}var vi=new Map,Wv=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ha=Xt.d;Xt.d={f:GM,r:VM,D:kM,C:XM,L:jM,m:qM,X:WM,S:YM,M:ZM};function GM(){var t=ha.f(),n=Pc();return t||n}function VM(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?Kg(n):ha.r(t)}var Ls=typeof document>"u"?null:document;function Zv(t,n,a){var r=Ls;if(r&&typeof n=="string"&&n){var c=ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Wv.has(c)||(Wv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function kM(t){ha.D(t),Zv("dns-prefetch",t,null)}function XM(t,n){ha.C(t,n),Zv("preconnect",t,n)}function jM(t,n,a){ha.L(t,n,a);var r=Ls;if(r&&t&&n){var c='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+ci(a.imageSizes)+'"]')):c+='[href="'+ci(t)+'"]';var u=c;switch(n){case"style":u=Os(t);break;case"script":u=zs(t)}if(!(vi.has(u)||(t=F({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),vi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Jo(u))||n==="script"&&r.querySelector($o(u))))){var _=r.createElement("link");Cn(_,"link",t),n==="style"&&(_[Ue]=!0,_.onload=_.onerror=function(){ba(_)}),Ne(_),r.head.appendChild(_)}}}function qM(t,n){ha.m(t,n);var a=Ls;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zs(t)}if(!vi.has(u)&&(t=F({rel:"modulepreload",href:t},n),vi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($o(u)))return}r=a.createElement("link"),Cn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function YM(t,n,a){ha.S(t,n,a);var r=Ls;if(r&&t){var c=Zn(r).hoistableStyles,u=Os(t);n=n||"default";var _=c.get(u);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(Jo(u)))b.loading=5;else{t=F({rel:"stylesheet",href:t,"data-precedence":n},a),(a=vi.get(u))&&sh(t,a);var I=_=r.createElement("link");Ne(I),Cn(I,"link",t),I._p=new Promise(function(Q,st){I.onload=Q,I.onerror=st}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,kc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},c.set(u,_)}}}function WM(t,n){ha.X(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,c=zs(t),u=r.get(c);u||(u=a.querySelector($o(c)),u||(t=F({src:t,async:!0},n),(n=vi.get(c))&&oh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function ZM(t,n){ha.M(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,c=zs(t),u=r.get(c);u||(u=a.querySelector($o(c)),u||(t=F({src:t,async:!0,type:"module"},n),(n=vi.get(c))&&oh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Kv(t,n,a,r){var c=(c=se.current)?Qo(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Os(a.href),n=Zn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Os(a.href);var u=Zn(c).hoistableStyles,_=u.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=c.querySelector(Jo(t)))?u._p||(_.instance=u,_.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vi.set(t,u)),KM(c,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zs(a),n=Zn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Os(t){return'href="'+ci(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function Qv(t){return F({},t,{"data-precedence":t.precedence,precedence:null})}function KM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ba.bind(null,n),Cn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zs(t){return'[src="'+ci(t)+'"]'}function $o(t){return"script[async]"+t}function Jv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var c=F({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",c),kc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Os(a.href);var u=t.querySelector(Jo(c));if(u)return n.state.loading|=4,n.instance=u,Ne(u),u;r=Qv(a),(c=vi.get(c))&&sh(r,c),u=(t.ownerDocument||t).createElement("link"),Ne(u);var _=u;return _._p=new Promise(function(b,I){_.onload=b,_.onerror=I}),Cn(u,"link",r),n.state.loading|=4,kc(u,a.precedence,t),n.instance=u;case"script":return u=zs(a.src),(c=t.querySelector($o(u)))?(n.instance=c,Ne(c),c):(r=a,(c=vi.get(u))&&(r=F({},a),oh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ne(c),Cn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,kc(r,a.precedence,t));return n.instance}function kc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)u=b;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function oh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Xc=null;function $v(t,n,a){if(Xc===null){var r=new Map,c=Xc=new Map;c.set(a,r)}else c=Xc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[ze]||u[Lt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(u):r.set(_,[u])}}return r}function lh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function QM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function t_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function e_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function n_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function i_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=n_(n),t.suspenseyImages.push(n)),t=t1.bind(t),n.decode().then(t,t))}function JM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Os(r.href),u=n.querySelector(Jo(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ne(u);return}u=n.ownerDocument||n,r=Qv(r),(c=vi.get(c))&&sh(r,c),u=u.createElement("link"),Ne(u);var _=u;_._p=new Promise(function(b,I){_.onload=b,_.onerror=I}),Cn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var jc=0;function $M(t,n){return t.stylesheets&&t.count===0&&Yc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Yc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&jc===0&&(jc=62500*vM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Yc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>jc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function a_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Yc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,a_(this)}function t1(){this.imgCount--,a_(this)}var qc=null;function Yc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,qc=new Map,n.forEach(e1,t),qc=null,tl.call(t))}function e1(t,n){if(!(n.state.loading&4)){var a=qc.get(t);if(a)var r=a.get(null);else{a=new Map,qc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var _=c[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),u=a.get(_)||r,u===r&&a.set(null,c),a.set(_,c),this.count++,r=tl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Ps={$$typeof:rt,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function n1(t,n,a,r,c,u,_,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mo(0),this.hiddenUpdates=mo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function r_(t,n,a,r,c,u,_,b,I,Q,st,_t){return t=new n1(t,n,a,_,I,Q,st,_t,b),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=Ef(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Rf(u),t}function s_(t){return t?(t=ls,t):ls}function o_(t,n,a,r,c,u){c=s_(c),r.context===null?r.context=c:r.pendingContext=c,r=Oa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=za(t,r,n),a!==null&&(qn(a,t,n),Uo(a,t,n))}function l_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ch(t,n){l_(t,n),(t=t.alternate)&&l_(t,n)}function c_(t){if(t.tag===13||t.tag===31){var n=_r(t,67108864);n!==null&&qn(n,t,67108864),ch(t,67108864)}}function u_(t){if(t.tag===13||t.tag===31){var n=ni();n=ht(n);var a=_r(t,n);a!==null&&qn(a,t,n),ch(t,n)}}var Is=!0;function i1(t,n,a,r){var c=St.T;St.T=null;var u=Xt.p;try{Xt.p=2,uh(t,n,a,r)}finally{Xt.p=u,St.T=c}}function a1(t,n,a,r){var c=St.T;St.T=null;var u=Xt.p;try{Xt.p=8,uh(t,n,a,r)}finally{Xt.p=u,St.T=c}}function uh(t,n,a,r){if(Is){var c=fh(r);if(c===null)jd(t,n,r,Wc,a),d_(t,r);else if(s1(c,t,n,a,r))r.stopPropagation();else if(d_(t,r),n&4&&-1<r1.indexOf(t)){for(;c!==null;){var u=ye(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=li(u.pendingLanes);if(_!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var I=1<<31-Dn(_);b.entanglements[1]|=I,_&=~I}qi(u),(Ie&6)===0&&(Lc=Y()+500,Yo(0))}}break;case 31:case 13:b=_r(u,2),b!==null&&qn(b,u,2),Pc(),ch(u,2)}if(u=fh(r),u===null&&jd(t,n,r,Wc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else jd(t,n,r,null,a)}}function fh(t){return t=Zu(t),dh(t)}var Wc=null;function dh(t){if(Wc=null,t=Pe(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Wc=t,null}function f_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case zt:return 2;case Yt:return 8;case bt:case yt:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var hh=!1,Ya=null,Wa=null,Za=null,el=new Map,nl=new Map,Ka=[],r1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d_(t,n){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ye(n),n!==null&&c_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function s1(t,n,a,r,c){switch(n){case"focusin":return Ya=il(Ya,t,n,a,r,c),!0;case"dragenter":return Wa=il(Wa,t,n,a,r,c),!0;case"mouseover":return Za=il(Za,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return el.set(u,il(el.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,nl.set(u,il(nl.get(u)||null,t,n,a,r,c)),!0}return!1}function h_(t){var n=Pe(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Ht(t.priority,function(){u_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ht(t.priority,function(){u_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=fh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Wu=r,a.target.dispatchEvent(r),Wu=null}else return n=ye(a),n!==null&&c_(n),t.blockedOn=a,!1;n.shift()}return!0}function p_(t,n,a){Zc(t)&&a.delete(n)}function o1(){hh=!1,Ya!==null&&Zc(Ya)&&(Ya=null),Wa!==null&&Zc(Wa)&&(Wa=null),Za!==null&&Zc(Za)&&(Za=null),el.forEach(p_),nl.forEach(p_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,hh||(hh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,o1)))}var Qc=null;function m_(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(dh(r||a)===null)continue;break}var u=ye(a);u!==null&&(t.splice(n,3),n-=3,Wf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Bs(t){function n(I){return Kc(I,t)}Ya!==null&&Kc(Ya,t),Wa!==null&&Kc(Wa,t),Za!==null&&Kc(Za,t),el.forEach(n),nl.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)h_(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],_=c[Zt]||null;if(typeof u=="function")_||m_(a);else if(_){var b=null;if(u&&u.hasAttribute("formAction")){if(c=u,_=u[Zt]||null)b=_.formAction;else if(dh(c)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),m_(a)}}}function g_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function ph(t){this._internalRoot=t}Jc.prototype.render=ph.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ni();o_(a,r,t,n,null,null)},Jc.prototype.unmount=ph.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;o_(t.current,2,null,t,null,null),Pc(),n[le]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Rt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&h_(t)}};var v_=e.version;if(v_!=="19.3.1")throw Error(s(527,v_,"19.3.1"));Xt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var l1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{be=$c.inject(l1),en=$c}catch{}}return rl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=s0,u=o0,_=l0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=r_(t,1,!1,null,null,a,r,null,c,u,_,g_),t[le]=n.current,Xd(t),new ph(n)},rl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=s0,_=o0,b=l0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=r_(t,1,!0,n,a??null,r,c,I,u,_,b,g_),n.context=s_(null),a=n.current,r=ni(),r=ht(r),c=Oa(r),c.callback=null,za(a,c,r),a=r,n.current.lanes=a,mr(n,a),qi(n),t[le]=n.current,Xd(t),new Jc(n)},rl.version="19.3.1",rl}var C_;function S1(){if(C_)return vh.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vh.exports=y1(),vh.exports}var M1=S1();const E1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),T1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),w_=o=>{const e=T1(o);return e.charAt(0).toUpperCase()+e.slice(1)},zx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),b1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var A1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const R1=Jt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},g)=>Jt.createElement("svg",{ref:g,...A1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:zx("lucide",l),...!f&&!b1(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,v])=>Jt.createElement(m,v)),...Array.isArray(f)?f:[f]]));const _e=(o,e)=>{const i=Jt.forwardRef(({className:s,...l},f)=>Jt.createElement(R1,{ref:f,iconNode:e,className:zx(`lucide-${E1(w_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=w_(o),i};const C1=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],w1=_e("arrow-down",C1);const D1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Px=_e("arrow-right",D1);const U1=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],N1=_e("arrow-up",U1);const L1=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],O1=_e("bike",L1);const z1=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],P1=_e("bus",z1);const I1=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],B1=_e("calendar-days",I1);const F1=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],H1=_e("car-front",F1);const G1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],pl=_e("check",G1);const V1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Cu=_e("chevron-down",V1);const k1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],X1=_e("chevron-right",k1);const j1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],q1=_e("circle-question-mark",j1);const Y1=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],W1=_e("clipboard-paste",Y1);const Z1=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],K1=_e("clock-3",Z1);const Q1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],J1=_e("copy",Q1);const $1=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Ix=_e("download",$1);const tE=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],eE=_e("ellipsis",tE);const nE=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],iE=_e("file-text",nE);const aE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],rE=_e("footprints",aE);const sE=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],oE=_e("gauge",sE);const lE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],cE=_e("grip-vertical",lE);const uE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],fE=_e("list",uE);const dE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],D_=_e("loader-circle",dE);const hE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],wu=_e("map-pin",hE);const pE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],mE=_e("maximize",pE);const gE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],vE=_e("minimize",gE);const _E=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],xE=_e("pause",_E);const yE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],SE=_e("plane",yE);const ME=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],EE=_e("play",ME);const TE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Bx=_e("plus",TE);const bE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],AE=_e("rectangle-horizontal",bE);const RE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],CE=_e("rectangle-vertical",RE);const wE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Fx=_e("rotate-ccw",wE);const DE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],U_=_e("search",DE);const UE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],NE=_e("shield-check",UE);const LE=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],OE=_e("ship",LE);const zE=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],PE=_e("sliders-horizontal",zE);const IE=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],BE=_e("sparkles",IE);const FE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],HE=_e("square",FE);const GE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],VE=_e("train-front",GE);const kE=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],XE=_e("trash-2",kE);const jE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Hx=_e("x",jE),Du=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],zu=[.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,5],qE=[5,10,15,20,25,30,35,40,45,50,55,60];function N_(o){return Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0")}const vl=120,Pu=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],YE=new Intl.DisplayNames(["en"],{type:"region"}),$p=o=>o?YE.of(o)||o:"Custom location",Gx=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",Sh=o=>o[5]||o[0];function Iu(o,e){const i=Math.PI/180,s=Math.sin((e[2]-o[2])*i/2)**2+Math.cos(o[2]*i)*Math.cos(e[2]*i)*Math.sin((e[3]-o[3])*i/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const Vx=o=>o.slice(1).reduce((e,i,s)=>e+Iu(o[s].place,i.place),0);function kx(o,{seconds:e,summary:i}){const s=e-(i?.5:0),l=o.slice(1).map((p,y)=>{const S=Iu(o[y].place,p.place),E=zu.includes(p.speed??1)?p.speed??1:1;return(1+.48*Math.min(1,Math.sqrt(S/8800)))/E}),f=Math.max(l.length,Math.round(30*(s-Math.min(1.25,s*.13))));if(f===l.length)return{end:s,duration:f/30,frames:l.map(()=>1)};let d=f,h=l.reduce((p,y)=>p+y,0);for(const p of[...l].sort((y,S)=>y-S)){if(p*d>=h)break;d--,h-=p}let g=0,m=0;const v=l.map(p=>{g+=Math.max(1,p*d/h);const y=Math.round(g),S=y-m;return m=y,S});return{end:s,duration:f/30,frames:v}}const np=o=>Math.round(o).toLocaleString("en-US"),Uu=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let Xx=[];const WE=[["16th St. Mission","US",37.765062,-122.419694,"CA"],["Oaks Card Club Emeryville","US",37.83195,-122.28046,"CA"],["Uber HQ Mission Bay","US",37.77004,-122.38879,"CA"],["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],ZE={"16th street mission":"16th st mission","16th st/mission":"16th st mission","oaks card club":"oaks card club emeryville",nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function KE(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();Xx=[...Pu.map(i=>i.place),...e,...WE].map(i=>({p:i,n:Uu(i[0]),detail:Uu(i[6]||"")}))}const ml=o=>!o[1]||o[7]==="gps",Nu=o=>[o[0],o[1]].filter(Boolean).join(", "),L_=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:15}),gl=o=>L_.format(o[2])+", "+L_.format(o[3]),QE=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/;function ip(o,e){const i=e.trim().replaceAll("−","-").match(QE);if(!i)throw Error("Enter latitude, longitude in decimal degrees, e.g. 37.76506, -122.41969.");const s=Number(i[1]),l=Number(i[2]);if(Math.abs(s)>90)throw Error("Latitude must be between −90 and 90. Enter latitude first.");if(Math.abs(l)>180)throw Error("Longitude must be between −180 and 180.");const f=o.trim()||"GPS pin";if(f.length>100||/[|@→\r\n]|->/.test(f)||f.endsWith("\\"))throw Error("Use a name of up to 100 characters without itinerary separators.");const d=f.match(/^(.+),\s*([a-z]{2})$/i);return d?[d[1].trim(),d[2].toUpperCase(),s,l,"","","","gps"]:[f,"",s,l]}function jx(o){const e=o.lastIndexOf("@");if(e>=0)return ip(o.slice(0,e),o.slice(e+1));if(/^[+−\d.-][\d.]*\s*,/.test(o.trim()))return ip("",o)}function qx(o,e=!1){try{const h=jx(o);if(h)return[h]}catch{return[]}const[i,...s]=Uu(o).split(",").map(h=>h.trim());if(!i)return[];const l=i.toUpperCase(),f=[];for(const{p:h,n:g,detail:m}of Xx){const v=g===i||g===ZE[i],p=h[5],y=p===l,S=p?.startsWith(l);if(!y&&!v&&(e||!g.startsWith(i)&&!S&&!(i.length>2&&(m.includes(i)||g.includes(i))))||!s.every(R=>!R||h[1].toLowerCase()===R||h[4]?.toLowerCase()===R||Uu($p(h[1]))===R||{uk:"GB",usa:"US",uae:"AE"}[R]===h[1]))continue;let E=6;y?E=-1:v?E=p?2:g===i?0:1:S?E=3:g.startsWith(i)&&(E=p?5:4),f.push([E,h])}f.sort((h,g)=>h[0]-g[0]);const d=[];for(const[,h]of f)if(d.some(g=>h[5]?h[5]===g[5]:!g[5]&&g[0]===h[0]&&g[1]===h[1]&&Iu(g,h)<12)||d.push(h),d.length===9)break;return d}const ap=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,O_=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For stations, venues and other custom stops, use Name, CC @ latitude, longitude with decimal GPS coordinates I provide. The two-letter country code is optional. For example, | 16th St. Mission, US @ 37.765062, -122.419694 | Train. Ask me for missing coordinates if needed. Never guess coordinates.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${zu.map(o=>o+"x").join(", ")}.

Example output:
${ap}

My travel notes:
[Paste your notes here]`,tu=o=>o.map(({place:e,date:i,mode:s,speed:l},f)=>[i,e[5]||(ml(e)?Nu(e)+" @ "+gl(e):[e[0],e[4],e[1]].filter(Boolean).join(", ")),f?s:"Start",...f&&l&&l!==1?[l+"x"]:[]].join(" | ")).join(`
`);function JE(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/&(?:#x0*(?:20|a0)|#0*(?:32|160)|nbsp);/gi," ").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(s=>s.trim()).filter(Boolean);if(e.length<2||e.length>vl)throw Error("Enter 2–"+vl+" stops, one per line or separated by arrows.");const i=new Map;return e.map((s,l)=>{const f=s.split("|").map(R=>R.trim()),[d,h,g]=f.length===1?["",s,"Flight"]:f,m=R=>{throw Error("Stop "+(l+1)+" — "+R)};[1,3,4].includes(f.length)||m("Use date | place | mode with an optional speed.");const v=(f[3]||"1").replace(/\s*[x×]$/i,""),p=zu.find(R=>R===Number(v));(!p||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(v))&&m("Choose a supported speed from 0.25x to 5x."),!l&&p!==1&&m("Set speed on the destination, after the start."),d&&(!/^\d{4}-\d{2}-\d{2}$/.test(d)||isNaN(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)&&m("Use YYYY-MM-DD or leave the date blank.");const y=Du.find(R=>R.toLowerCase()===g?.toLowerCase());!y&&!(l===0&&g?.toLowerCase()==="start")&&m("Use "+Du.join(", ")+".");let S;try{S=jx(h)}catch(R){m(R.message)}S&&h.includes("@")&&i.set(Nu(S).toLowerCase(),S);const E=S??qx(h,!0)[0]??i.get(h.toLowerCase());return E?{place:E,date:d,mode:y||"Flight",speed:p??1}:m(`Cannot find “${h}”. Try a city, airport code or “${h} @ latitude, longitude”.`)})}const tm="180",$E=0,z_=1,tT=2,Yx=1,eT=2,xa=3,ur=0,Wn=1,Wi=2,lr=0,no=1,P_=2,I_=3,B_=4,nT=5,jr=100,iT=101,aT=102,rT=103,sT=104,oT=200,lT=201,cT=202,uT=203,rp=204,sp=205,fT=206,dT=207,hT=208,pT=209,mT=210,gT=211,vT=212,_T=213,xT=214,op=0,lp=1,cp=2,ao=3,up=4,fp=5,dp=6,hp=7,Wx=0,yT=1,ST=2,cr=0,MT=1,ET=2,TT=3,bT=4,AT=5,RT=6,CT=7,Zx=300,ro=301,so=302,pp=303,mp=304,Bu=306,_l=1e3,Yr=1001,gp=1002,si=1003,wT=1004,eu=1005,Ni=1006,Mh=1007,Wr=1008,Ma=1009,Kx=1010,Qx=1011,xl=1012,em=1013,Kr=1014,ya=1015,Al=1016,nm=1017,im=1018,yl=1020,Jx=35902,$x=35899,ty=1021,ey=1022,Li=1023,Sl=1026,Ml=1027,am=1028,rm=1029,ny=1030,sm=1031,om=1033,Eu=33776,Tu=33777,bu=33778,Au=33779,vp=35840,_p=35841,xp=35842,yp=35843,Sp=36196,Mp=37492,Ep=37496,Tp=37808,bp=37809,Ap=37810,Rp=37811,Cp=37812,wp=37813,Dp=37814,Up=37815,Np=37816,Lp=37817,Op=37818,zp=37819,Pp=37820,Ip=37821,Bp=36492,Fp=36494,Hp=36495,Gp=36283,Vp=36284,kp=36285,Xp=36286,DT=3200,UT=3201,NT=0,LT=1,rr="",xi="srgb",oo="srgb-linear",Lu="linear",qe="srgb",Fs=7680,F_=519,OT=512,zT=513,PT=514,iy=515,IT=516,BT=517,FT=518,HT=519,H_=35044,G_="300 es",Zi=2e3,Ou=2001;class uo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=Math.PI/180,jp=180/Math.PI;function Rl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function GT(o,e){return(o%e+e)%e}function Th(o,e,i){return(1-i)*o+i*e}function sl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,i=0){He.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let g=s[l+0],m=s[l+1],v=s[l+2],p=s[l+3];const y=f[d+0],S=f[d+1],E=f[d+2],R=f[d+3];if(h===0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(h===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=R;return}if(p!==R||g!==y||m!==S||v!==E){let M=1-h;const x=g*y+m*S+v*E+p*R,L=x>=0?1:-1,C=1-x*x;if(C>Number.EPSILON){const z=Math.sqrt(C),B=Math.atan2(z,x*L);M=Math.sin(M*B)/z,h=Math.sin(h*B)/z}const A=h*L;if(g=g*M+y*A,m=m*M+S*A,v=v*M+E*A,p=p*M+R*A,M===1-h){const z=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=z,m*=z,v*=z,p*=z}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],g=s[l+1],m=s[l+2],v=s[l+3],p=f[d],y=f[d+1],S=f[d+2],E=f[d+3];return e[i]=h*E+v*p+g*S-m*y,e[i+1]=g*E+v*y+m*p-h*S,e[i+2]=m*E+v*S+h*y-g*p,e[i+3]=v*E-h*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),v=h(l/2),p=h(f/2),y=g(s/2),S=g(l/2),E=g(f/2);switch(d){case"XYZ":this._x=y*v*p+m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p-y*S*E;break;case"YXZ":this._x=y*v*p+m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p+y*S*E;break;case"ZXY":this._x=y*v*p-m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p-y*S*E;break;case"ZYX":this._x=y*v*p-m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p+y*S*E;break;case"YZX":this._x=y*v*p+m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p-y*S*E;break;case"XZY":this._x=y*v*p-m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],v=i[6],p=i[10],y=s+h+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(f-m)*S,this._z=(d-l)*S}else if(s>h&&s>p){const S=2*Math.sqrt(1+s-h-p);this._w=(v-g)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(f+m)/S}else if(h>p){const S=2*Math.sqrt(1+h-s-p);this._w=(f-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+p-s-h);this._w=(d-l)/S,this._x=(f+m)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,v=i._w;return this._x=s*v+d*h+l*m-f*g,this._y=l*v+d*g+f*h-s*m,this._z=f*v+d*m+s*g-l*h,this._w=d*v-s*h-l*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,h),p=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=l*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,s=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(V_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(V_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*l-h*s),v=2*(h*i-f*l),p=2*(f*s-d*i);return this.x=i+g*m+d*p-h*v,this.y=s+g*v+h*m-f*p,this.z=l+g*p+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-s*g,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bh=new lt,V_=new Cl;class ve{constructor(e,i,s,l,f,d,h,g,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m)}set(e,i,s,l,f,d,h,g,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],v=s[4],p=s[7],y=s[2],S=s[5],E=s[8],R=l[0],M=l[3],x=l[6],L=l[1],C=l[4],A=l[7],z=l[2],B=l[5],F=l[8];return f[0]=d*R+h*L+g*z,f[3]=d*M+h*C+g*B,f[6]=d*x+h*A+g*F,f[1]=m*R+v*L+p*z,f[4]=m*M+v*C+p*B,f[7]=m*x+v*A+p*F,f[2]=y*R+S*L+E*z,f[5]=y*M+S*C+E*B,f[8]=y*x+S*A+E*F,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8];return i*d*v-i*h*m-s*f*v+s*h*g+l*f*m-l*d*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=v*d-h*m,y=h*g-v*f,S=m*f-d*g,E=i*p+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=p*R,e[1]=(l*m-v*s)*R,e[2]=(h*s-l*d)*R,e[3]=y*R,e[4]=(v*i-l*g)*R,e[5]=(l*f-h*i)*R,e[6]=S*R,e[7]=(s*g-m*i)*R,e[8]=(d*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-l*m,l*g,-l*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Ah.makeScale(e,i)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ah.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ah=new ve;function ay(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function El(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function VT(){const o=El("canvas");return o.style.display="block",o}const k_={};function Tl(o){o in k_||(k_[o]=!0,console.warn(o))}function kT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const X_=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j_=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XT(){const o={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=io(l.r),l.g=io(l.g),l.b=io(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===rr?Lu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Tl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Tl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[oo]:{primaries:e,whitePoint:s,transfer:Lu,toXYZ:X_,fromXYZ:j_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:X_,fromXYZ:j_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Oe=XT();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function io(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hs;class jT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Hs===void 0&&(Hs=El("canvas")),Hs.width=e.width,Hs.height=e.height;const l=Hs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Hs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=El("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qT=0;class lm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qT++}),this.uuid=Rl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Rh(l[d].image)):f.push(Rh(l[d]))}else f=Rh(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Rh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let YT=0;const Ch=new lt;class zn extends uo{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Yr,l=Yr,f=Ni,d=Wr,h=Li,g=Ma,m=zn.DEFAULT_ANISOTROPY,v=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=Rl(),this.name="",this.source=new lm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Zx;zn.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,i=0,s=0,l=1){Je.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const g=e.elements,m=g[0],v=g[4],p=g[8],y=g[1],S=g[5],E=g[9],R=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(p-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(p+R)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const C=(m+1)/2,A=(S+1)/2,z=(x+1)/2,B=(v+y)/4,F=(p+R)/4,q=(E+M)/4;return C>A&&C>z?C<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(C),l=B/s,f=F/s):A>z?A<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(A),s=B/l,f=q/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=F/f,l=q/f),this.set(s,l,f,i),this}let L=Math.sqrt((M-E)*(M-E)+(p-R)*(p-R)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(p-R)/L,this.z=(y-v)/L,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class WT extends uo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Je(0,0,e,i),this.scissorTest=!1,this.viewport=new Je(0,0,e,i);const l={width:e,height:i,depth:s.depth},f=new zn(l);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new lm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends WT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ry extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ZT extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nu.copy(s.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),iu.subVectors(this.max,ol),Gs.subVectors(e.a,ol),Vs.subVectors(e.b,ol),ks.subVectors(e.c,ol),Ja.subVectors(Vs,Gs),$a.subVectors(ks,Vs),Pr.subVectors(Gs,ks);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Pr.z,Pr.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Pr.z,0,-Pr.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Pr.y,Pr.x,0];return!wh(i,Gs,Vs,ks,iu)||(i=[1,0,0,0,1,0,0,0,1],!wh(i,Gs,Vs,ks,iu))?!1:(au.crossVectors(Ja,$a),i=[au.x,au.y,au.z],wh(i,Gs,Vs,ks,iu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Ai=new lt,nu=new wl,Gs=new lt,Vs=new lt,ks=new lt,Ja=new lt,$a=new lt,Pr=new lt,ol=new lt,iu=new lt,au=new lt,Ir=new lt;function wh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=l.x*Math.abs(Ir.x)+l.y*Math.abs(Ir.y)+l.z*Math.abs(Ir.z),g=e.dot(Ir),m=i.dot(Ir),v=s.dot(Ir);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>h)return!1}return!0}const KT=new wl,ll=new lt,Dh=new lt;class cm{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):KT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);const i=ll.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ll,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(Dh)),this.expandByPoint(ll.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ma=new lt,Uh=new lt,ru=new lt,tr=new lt,Nh=new lt,su=new lt,Lh=new lt;class QT{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Uh.copy(e).add(i).multiplyScalar(.5),ru.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(Uh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(ru),h=tr.dot(this.direction),g=-tr.dot(ru),m=tr.lengthSq(),v=Math.abs(1-d*d);let p,y,S,E;if(v>0)if(p=d*g-h,y=d*h-g,E=f*v,p>=0)if(y>=-E)if(y<=E){const R=1/v;p*=R,y*=R,S=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y<=-E?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m):y<=E?(p=0,y=Math.min(Math.max(-f,-g),f),S=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Uh).addScaledVector(ru,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),l=ma.dot(ma)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(h=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||h>l)||((h>s||s!==s)&&(s=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,s,l,f){Nh.subVectors(i,e),su.subVectors(s,e),Lh.crossVectors(Nh,su);let d=this.direction.dot(Lh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const g=h*this.direction.dot(su.crossVectors(tr,su));if(g<0)return null;const m=h*this.direction.dot(Nh.cross(tr));if(m<0||g+m>d)return null;const v=-h*tr.dot(Lh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(e,i,s,l,f,d,h,g,m,v,p,y,S,E,R,M){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m,v,p,y,S,E,R,M)}set(e,i,s,l,f,d,h,g,m,v,p,y,S,E,R,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=m,x[6]=v,x[10]=p,x[14]=y,x[3]=S,x[7]=E,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Xs.setFromMatrixColumn(e,0).length(),f=1/Xs.setFromMatrixColumn(e,1).length(),d=1/Xs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(l),m=Math.sin(l),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=d*v,S=d*p,E=h*v,R=h*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=S+E*m,i[5]=y-R*m,i[9]=-h*g,i[2]=R-y*m,i[6]=E+S*m,i[10]=d*g}else if(e.order==="YXZ"){const y=g*v,S=g*p,E=m*v,R=m*p;i[0]=y+R*h,i[4]=E*h-S,i[8]=d*m,i[1]=d*p,i[5]=d*v,i[9]=-h,i[2]=S*h-E,i[6]=R+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*v,S=g*p,E=m*v,R=m*p;i[0]=y-R*h,i[4]=-d*p,i[8]=E+S*h,i[1]=S+E*h,i[5]=d*v,i[9]=R-y*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*v,S=d*p,E=h*v,R=h*p;i[0]=g*v,i[4]=E*m-S,i[8]=y*m+R,i[1]=g*p,i[5]=R*m+y,i[9]=S*m-E,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,S=d*m,E=h*g,R=h*m;i[0]=g*v,i[4]=R-y*p,i[8]=E*p+S,i[1]=p,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=S*p+E,i[10]=y-R*p}else if(e.order==="XZY"){const y=d*g,S=d*m,E=h*g,R=h*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=y*p+R,i[5]=d*v,i[9]=S*p-E,i[2]=E*p-S,i[6]=h*v,i[10]=R*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(JT,e,$T)}lookAt(e,i,s){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),er.crossVectors(s,ai),er.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),er.crossVectors(s,ai)),er.normalize(),ou.crossVectors(ai,er),l[0]=er.x,l[4]=ou.x,l[8]=ai.x,l[1]=er.y,l[5]=ou.y,l[9]=ai.y,l[2]=er.z,l[6]=ou.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],v=s[1],p=s[5],y=s[9],S=s[13],E=s[2],R=s[6],M=s[10],x=s[14],L=s[3],C=s[7],A=s[11],z=s[15],B=l[0],F=l[4],q=l[8],U=l[12],D=l[1],V=l[5],et=l[9],ot=l[13],ct=l[2],rt=l[6],j=l[10],ft=l[14],Z=l[3],xt=l[7],G=l[11],pt=l[15];return f[0]=d*B+h*D+g*ct+m*Z,f[4]=d*F+h*V+g*rt+m*xt,f[8]=d*q+h*et+g*j+m*G,f[12]=d*U+h*ot+g*ft+m*pt,f[1]=v*B+p*D+y*ct+S*Z,f[5]=v*F+p*V+y*rt+S*xt,f[9]=v*q+p*et+y*j+S*G,f[13]=v*U+p*ot+y*ft+S*pt,f[2]=E*B+R*D+M*ct+x*Z,f[6]=E*F+R*V+M*rt+x*xt,f[10]=E*q+R*et+M*j+x*G,f[14]=E*U+R*ot+M*ft+x*pt,f[3]=L*B+C*D+A*ct+z*Z,f[7]=L*F+C*V+A*rt+z*xt,f[11]=L*q+C*et+A*j+z*G,f[15]=L*U+C*ot+A*ft+z*pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],v=e[2],p=e[6],y=e[10],S=e[14],E=e[3],R=e[7],M=e[11],x=e[15];return E*(+f*g*p-l*m*p-f*h*y+s*m*y+l*h*S-s*g*S)+R*(+i*g*S-i*m*y+f*d*y-l*d*S+l*m*v-f*g*v)+M*(+i*m*p-i*h*S-f*d*p+s*d*S+f*h*v-s*m*v)+x*(-l*h*v-i*g*p+i*h*y+l*d*p-s*d*y+s*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],v=e[8],p=e[9],y=e[10],S=e[11],E=e[12],R=e[13],M=e[14],x=e[15],L=p*M*m-R*y*m+R*g*S-h*M*S-p*g*x+h*y*x,C=E*y*m-v*M*m-E*g*S+d*M*S+v*g*x-d*y*x,A=v*R*m-E*p*m+E*h*S-d*R*S-v*h*x+d*p*x,z=E*p*g-v*R*g-E*h*y+d*R*y+v*h*M-d*p*M,B=i*L+s*C+l*A+f*z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/B;return e[0]=L*F,e[1]=(R*y*f-p*M*f-R*l*S+s*M*S+p*l*x-s*y*x)*F,e[2]=(h*M*f-R*g*f+R*l*m-s*M*m-h*l*x+s*g*x)*F,e[3]=(p*g*f-h*y*f-p*l*m+s*y*m+h*l*S-s*g*S)*F,e[4]=C*F,e[5]=(v*M*f-E*y*f+E*l*S-i*M*S-v*l*x+i*y*x)*F,e[6]=(E*g*f-d*M*f-E*l*m+i*M*m+d*l*x-i*g*x)*F,e[7]=(d*y*f-v*g*f+v*l*m-i*y*m-d*l*S+i*g*S)*F,e[8]=A*F,e[9]=(E*p*f-v*R*f-E*s*S+i*R*S+v*s*x-i*p*x)*F,e[10]=(d*R*f-E*h*f+E*s*m-i*R*m-d*s*x+i*h*x)*F,e[11]=(v*h*f-d*p*f-v*s*m+i*p*m+d*s*S-i*h*S)*F,e[12]=z*F,e[13]=(v*R*l-E*p*l+E*s*y-i*R*y-v*s*M+i*p*M)*F,e[14]=(E*h*l-d*R*l-E*s*g+i*R*g+d*s*M-i*h*M)*F,e[15]=(d*p*l-v*h*l+v*s*g-i*p*g-d*s*y+i*h*y)*F,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-l*g,m*g+l*h,0,m*h+l*g,v*h+s,v*g-l*d,0,m*g-l*h,v*g+l*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,v=d+d,p=h+h,y=f*m,S=f*v,E=f*p,R=d*v,M=d*p,x=h*p,L=g*m,C=g*v,A=g*p,z=s.x,B=s.y,F=s.z;return l[0]=(1-(R+x))*z,l[1]=(S+A)*z,l[2]=(E-C)*z,l[3]=0,l[4]=(S-A)*B,l[5]=(1-(y+x))*B,l[6]=(M+L)*B,l[7]=0,l[8]=(E+C)*F,l[9]=(M-L)*F,l[10]=(1-(y+R))*F,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Xs.set(l[0],l[1],l[2]).length();const d=Xs.set(l[4],l[5],l[6]).length(),h=Xs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ri.copy(this);const m=1/f,v=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=v,Ri.elements[5]*=v,Ri.elements[6]*=v,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,i.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2*f/(i-e),p=2*f/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let E,R;if(g)E=f/(d-f),R=d*f/(d-f);else if(h===Zi)E=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Ou)E=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,v=2/(i-e),p=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,R;if(g)E=1/(d-f),R=d/(d-f);else if(h===Zi)E=-2/(d-f),R=-(d+f)/(d-f);else if(h===Ou)E=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Xs=new lt,Ri=new vn,JT=new lt(0,0,0),$T=new lt(1,1,1),er=new lt,ou=new lt,ai=new lt,q_=new vn,Y_=new Cl;class Ea{constructor(e=0,i=0,s=0,l=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],m=l[5],v=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return q_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Y_.setFromEuler(this),this.setFromQuaternion(Y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class sy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tb=0;const W_=new lt,js=new Cl,ga=new vn,lu=new lt,cl=new lt,eb=new lt,nb=new Cl,Z_=new lt(1,0,0),K_=new lt(0,1,0),Q_=new lt(0,0,1),J_={type:"added"},ib={type:"removed"},qs={type:"childadded",child:null},Oh={type:"childremoved",child:null};class oi extends uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Rl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new lt,i=new Ea,s=new Cl,l=new lt(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new ve}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Z_,e)}rotateY(e){return this.rotateOnAxis(K_,e)}rotateZ(e){return this.rotateOnAxis(Q_,e)}translateOnAxis(e,i){return W_.copy(e).applyQuaternion(this.quaternion),this.position.add(W_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Z_,e)}translateY(e){return this.translateOnAxis(K_,e)}translateZ(e){return this.translateOnAxis(Q_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?lu.copy(e):lu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(cl,lu,this.up):ga.lookAt(lu,cl,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),js.setFromRotationMatrix(ga),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J_),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ib),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J_),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,nb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),v=d(e.images),p=d(e.shapes),y=d(e.skeletons),S=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const g=[];for(const m in h){const v=h[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}oi.DEFAULT_UP=new lt(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new lt,va=new lt,zh=new lt,_a=new lt,Ys=new lt,Ws=new lt,$_=new lt,Ph=new lt,Ih=new lt,Bh=new lt,Fh=new Je,Hh=new Je,Gh=new Je;class Ui{constructor(e=new lt,i=new lt,s=new lt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ci.subVectors(e,i),l.cross(Ci);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ci.subVectors(l,i),va.subVectors(s,i),zh.subVectors(e,i);const d=Ci.dot(Ci),h=Ci.dot(va),g=Ci.dot(zh),m=va.dot(va),v=va.dot(zh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,S=(m*g-h*v)*y,E=(d*v-h*g)*y;return f.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,i,s,l,f,d,h,g){return this.getBarycoord(e,i,s,l,_a)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,_a.x),g.addScaledVector(d,_a.y),g.addScaledVector(h,_a.z),g)}static getInterpolatedAttribute(e,i,s,l,f,d){return Fh.setScalar(0),Hh.setScalar(0),Gh.setScalar(0),Fh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Fh,f.x),d.addScaledVector(Hh,f.y),d.addScaledVector(Gh,f.z),d}static isFrontFacing(e,i,s,l){return Ci.subVectors(s,i),va.subVectors(e,i),Ci.cross(va).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ci.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;Ys.subVectors(l,s),Ws.subVectors(f,s),Ph.subVectors(e,s);const g=Ys.dot(Ph),m=Ws.dot(Ph);if(g<=0&&m<=0)return i.copy(s);Ih.subVectors(e,l);const v=Ys.dot(Ih),p=Ws.dot(Ih);if(v>=0&&p<=v)return i.copy(l);const y=g*p-v*m;if(y<=0&&g>=0&&v<=0)return d=g/(g-v),i.copy(s).addScaledVector(Ys,d);Bh.subVectors(e,f);const S=Ys.dot(Bh),E=Ws.dot(Bh);if(E>=0&&S<=E)return i.copy(f);const R=S*m-g*E;if(R<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(s).addScaledVector(Ws,h);const M=v*E-S*p;if(M<=0&&p-v>=0&&S-E>=0)return $_.subVectors(f,l),h=(p-v)/(p-v+(S-E)),i.copy(l).addScaledVector($_,h);const x=1/(M+R+y);return d=R*x,h=y*x,i.copy(s).addScaledVector(Ys,d).addScaledVector(Ws,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},cu={h:0,s:0,l:0};function Vh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=GT(e,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Vh(d,f,e+1/3),this.g=Vh(d,f,e),this.b=Vh(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=oy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Oe.workingToColorSpace(On.copy(this),e),Math.round(Ce(On.r*255,0,255))*65536+Math.round(Ce(On.g*255,0,255))*256+Math.round(Ce(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),i);const s=On.r,l=On.g,f=On.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let g,m;const v=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:g=(l-f)/p+(l<f?6:0);break;case l:g=(f-s)/p+2;break;case f:g=(s-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Oe.workingToColorSpace(On.copy(this),e);const i=On.r,s=On.g,l=On.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(cu);const s=Th(nr.h,cu.h,i),l=Th(nr.s,cu.s,i),f=Th(nr.l,cu.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ye;Ye.NAMES=oy;let ab=0;class Fu extends uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Rl(),this.name="",this.type="Material",this.blending=no,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=sp,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==rp&&(s.blendSrc=this.blendSrc),this.blendDst!==sp&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==F_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ly extends Fu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=Wx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new lt,uu=new He;let rb=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=H_,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uu.fromBufferAttribute(this,i),uu.applyMatrix3(e),this.setXY(i,uu.x,uu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=sl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=sl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=sl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=sl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=sl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==H_&&(e.usage=this.usage),e}}class cy extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class uy extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Zr extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let sb=0;const _i=new vn,kh=new oi,Zs=new lt,ri=new wl,ul=new wl,En=new lt;class Jr extends uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Rl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ay(e)?uy:cy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ve().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,s){return _i.makeTranslation(e,i,s),this.applyMatrix4(_i),this}scale(e,i,s){return _i.makeScale(e,i,s),this.applyMatrix4(_i),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ul.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,ul.min),ri.expandByPoint(En),En.addVectors(ri.max,ul.max),ri.expandByPoint(En)):(ri.expandByPoint(ul.min),ri.expandByPoint(ul.max))}ri.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)En.fromBufferAttribute(h,m),g&&(Zs.fromBufferAttribute(e,m),En.add(Zs)),l=Math.max(l,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let q=0;q<s.count;q++)h[q]=new lt,g[q]=new lt;const m=new lt,v=new lt,p=new lt,y=new He,S=new He,E=new He,R=new lt,M=new lt;function x(q,U,D){m.fromBufferAttribute(s,q),v.fromBufferAttribute(s,U),p.fromBufferAttribute(s,D),y.fromBufferAttribute(f,q),S.fromBufferAttribute(f,U),E.fromBufferAttribute(f,D),v.sub(m),p.sub(m),S.sub(y),E.sub(y);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(R.copy(v).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(V),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(V),h[q].add(R),h[U].add(R),h[D].add(R),g[q].add(M),g[U].add(M),g[D].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let q=0,U=L.length;q<U;++q){const D=L[q],V=D.start,et=D.count;for(let ot=V,ct=V+et;ot<ct;ot+=3)x(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const C=new lt,A=new lt,z=new lt,B=new lt;function F(q){z.fromBufferAttribute(l,q),B.copy(z);const U=h[q];C.copy(U),C.sub(z.multiplyScalar(z.dot(U))).normalize(),A.crossVectors(B,U);const V=A.dot(g[q])<0?-1:1;d.setXYZW(q,C.x,C.y,C.z,V)}for(let q=0,U=L.length;q<U;++q){const D=L[q],V=D.start,et=D.count;for(let ot=V,ct=V+et;ot<ct;ot+=3)F(e.getX(ot+0)),F(e.getX(ot+1)),F(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new lt,f=new lt,d=new lt,h=new lt,g=new lt,m=new lt,v=new lt,p=new lt;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),h.fromBufferAttribute(s,E),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(v),g.add(v),m.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(R,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,f),p.subVectors(l,f),v.cross(p),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,v=h.itemSize,p=h.normalized,y=new m.constructor(g.length*v);let S=0,E=0;for(let R=0,M=g.length;R<M;R++){h.isInterleavedBufferAttribute?S=g[R]*h.data.stride+h.offset:S=g[R]*v;for(let x=0;x<v;x++)y[E++]=m[S++]}return new Ki(y,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Jr,s=this.index.array,l=this.attributes;for(const h in l){const g=l[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const y=m[v],S=e(y,s);g.push(S)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];v.push(S.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let y=0,S=p.length;y<S;y++)v.push(p[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tx=new vn,Br=new QT,fu=new cm,ex=new lt,du=new lt,hu=new lt,pu=new lt,Xh=new lt,mu=new lt,nx=new lt,gu=new lt;class Oi extends oi{constructor(e=new Jr,i=new ly){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){mu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=h[g],p=f[g];v!==0&&(Xh.fromBufferAttribute(p,e),d?mu.addScaledVector(Xh,v):mu.addScaledVector(Xh.sub(i),v))}i.add(mu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fu.copy(s.boundingSphere),fu.applyMatrix4(f),Br.copy(e.ray).recast(e.near),!(fu.containsPoint(Br.origin)===!1&&(Br.intersectSphere(fu,ex)===null||Br.origin.distanceToSquared(ex)>(e.far-e.near)**2))&&(tx.copy(f).invert(),Br.copy(e.ray).applyMatrix4(tx),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Br)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,y=f.groups,S=f.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,R=y.length;E<R;E++){const M=y[E],x=d[M.materialIndex],L=Math.max(M.start,S.start),C=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,z=C;A<z;A+=3){const B=h.getX(A),F=h.getX(A+1),q=h.getX(A+2);l=vu(this,x,e,s,m,v,p,B,F,q),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(h.count,S.start+S.count);for(let M=E,x=R;M<x;M+=3){const L=h.getX(M),C=h.getX(M+1),A=h.getX(M+2);l=vu(this,d,e,s,m,v,p,L,C,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let E=0,R=y.length;E<R;E++){const M=y[E],x=d[M.materialIndex],L=Math.max(M.start,S.start),C=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,z=C;A<z;A+=3){const B=A,F=A+1,q=A+2;l=vu(this,x,e,s,m,v,p,B,F,q),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(g.count,S.start+S.count);for(let M=E,x=R;M<x;M+=3){const L=M,C=M+1,A=M+2;l=vu(this,d,e,s,m,v,p,L,C,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ob(o,e,i,s,l,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,l,!0,h):g=s.intersectTriangle(l,f,d,e.side===ur,h),g===null)return null;gu.copy(h),gu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(gu);return m<i.near||m>i.far?null:{distance:m,point:gu.clone(),object:o}}function vu(o,e,i,s,l,f,d,h,g,m){o.getVertexPosition(h,du),o.getVertexPosition(g,hu),o.getVertexPosition(m,pu);const v=ob(o,e,i,s,du,hu,pu,nx);if(v){const p=new lt;Ui.getBarycoord(nx,du,hu,pu,p),l&&(v.uv=Ui.getInterpolatedAttribute(l,h,g,m,p,new He)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(v.normal=Ui.getInterpolatedAttribute(d,h,g,m,p,new lt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new lt,materialIndex:0};Ui.getNormal(du,hu,pu,y.normal),v.face=y,v.barycoord=p}return v}class Dl extends Jr{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],v=[],p=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,d,f,0),E("z","y","x",1,-1,s,i,-e,d,f,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(g),this.setAttribute("position",new Zr(m,3)),this.setAttribute("normal",new Zr(v,3)),this.setAttribute("uv",new Zr(p,2));function E(R,M,x,L,C,A,z,B,F,q,U){const D=A/F,V=z/q,et=A/2,ot=z/2,ct=B/2,rt=F+1,j=q+1;let ft=0,Z=0;const xt=new lt;for(let G=0;G<j;G++){const pt=G*V-ot;for(let Tt=0;Tt<rt;Tt++){const ce=Tt*D-et;xt[R]=ce*L,xt[M]=pt*C,xt[x]=ct,m.push(xt.x,xt.y,xt.z),xt[R]=0,xt[M]=0,xt[x]=B>0?1:-1,v.push(xt.x,xt.y,xt.z),p.push(Tt/F),p.push(1-G/q),ft+=1}}for(let G=0;G<q;G++)for(let pt=0;pt<F;pt++){const Tt=y+pt+rt*G,ce=y+pt+rt*(G+1),P=y+(pt+1)+rt*(G+1),ut=y+(pt+1)+rt*G;g.push(Tt,ce,ut),g.push(ce,P,ut),Z+=6}h.addGroup(S,Z,U),S+=Z,y+=ft}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=lo(o[i]);for(const l in s)e[l]=s[l]}return e}function lb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function fy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const cb={clone:lo,merge:Gn};var ub=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Fu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ub,this.fragmentShader=fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=lb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Hu extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new lt,ix=new He,ax=new He;class Di extends Hu{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=jp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jp*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,ix,ax),i.subVectors(ax,ix)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Eh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*s/m,l*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Ks=-90,Qs=1;class db extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Ks,Qs,e,i);l.layers=this.layers,this.add(l);const f=new Di(Ks,Qs,e,i);f.layers=this.layers,this.add(f);const d=new Di(Ks,Qs,e,i);d.layers=this.layers,this.add(d);const h=new Di(Ks,Qs,e,i);h.layers=this.layers,this.add(h);const g=new Di(Ks,Qs,e,i);g.layers=this.layers,this.add(g);const m=new Di(Ks,Qs,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Ou)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,v]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,g),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class dy extends zn{constructor(e=[],i=ro,s,l,f,d,h,g,m,v){super(e,i,s,l,f,d,h,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hb extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new dy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Dl(5,5,5),f=new Qi({name:"CubemapFromEquirect",uniforms:lo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=i;const d=new Oi(l,f),h=i.minFilter;return i.minFilter===Wr&&(i.minFilter=Ni),new db(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}class _u extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pb={type:"move"};class jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _u,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _u,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _u,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),x=this._getHandJoint(m,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=v.position.distanceTo(p.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(pb)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new _u;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class hy extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class mb extends zn{constructor(e=null,i=1,s=1,l,f,d,h,g,m=si,v=si,p,y){super(null,d,h,g,m,v,l,f,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qh=new lt,gb=new lt,vb=new ve;class Vr{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=qh.subVectors(s,i).cross(gb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(qh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||vb.getNormalMatrix(e),l=this.coplanarPoint(qh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new cm,_b=new He(.5,.5),xu=new lt;class py{constructor(e=new Vr,i=new Vr,s=new Vr,l=new Vr,f=new Vr,d=new Vr){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],v=f[4],p=f[5],y=f[6],S=f[7],E=f[8],R=f[9],M=f[10],x=f[11],L=f[12],C=f[13],A=f[14],z=f[15];if(l[0].setComponents(m-d,S-v,x-E,z-L).normalize(),l[1].setComponents(m+d,S+v,x+E,z+L).normalize(),l[2].setComponents(m+h,S+p,x+R,z+C).normalize(),l[3].setComponents(m-h,S-p,x-R,z-C).normalize(),s)l[4].setComponents(g,y,M,A).normalize(),l[5].setComponents(m-g,S-y,x-M,z-A).normalize();else if(l[4].setComponents(m-g,S-y,x-M,z-A).normalize(),i===Zi)l[5].setComponents(m+g,S+y,x+M,z+A).normalize();else if(i===Ou)l[5].setComponents(g,y,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);const i=_b.distanceTo(e.center);return Fr.radius=.7071067811865476+i,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class my extends zn{constructor(e,i,s=Kr,l,f,d,h=si,g=si,m,v=Sl,p=1){if(v!==Sl&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,f,d,h,g,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class gy extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fo extends Jr{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(l),m=h+1,v=g+1,p=e/h,y=i/g,S=[],E=[],R=[],M=[];for(let x=0;x<v;x++){const L=x*y-d;for(let C=0;C<m;C++){const A=C*p-f;E.push(A,-L,0),R.push(0,0,1),M.push(C/h),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let L=0;L<h;L++){const C=L+m*x,A=L+m*(x+1),z=L+1+m*(x+1),B=L+1+m*x;S.push(C,A,B),S.push(A,z,B)}this.setIndex(S),this.setAttribute("position",new Zr(E,3)),this.setAttribute("normal",new Zr(R,3)),this.setAttribute("uv",new Zr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class xb extends Fu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=DT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yb extends Fu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Sb{constructor(e,i,s){const l=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(v){h++,f===!1&&l.onStart!==void 0&&l.onStart(v,d,h),f=!0},this.itemEnd=function(v){d++,l.onProgress!==void 0&&l.onProgress(v,d,h),d===h&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,p){return m.push(v,p),this},this.removeHandler=function(v){const p=m.indexOf(v);return p!==-1&&m.splice(p,2),this},this.getHandler=function(v){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],E=m[p+1];if(S.global&&(S.lastIndex=0),S.test(v))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Mb=new Sb;class um{constructor(e){this.manager=e!==void 0?e:Mb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,f){s.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}um.DEFAULT_MATERIAL_NAME="__DEFAULT";const Js=new WeakMap;class Eb extends um{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Yh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let p=Js.get(d);p===void 0&&(p=[],Js.set(d,p)),p.push({onLoad:i,onError:l})}return d}const h=El("img");function g(){v(),i&&i(this);const p=Js.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}Js.delete(this),f.manager.itemEnd(e)}function m(p){v(),l&&l(p),Yh.remove(`image:${e}`);const y=Js.get(this)||[];for(let S=0;S<y.length;S++){const E=y[S];E.onError&&E.onError(p)}Js.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function v(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Yh.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class vy extends um{constructor(e){super(e)}load(e,i,s,l){const f=new zn,d=new Eb(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,l),f}}class Tb extends Hu{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class bb extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function rx(o,e,i,s){const l=Ab(s);switch(i){case ty:return o*e;case am:return o*e/l.components*l.byteLength;case rm:return o*e/l.components*l.byteLength;case ny:return o*e*2/l.components*l.byteLength;case sm:return o*e*2/l.components*l.byteLength;case ey:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case om:return o*e*4/l.components*l.byteLength;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:case yp:return Math.max(o,16)*Math.max(e,8)/4;case vp:case xp:return Math.max(o,8)*Math.max(e,8)/2;case Sp:case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Bp:case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case kp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Ab(o){switch(o){case Ma:case Kx:return{byteLength:1,components:1};case xl:case Qx:case Al:return{byteLength:2,components:1};case nm:case im:return{byteLength:2,components:4};case Kr:case em:case ya:return{byteLength:4,components:1};case Jx:case $x:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);function _y(){let o=null,e=!1,i=null,s=null;function l(f,d){i(f,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Rb(o){const e=new WeakMap;function i(h,g){const m=h.array,v=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,v),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<p.length;S++){const E=p[y],R=p[S];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++y,p[y]=R)}p.length=y+1;for(let S=0,E=p.length;S<E;S++){const R=p[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:l,remove:f,update:d}}var Cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wb=`#ifdef USE_ALPHAHASH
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
#endif`,Db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ub=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ob=`#ifdef USE_AOMAP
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
#endif`,zb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pb=`#ifdef USE_BATCHING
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
#endif`,Ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gb=`#ifdef USE_IRIDESCENCE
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
#endif`,Vb=`#ifdef USE_BUMPMAP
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
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,Jb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$b=`vec3 transformedNormal = objectNormal;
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
#endif`,tA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aA="gl_FragColor = linearToOutputTexel( gl_FragColor );",rA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sA=`#ifdef USE_ENVMAP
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
#endif`,oA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lA=`#ifdef USE_ENVMAP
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
#endif`,cA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uA=`#ifdef USE_ENVMAP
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
#endif`,fA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mA=`#ifdef USE_GRADIENTMAP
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
}`,gA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_A=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xA=`uniform bool receiveShadow;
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
#endif`,yA=`#ifdef USE_ENVMAP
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
#endif`,SA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bA=`PhysicalMaterial material;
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
#endif`,AA=`struct PhysicalMaterial {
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
}`,RA=`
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
#endif`,CA=`#if defined( RE_IndirectDiffuse )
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
#endif`,wA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IA=`#if defined( USE_POINTS_UV )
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
#endif`,BA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kA=`#ifdef USE_MORPHTARGETS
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
#endif`,XA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KA=`#ifdef USE_NORMALMAP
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
#endif`,QA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$A=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,m2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
}`,z2=`#define DISTANCE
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
}`,P2=`#define DISTANCE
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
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
}`,j2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define NORMAL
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
}`,W2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,K2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,J2=`#define STANDARD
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
}`,$2=`#define TOON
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
}`,tR=`#define TOON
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
}`,eR=`uniform float size;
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
}`,nR=`uniform vec3 diffuse;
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
}`,iR=`#include <common>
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
}`,aR=`uniform vec3 color;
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
}`,rR=`uniform float rotation;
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
}`,sR=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Cb,alphahash_pars_fragment:wb,alphamap_fragment:Db,alphamap_pars_fragment:Ub,alphatest_fragment:Nb,alphatest_pars_fragment:Lb,aomap_fragment:Ob,aomap_pars_fragment:zb,batching_pars_vertex:Pb,batching_vertex:Ib,begin_vertex:Bb,beginnormal_vertex:Fb,bsdfs:Hb,iridescence_fragment:Gb,bumpmap_pars_fragment:Vb,clipping_planes_fragment:kb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:jb,clipping_planes_vertex:qb,color_fragment:Yb,color_pars_fragment:Wb,color_pars_vertex:Zb,color_vertex:Kb,common:Qb,cube_uv_reflection_fragment:Jb,defaultnormal_vertex:$b,displacementmap_pars_vertex:tA,displacementmap_vertex:eA,emissivemap_fragment:nA,emissivemap_pars_fragment:iA,colorspace_fragment:aA,colorspace_pars_fragment:rA,envmap_fragment:sA,envmap_common_pars_fragment:oA,envmap_pars_fragment:lA,envmap_pars_vertex:cA,envmap_physical_pars_fragment:yA,envmap_vertex:uA,fog_vertex:fA,fog_pars_vertex:dA,fog_fragment:hA,fog_pars_fragment:pA,gradientmap_pars_fragment:mA,lightmap_pars_fragment:gA,lights_lambert_fragment:vA,lights_lambert_pars_fragment:_A,lights_pars_begin:xA,lights_toon_fragment:SA,lights_toon_pars_fragment:MA,lights_phong_fragment:EA,lights_phong_pars_fragment:TA,lights_physical_fragment:bA,lights_physical_pars_fragment:AA,lights_fragment_begin:RA,lights_fragment_maps:CA,lights_fragment_end:wA,logdepthbuf_fragment:DA,logdepthbuf_pars_fragment:UA,logdepthbuf_pars_vertex:NA,logdepthbuf_vertex:LA,map_fragment:OA,map_pars_fragment:zA,map_particle_fragment:PA,map_particle_pars_fragment:IA,metalnessmap_fragment:BA,metalnessmap_pars_fragment:FA,morphinstance_vertex:HA,morphcolor_vertex:GA,morphnormal_vertex:VA,morphtarget_pars_vertex:kA,morphtarget_vertex:XA,normal_fragment_begin:jA,normal_fragment_maps:qA,normal_pars_fragment:YA,normal_pars_vertex:WA,normal_vertex:ZA,normalmap_pars_fragment:KA,clearcoat_normal_fragment_begin:QA,clearcoat_normal_fragment_maps:JA,clearcoat_pars_fragment:$A,iridescence_pars_fragment:t2,opaque_fragment:e2,packing:n2,premultiplied_alpha_fragment:i2,project_vertex:a2,dithering_fragment:r2,dithering_pars_fragment:s2,roughnessmap_fragment:o2,roughnessmap_pars_fragment:l2,shadowmap_pars_fragment:c2,shadowmap_pars_vertex:u2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:h2,skinning_pars_vertex:p2,skinning_vertex:m2,skinnormal_vertex:g2,specularmap_fragment:v2,specularmap_pars_fragment:_2,tonemapping_fragment:x2,tonemapping_pars_fragment:y2,transmission_fragment:S2,transmission_pars_fragment:M2,uv_pars_fragment:E2,uv_pars_vertex:T2,uv_vertex:b2,worldpos_vertex:A2,background_vert:R2,background_frag:C2,backgroundCube_vert:w2,backgroundCube_frag:D2,cube_vert:U2,cube_frag:N2,depth_vert:L2,depth_frag:O2,distanceRGBA_vert:z2,distanceRGBA_frag:P2,equirect_vert:I2,equirect_frag:B2,linedashed_vert:F2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:V2,meshlambert_vert:k2,meshlambert_frag:X2,meshmatcap_vert:j2,meshmatcap_frag:q2,meshnormal_vert:Y2,meshnormal_frag:W2,meshphong_vert:Z2,meshphong_frag:K2,meshphysical_vert:Q2,meshphysical_frag:J2,meshtoon_vert:$2,meshtoon_frag:tR,points_vert:eR,points_frag:nR,shadow_vert:iR,shadow_frag:aR,sprite_vert:rR,sprite_frag:sR},Gt={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Gn([Gt.points,Gt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Gn([Gt.common,Gt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Gn([Gt.sprite,Gt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Gn([Gt.lights,Gt.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const yu={r:0,b:0,g:0},Hr=new Ea,oR=new vn;function lR(o,e,i,s,l,f,d){const h=new Ye(0);let g=f===!0?0:1,m,v,p=null,y=0,S=null;function E(C){let A=C.isScene===!0?C.background:null;return A&&A.isTexture&&(A=(C.backgroundBlurriness>0?i:e).get(A)),A}function R(C){let A=!1;const z=E(C);z===null?x(h,g):z&&z.isColor&&(x(z,1),A=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(C,A){const z=E(A);z&&(z.isCubeTexture||z.mapping===Bu)?(v===void 0&&(v=new Oi(new Dl(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:lo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,F,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Hr.copy(A.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(oR.makeRotationFromEuler(Hr)),v.material.toneMapped=Oe.getTransfer(z.colorSpace)!==qe,(p!==z||y!==z.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=z,y=z.version,S=o.toneMapping),v.layers.enableAll(),C.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(m===void 0&&(m=new Oi(new fo(2,2),new Qi({name:"BackgroundMaterial",uniforms:lo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=z,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(z.colorSpace)!==qe,z.matrixAutoUpdate===!0&&z.updateMatrix(),m.material.uniforms.uvTransform.value.copy(z.matrix),(p!==z||y!==z.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=z,y=z.version,S=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function x(C,A){C.getRGB(yu,fy(o)),s.buffers.color.setClear(yu.r,yu.g,yu.b,A,d)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,A=1){h.set(C),g=A,x(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(C){g=C,x(h,g)},render:R,addToRenderList:M,dispose:L}}function cR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let f=l,d=!1;function h(D,V,et,ot,ct){let rt=!1;const j=p(ot,et,V);f!==j&&(f=j,m(f.object)),rt=S(D,ot,et,ct),rt&&E(D,ot,et,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(rt||d)&&(d=!1,A(D,V,et,ot),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function g(){return o.createVertexArray()}function m(D){return o.bindVertexArray(D)}function v(D){return o.deleteVertexArray(D)}function p(D,V,et){const ot=et.wireframe===!0;let ct=s[D.id];ct===void 0&&(ct={},s[D.id]=ct);let rt=ct[V.id];rt===void 0&&(rt={},ct[V.id]=rt);let j=rt[ot];return j===void 0&&(j=y(g()),rt[ot]=j),j}function y(D){const V=[],et=[],ot=[];for(let ct=0;ct<i;ct++)V[ct]=0,et[ct]=0,ot[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:et,attributeDivisors:ot,object:D,attributes:{},index:null}}function S(D,V,et,ot){const ct=f.attributes,rt=V.attributes;let j=0;const ft=et.getAttributes();for(const Z in ft)if(ft[Z].location>=0){const G=ct[Z];let pt=rt[Z];if(pt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor)),G===void 0||G.attribute!==pt||pt&&G.data!==pt.data)return!0;j++}return f.attributesNum!==j||f.index!==ot}function E(D,V,et,ot){const ct={},rt=V.attributes;let j=0;const ft=et.getAttributes();for(const Z in ft)if(ft[Z].location>=0){let G=rt[Z];G===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));const pt={};pt.attribute=G,G&&G.data&&(pt.data=G.data),ct[Z]=pt,j++}f.attributes=ct,f.attributesNum=j,f.index=ot}function R(){const D=f.newAttributes;for(let V=0,et=D.length;V<et;V++)D[V]=0}function M(D){x(D,0)}function x(D,V){const et=f.newAttributes,ot=f.enabledAttributes,ct=f.attributeDivisors;et[D]=1,ot[D]===0&&(o.enableVertexAttribArray(D),ot[D]=1),ct[D]!==V&&(o.vertexAttribDivisor(D,V),ct[D]=V)}function L(){const D=f.newAttributes,V=f.enabledAttributes;for(let et=0,ot=V.length;et<ot;et++)V[et]!==D[et]&&(o.disableVertexAttribArray(et),V[et]=0)}function C(D,V,et,ot,ct,rt,j){j===!0?o.vertexAttribIPointer(D,V,et,ct,rt):o.vertexAttribPointer(D,V,et,ot,ct,rt)}function A(D,V,et,ot){R();const ct=ot.attributes,rt=et.getAttributes(),j=V.defaultAttributeValues;for(const ft in rt){const Z=rt[ft];if(Z.location>=0){let xt=ct[ft];if(xt===void 0&&(ft==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),ft==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor)),xt!==void 0){const G=xt.normalized,pt=xt.itemSize,Tt=e.get(xt);if(Tt===void 0)continue;const ce=Tt.buffer,P=Tt.type,ut=Tt.bytesPerElement,k=P===o.INT||P===o.UNSIGNED_INT||xt.gpuType===em;if(xt.isInterleavedBufferAttribute){const nt=xt.data,Et=nt.stride,Ut=xt.offset;if(nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)x(Z.location+Ct,nt.meshPerAttribute);D.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let Ct=0;Ct<Z.locationSize;Ct++)C(Z.location+Ct,pt/Z.locationSize,P,G,Et*ut,(Ut+pt/Z.locationSize*Ct)*ut,k)}else{if(xt.isInstancedBufferAttribute){for(let nt=0;nt<Z.locationSize;nt++)x(Z.location+nt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let nt=0;nt<Z.locationSize;nt++)M(Z.location+nt);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let nt=0;nt<Z.locationSize;nt++)C(Z.location+nt,pt/Z.locationSize,P,G,pt*ut,pt/Z.locationSize*nt*ut,k)}}else if(j!==void 0){const G=j[ft];if(G!==void 0)switch(G.length){case 2:o.vertexAttrib2fv(Z.location,G);break;case 3:o.vertexAttrib3fv(Z.location,G);break;case 4:o.vertexAttrib4fv(Z.location,G);break;default:o.vertexAttrib1fv(Z.location,G)}}}}L()}function z(){q();for(const D in s){const V=s[D];for(const et in V){const ot=V[et];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete V[et]}delete s[D]}}function B(D){if(s[D.id]===void 0)return;const V=s[D.id];for(const et in V){const ot=V[et];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete V[et]}delete s[D.id]}function F(D){for(const V in s){const et=s[V];if(et[D.id]===void 0)continue;const ot=et[D.id];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete et[D.id]}}function q(){U(),d=!0,f!==l&&(f=l,m(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:U,dispose:z,releaseStatesOfGeometry:B,releaseStatesOfProgram:F,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function uR(o,e,i){let s;function l(m){s=m}function f(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),i.update(v,s,p))}function h(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let S=0;for(let E=0;E<p;E++)S+=v[E];i.update(S,s,1)}function g(m,v,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],v[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,p);let E=0;for(let R=0;R<p;R++)E+=v[R]*y[R];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function fR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(F){return!(F!==Li&&s.convert(F)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(F){const q=F===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Ma&&s.convert(F)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ya&&!q)}function g(F){if(F==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),C=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:A,vertexTextures:z,maxSamples:B}}function dR(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new Vr,h=new ve,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||l;return l=y,s=p.length,S},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=v(p,y,0)},this.setState=function(p,y,S){const E=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!l||E===null||E.length===0||f&&!M)f?v(null):m();else{const L=f?0:s,C=L*4;let A=x.clippingState||null;g.value=A,A=v(E,y,C,S);for(let z=0;z!==C;++z)A[z]=i[z];x.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,y,S,E){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=g.value,E!==!0||M===null){const x=S+R*4,L=y.matrixWorldInverse;h.getNormalMatrix(L),(M===null||M.length<x)&&(M=new Float32Array(x));for(let C=0,A=S;C!==R;++C,A+=4)d.copy(p[C]).applyMatrix4(L,h),d.normal.toArray(M,A),M[A+3]=d.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function hR(o){let e=new WeakMap;function i(d,h){return h===pp?d.mapping=ro:h===mp&&(d.mapping=so),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===pp||h===mp)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new hb(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const eo=4,sx=[.125,.215,.35,.446,.526,.582],qr=20,Wh=new Tb,ox=new Ye;let Zh=null,Kh=0,Qh=0,Jh=!1;const kr=(1+Math.sqrt(5))/2,$s=1/kr,lx=[new lt(-kr,$s,0),new lt(kr,$s,0),new lt(-$s,0,kr),new lt($s,0,kr),new lt(0,kr,-$s),new lt(0,kr,$s),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],pR=new lt;class cx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=pR}=f;Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,Kh,Qh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,Su(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Al,format:Li,colorSpace:oo,depthBuffer:!1},l=ux(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ux(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mR(f)),this._blurMaterial=gR(f,e,i)}return l}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,Wh)}_sceneToCubeUV(e,i,s,l,f){const g=new Di(90,1,i,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(ox),p.toneMapping=cr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const R=new ly({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new Oi(new Dl,R);let x=!1;const L=e.background;L?L.isColor&&(R.color.copy(L),e.background=null,x=!0):(R.color.copy(ox),x=!0);for(let C=0;C<6;C++){const A=C%3;A===0?(g.up.set(0,m[C],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[C],f.y,f.z)):A===1?(g.up.set(0,0,m[C]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[C],f.z)):(g.up.set(0,m[C],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[C]));const z=this._cubeSize;Su(l,A*z,C>2?z:0,z,z),p.setRenderTarget(l),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=L}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ro||e.mapping===so;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=dx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fx());const f=l?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;Su(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(d,Wh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=lx[(l-f-1)%lx.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",f),this._halfBlur(d,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Oi(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*qr-1),R=f/E,M=isFinite(f)?1+Math.floor(v*R):qr;M>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${qr}`);const x=[];let L=0;for(let F=0;F<qr;++F){const q=F/R,U=Math.exp(-q*q/2);x.push(U),F===0?L+=U:F<M&&(L+=2*U)}for(let F=0;F<x.length;F++)x[F]=x[F]/L;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:C}=this;y.dTheta.value=E,y.mipInt.value=C-s;const A=this._sizeLods[l],z=3*A*(l>C-eo?l-C+eo:0),B=4*(this._cubeSize-A);Su(i,z,B,3*A,2*A),g.setRenderTarget(i),g.render(p,Wh)}}function mR(o){const e=[],i=[],s=[];let l=o;const f=o-eo+1+sx.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);i.push(h);let g=1/h;d>o-eo?g=sx[d-o+eo-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),v=-m,p=1+m,y=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,E=6,R=3,M=2,x=1,L=new Float32Array(R*E*S),C=new Float32Array(M*E*S),A=new Float32Array(x*E*S);for(let B=0;B<S;B++){const F=B%3*2/3-1,q=B>2?0:-1,U=[F,q,0,F+2/3,q,0,F+2/3,q+1,0,F,q,0,F+2/3,q+1,0,F,q+1,0];L.set(U,R*E*B),C.set(y,M*E*B);const D=[B,B,B,B,B,B];A.set(D,x*E*B)}const z=new Jr;z.setAttribute("position",new Ki(L,R)),z.setAttribute("uv",new Ki(C,M)),z.setAttribute("faceIndex",new Ki(A,x)),e.push(z),l>eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ux(o,e,i){const s=new Qr(o,e,i);return s.texture.mapping=Bu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Su(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function gR(o,e,i){const s=new Float32Array(qr),l=new lt(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function fx(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function dx(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fm(),fragmentShader:`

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
	`}function vR(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===pp||g===mp,v=g===ro||g===so;if(m||v){let p=e.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new cx(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new cx(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function l(h){let g=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function _R(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Tl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function xR(o,e,i,s){const l={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",d),delete l[y.id];const S=f.get(y);S&&(e.remove(S),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(p,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,E=p.attributes.position;let R=0;if(S!==null){const L=S.array;R=S.version;for(let C=0,A=L.length;C<A;C+=3){const z=L[C+0],B=L[C+1],F=L[C+2];y.push(z,B,B,F,F,z)}}else if(E!==void 0){const L=E.array;R=E.version;for(let C=0,A=L.length/3-1;C<A;C+=3){const z=C+0,B=C+1,F=C+2;y.push(z,B,B,F,F,z)}}else return;const M=new(ay(y)?uy:cy)(y,1);M.version=R;const x=f.get(p);x&&e.remove(x),f.set(p,M)}function v(p){const y=f.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:v}}function yR(o,e,i){let s;function l(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,S){o.drawElements(s,S,f,y*d),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,y*d,E),i.update(S,s,E))}function v(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function p(y,S,E,R){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/d,S[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,f,y,0,R,0,E);let x=0;for(let L=0;L<E;L++)x+=S[L]*R[L];i.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function SR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function MR(o,e,i){const s=new WeakMap,l=new Je;function f(d,h,g){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let U=function(){F.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let C=0;S===!0&&(C=1),E===!0&&(C=2),R===!0&&(C=3);let A=h.attributes.position.count*C,z=1;A>e.maxTextureSize&&(z=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const B=new Float32Array(A*z*4*p),F=new ry(B,A,z,p);F.type=ya,F.needsUpdate=!0;const q=C*4;for(let D=0;D<p;D++){const V=M[D],et=x[D],ot=L[D],ct=A*z*4*D;for(let rt=0;rt<V.count;rt++){const j=rt*q;S===!0&&(l.fromBufferAttribute(V,rt),B[ct+j+0]=l.x,B[ct+j+1]=l.y,B[ct+j+2]=l.z,B[ct+j+3]=0),E===!0&&(l.fromBufferAttribute(et,rt),B[ct+j+4]=l.x,B[ct+j+5]=l.y,B[ct+j+6]=l.z,B[ct+j+7]=0),R===!0&&(l.fromBufferAttribute(ot,rt),B[ct+j+8]=l.x,B[ct+j+9]=l.y,B[ct+j+10]=l.z,B[ct+j+11]=ot.itemSize===4?l.w:1)}}y={count:p,texture:F,size:new He(A,z)},s.set(h,y),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];const E=h.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",E),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function ER(o,e,i,s){let l=new WeakMap;function f(g){const m=s.render.frame,v=g.geometry,p=e.get(g,v);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function d(){l=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const xy=new zn,hx=new my(1,1),yy=new ry,Sy=new ZT,My=new dy,px=[],mx=[],gx=new Float32Array(16),vx=new Float32Array(9),_x=new Float32Array(4);function ho(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=px[l];if(f===void 0&&(f=new Float32Array(l),px[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Gu(o,e){let i=mx[e];i===void 0&&(i=new Int32Array(e),mx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function TR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function CR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix2fv(this.addr,!1,_x),xn(i,s)}}function wR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;vx.set(s),o.uniformMatrix3fv(this.addr,!1,vx),xn(i,s)}}function DR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;gx.set(s),o.uniformMatrix4fv(this.addr,!1,gx),xn(i,s)}}function UR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function OR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function zR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function PR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function IR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function BR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function FR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(hx.compareFunction=iy,f=hx):f=xy,i.setTexture2D(e||f,l)}function HR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Sy,l)}function GR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||My,l)}function VR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||yy,l)}function kR(o){switch(o){case 5126:return TR;case 35664:return bR;case 35665:return AR;case 35666:return RR;case 35674:return CR;case 35675:return wR;case 35676:return DR;case 5124:case 35670:return UR;case 35667:case 35671:return NR;case 35668:case 35672:return LR;case 35669:case 35673:return OR;case 5125:return zR;case 36294:return PR;case 36295:return IR;case 36296:return BR;case 35678:case 36198:case 36298:case 36306:case 35682:return FR;case 35679:case 36299:case 36307:return HR;case 35680:case 36300:case 36308:case 36293:return GR;case 36289:case 36303:case 36311:case 36292:return VR}}function XR(o,e){o.uniform1fv(this.addr,e)}function jR(o,e){const i=ho(e,this.size,2);o.uniform2fv(this.addr,i)}function qR(o,e){const i=ho(e,this.size,3);o.uniform3fv(this.addr,i)}function YR(o,e){const i=ho(e,this.size,4);o.uniform4fv(this.addr,i)}function WR(o,e){const i=ho(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function ZR(o,e){const i=ho(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function KR(o,e){const i=ho(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function QR(o,e){o.uniform1iv(this.addr,e)}function JR(o,e){o.uniform2iv(this.addr,e)}function $R(o,e){o.uniform3iv(this.addr,e)}function tC(o,e){o.uniform4iv(this.addr,e)}function eC(o,e){o.uniform1uiv(this.addr,e)}function nC(o,e){o.uniform2uiv(this.addr,e)}function iC(o,e){o.uniform3uiv(this.addr,e)}function aC(o,e){o.uniform4uiv(this.addr,e)}function rC(o,e,i){const s=this.cache,l=e.length,f=Gu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||xy,f[d])}function sC(o,e,i){const s=this.cache,l=e.length,f=Gu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Sy,f[d])}function oC(o,e,i){const s=this.cache,l=e.length,f=Gu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||My,f[d])}function lC(o,e,i){const s=this.cache,l=e.length,f=Gu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||yy,f[d])}function cC(o){switch(o){case 5126:return XR;case 35664:return jR;case 35665:return qR;case 35666:return YR;case 35674:return WR;case 35675:return ZR;case 35676:return KR;case 5124:case 35670:return QR;case 35667:case 35671:return JR;case 35668:case 35672:return $R;case 35669:case 35673:return tC;case 5125:return eC;case 36294:return nC;case 36295:return iC;case 36296:return aC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return sC;case 35680:case 36300:case 36308:case 36293:return oC;case 36289:case 36303:case 36311:case 36292:return lC}}class uC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=kR(i.type)}}class fC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=cC(i.type)}}class dC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function xx(o,e){o.seq.push(e),o.map[e.id]=e}function hC(o,e,i){const s=o.name,l=s.length;for($h.lastIndex=0;;){const f=$h.exec(s),d=$h.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===l){xx(i,m===void 0?new uC(h,o,e):new fC(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new dC(h),xx(i,p)),i=p}}}class Ru{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);hC(f,d,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function yx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const pC=37297;let mC=0;function gC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Sx=new ve;function vC(o){Oe._getMatrix(Sx,Oe.workingColorSpace,o);const e=`mat3( ${Sx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Lu:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Mx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+gC(o.getShaderSource(e),h)}else return f}function _C(o,e){const i=vC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function xC(o,e){let i;switch(e){case MT:i="Linear";break;case ET:i="Reinhard";break;case TT:i="Cineon";break;case bT:i="ACESFilmic";break;case RT:i="AgX";break;case CT:i="Neutral";break;case AT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mu=new lt;function yC(){Oe.getLuminanceCoefficients(Mu);const o=Mu.x.toFixed(4),e=Mu.y.toFixed(4),i=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function MC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function EC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function dl(o){return o!==""}function Ex(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TC=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(TC,AC)}const bC=new Map;function AC(o,e){let i=xe[e];if(i===void 0){const s=bC.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return qp(i)}const RC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bx(o){return o.replace(RC,CC)}function CC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Ax(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function wC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Yx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===eT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function DC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function UC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function NC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wx:e="ENVMAP_BLENDING_MULTIPLY";break;case yT:e="ENVMAP_BLENDING_MIX";break;case ST:e="ENVMAP_BLENDING_ADD";break}return e}function LC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function OC(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=wC(i),m=DC(i),v=UC(i),p=NC(i),y=LC(i),S=SC(i),E=MC(f),R=l.createProgram();let M,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(dl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(dl).join(`
`),x.length>0&&(x+=`
`)):(M=[Ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),x=[Ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?xe.tonemapping_pars_fragment:"",i.toneMapping!==cr?xC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,_C("linearToOutputTexel",i.outputColorSpace),yC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(dl).join(`
`)),d=qp(d),d=Ex(d,i),d=Tx(d,i),h=qp(h),h=Ex(h,i),h=Tx(h,i),d=bx(d),h=bx(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===G_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===G_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const C=L+M+d,A=L+x+h,z=yx(l,l.VERTEX_SHADER,C),B=yx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,z),l.attachShader(R,B),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function F(V){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(R)||"",ot=l.getShaderInfoLog(z)||"",ct=l.getShaderInfoLog(B)||"",rt=et.trim(),j=ot.trim(),ft=ct.trim();let Z=!0,xt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,z,B);else{const G=Mx(l,z,"vertex"),pt=Mx(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+rt+`
`+G+`
`+pt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(j===""||ft==="")&&(xt=!1);xt&&(V.diagnostics={runnable:Z,programLog:rt,vertexShader:{log:j,prefix:M},fragmentShader:{log:ft,prefix:x}})}l.deleteShader(z),l.deleteShader(B),q=new Ru(l,R),U=EC(l,R)}let q;this.getUniforms=function(){return q===void 0&&F(this),q};let U;this.getAttributes=function(){return U===void 0&&F(this),U};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(R,pC)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=z,this.fragmentShader=B,this}let zC=0;class PC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new IC(e),i.set(e,s)),s}}class IC{constructor(e){this.id=zC++,this.code=e,this.usedTimes=0}}function BC(o,e,i,s,l,f,d){const h=new sy,g=new PC,m=new Set,v=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,D,V,et,ot){const ct=et.fog,rt=ot.geometry,j=U.isMeshStandardMaterial?et.environment:null,ft=(U.isMeshStandardMaterial?i:e).get(U.envMap||j),Z=ft&&ft.mapping===Bu?ft.image.height:null,xt=E[U.type];U.precision!==null&&(S=l.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const G=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pt=G!==void 0?G.length:0;let Tt=0;rt.morphAttributes.position!==void 0&&(Tt=1),rt.morphAttributes.normal!==void 0&&(Tt=2),rt.morphAttributes.color!==void 0&&(Tt=3);let ce,P,ut,k;if(xt){const be=Yi[xt];ce=be.vertexShader,P=be.fragmentShader}else ce=U.vertexShader,P=U.fragmentShader,g.update(U),ut=g.getVertexShaderID(U),k=g.getFragmentShaderID(U);const nt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Ut=ot.isInstancedMesh===!0,Ct=ot.isBatchedMesh===!0,St=!!U.map,Xt=!!U.matcap,H=!!ft,De=!!U.aoMap,ee=!!U.lightMap,$t=!!U.bumpMap,Pt=!!U.normalMap,oe=!!U.displacementMap,Vt=!!U.emissiveMap,Ot=!!U.metalnessMap,se=!!U.roughnessMap,fe=U.anisotropy>0,N=U.clearcoat>0,T=U.dispersion>0,$=U.iridescence>0,gt=U.sheen>0,Mt=U.transmission>0,mt=fe&&!!U.anisotropyMap,Bt=N&&!!U.clearcoatMap,Dt=N&&!!U.clearcoatNormalMap,Wt=N&&!!U.clearcoatRoughnessMap,te=$&&!!U.iridescenceMap,At=$&&!!U.iridescenceThicknessMap,Nt=gt&&!!U.sheenColorMap,ne=gt&&!!U.sheenRoughnessMap,jt=!!U.specularMap,Ft=!!U.specularColorMap,pe=!!U.specularIntensityMap,Y=Mt&&!!U.transmissionMap,wt=Mt&&!!U.thicknessMap,zt=!!U.gradientMap,Yt=!!U.alphaMap,bt=U.alphaTest>0,yt=!!U.alphaHash,Qt=!!U.extensions;let he=cr;U.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(he=o.toneMapping);const Xe={shaderID:xt,shaderType:U.type,shaderName:U.name,vertexShader:ce,fragmentShader:P,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:k,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&ot._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&ot.instanceColor!==null,instancingMorph:Ut&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:oo,alphaToCoverage:!!U.alphaToCoverage,map:St,matcap:Xt,envMap:H,envMapMode:H&&ft.mapping,envMapCubeUVHeight:Z,aoMap:De,lightMap:ee,bumpMap:$t,normalMap:Pt,displacementMap:y&&oe,emissiveMap:Vt,normalMapObjectSpace:Pt&&U.normalMapType===LT,normalMapTangentSpace:Pt&&U.normalMapType===NT,metalnessMap:Ot,roughnessMap:se,anisotropy:fe,anisotropyMap:mt,clearcoat:N,clearcoatMap:Bt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Wt,dispersion:T,iridescence:$,iridescenceMap:te,iridescenceThicknessMap:At,sheen:gt,sheenColorMap:Nt,sheenRoughnessMap:ne,specularMap:jt,specularColorMap:Ft,specularIntensityMap:pe,transmission:Mt,transmissionMap:Y,thicknessMap:wt,gradientMap:zt,opaque:U.transparent===!1&&U.blending===no&&U.alphaToCoverage===!1,alphaMap:Yt,alphaTest:bt,alphaHash:yt,combine:U.combine,mapUv:St&&R(U.map.channel),aoMapUv:De&&R(U.aoMap.channel),lightMapUv:ee&&R(U.lightMap.channel),bumpMapUv:$t&&R(U.bumpMap.channel),normalMapUv:Pt&&R(U.normalMap.channel),displacementMapUv:oe&&R(U.displacementMap.channel),emissiveMapUv:Vt&&R(U.emissiveMap.channel),metalnessMapUv:Ot&&R(U.metalnessMap.channel),roughnessMapUv:se&&R(U.roughnessMap.channel),anisotropyMapUv:mt&&R(U.anisotropyMap.channel),clearcoatMapUv:Bt&&R(U.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&R(U.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&R(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&R(U.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&R(U.sheenColorMap.channel),sheenRoughnessMapUv:ne&&R(U.sheenRoughnessMap.channel),specularMapUv:jt&&R(U.specularMap.channel),specularColorMapUv:Ft&&R(U.specularColorMap.channel),specularIntensityMapUv:pe&&R(U.specularIntensityMap.channel),transmissionMapUv:Y&&R(U.transmissionMap.channel),thicknessMapUv:wt&&R(U.thicknessMap.channel),alphaMapUv:Yt&&R(U.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Pt||fe),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!rt.attributes.uv&&(St||Yt),fog:!!ct,useFog:U.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Et,skinning:ot.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Tt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:St&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===qe,decodeVideoTextureEmissive:Vt&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===qe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:Qt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function x(U){const D=[];if(U.shaderID?D.push(U.shaderID):(D.push(U.customVertexShaderID),D.push(U.customFragmentShaderID)),U.defines!==void 0)for(const V in U.defines)D.push(V),D.push(U.defines[V]);return U.isRawShaderMaterial===!1&&(L(D,U),C(D,U),D.push(o.outputColorSpace)),D.push(U.customProgramCacheKey),D.join()}function L(U,D){U.push(D.precision),U.push(D.outputColorSpace),U.push(D.envMapMode),U.push(D.envMapCubeUVHeight),U.push(D.mapUv),U.push(D.alphaMapUv),U.push(D.lightMapUv),U.push(D.aoMapUv),U.push(D.bumpMapUv),U.push(D.normalMapUv),U.push(D.displacementMapUv),U.push(D.emissiveMapUv),U.push(D.metalnessMapUv),U.push(D.roughnessMapUv),U.push(D.anisotropyMapUv),U.push(D.clearcoatMapUv),U.push(D.clearcoatNormalMapUv),U.push(D.clearcoatRoughnessMapUv),U.push(D.iridescenceMapUv),U.push(D.iridescenceThicknessMapUv),U.push(D.sheenColorMapUv),U.push(D.sheenRoughnessMapUv),U.push(D.specularMapUv),U.push(D.specularColorMapUv),U.push(D.specularIntensityMapUv),U.push(D.transmissionMapUv),U.push(D.thicknessMapUv),U.push(D.combine),U.push(D.fogExp2),U.push(D.sizeAttenuation),U.push(D.morphTargetsCount),U.push(D.morphAttributeCount),U.push(D.numDirLights),U.push(D.numPointLights),U.push(D.numSpotLights),U.push(D.numSpotLightMaps),U.push(D.numHemiLights),U.push(D.numRectAreaLights),U.push(D.numDirLightShadows),U.push(D.numPointLightShadows),U.push(D.numSpotLightShadows),U.push(D.numSpotLightShadowsWithMaps),U.push(D.numLightProbes),U.push(D.shadowMapType),U.push(D.toneMapping),U.push(D.numClippingPlanes),U.push(D.numClipIntersection),U.push(D.depthPacking)}function C(U,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),D.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),U.push(h.mask)}function A(U){const D=E[U.type];let V;if(D){const et=Yi[D];V=cb.clone(et.uniforms)}else V=U.uniforms;return V}function z(U,D){let V;for(let et=0,ot=v.length;et<ot;et++){const ct=v[et];if(ct.cacheKey===D){V=ct,++V.usedTimes;break}}return V===void 0&&(V=new OC(o,D,U,f),v.push(V)),V}function B(U){if(--U.usedTimes===0){const D=v.indexOf(U);v[D]=v[v.length-1],v.pop(),U.destroy()}}function F(U){g.remove(U)}function q(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:A,acquireProgram:z,releaseProgram:B,releaseShaderCache:F,programs:v,dispose:q}}function FC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function HC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Rx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Cx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(p,y,S,E,R,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:E,renderOrder:p.renderOrder,z:R,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=p.renderOrder,x.z=R,x.group=M),e++,x}function h(p,y,S,E,R,M){const x=d(p,y,S,E,R,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(p,y,S,E,R,M){const x=d(p,y,S,E,R,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||HC),s.length>1&&s.sort(y||Rx),l.length>1&&l.sort(y||Rx)}function v(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:g,finish:v,sort:m}}function GC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new Cx,o.set(s,[d])):l>=f.length?(d=new Cx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function VC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new Ye};break;case"SpotLight":i={position:new lt,direction:new lt,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function kC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let XC=0;function jC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function qC(o){const e=new VC,i=kC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new lt);const l=new lt,f=new vn,d=new vn;function h(m){let v=0,p=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,E=0,R=0,M=0,x=0,L=0,C=0,A=0,z=0,B=0,F=0;m.sort(jC);for(let U=0,D=m.length;U<D;U++){const V=m[U],et=V.color,ot=V.intensity,ct=V.distance,rt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=et.r*ot,p+=et.g*ot,y+=et.b*ot;else if(V.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(V.sh.coefficients[j],ot);F++}else if(V.isDirectionalLight){const j=e.get(V);if(j.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ft=V.shadow,Z=i.get(V);Z.shadowIntensity=ft.intensity,Z.shadowBias=ft.bias,Z.shadowNormalBias=ft.normalBias,Z.shadowRadius=ft.radius,Z.shadowMapSize=ft.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=rt,s.directionalShadowMatrix[S]=V.shadow.matrix,L++}s.directional[S]=j,S++}else if(V.isSpotLight){const j=e.get(V);j.position.setFromMatrixPosition(V.matrixWorld),j.color.copy(et).multiplyScalar(ot),j.distance=ct,j.coneCos=Math.cos(V.angle),j.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),j.decay=V.decay,s.spot[R]=j;const ft=V.shadow;if(V.map&&(s.spotLightMap[z]=V.map,z++,ft.updateMatrices(V),V.castShadow&&B++),s.spotLightMatrix[R]=ft.matrix,V.castShadow){const Z=i.get(V);Z.shadowIntensity=ft.intensity,Z.shadowBias=ft.bias,Z.shadowNormalBias=ft.normalBias,Z.shadowRadius=ft.radius,Z.shadowMapSize=ft.mapSize,s.spotShadow[R]=Z,s.spotShadowMap[R]=rt,A++}R++}else if(V.isRectAreaLight){const j=e.get(V);j.color.copy(et).multiplyScalar(ot),j.halfWidth.set(V.width*.5,0,0),j.halfHeight.set(0,V.height*.5,0),s.rectArea[M]=j,M++}else if(V.isPointLight){const j=e.get(V);if(j.color.copy(V.color).multiplyScalar(V.intensity),j.distance=V.distance,j.decay=V.decay,V.castShadow){const ft=V.shadow,Z=i.get(V);Z.shadowIntensity=ft.intensity,Z.shadowBias=ft.bias,Z.shadowNormalBias=ft.normalBias,Z.shadowRadius=ft.radius,Z.shadowMapSize=ft.mapSize,Z.shadowCameraNear=ft.camera.near,Z.shadowCameraFar=ft.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=rt,s.pointShadowMatrix[E]=V.shadow.matrix,C++}s.point[E]=j,E++}else if(V.isHemisphereLight){const j=e.get(V);j.skyColor.copy(V.color).multiplyScalar(ot),j.groundColor.copy(V.groundColor).multiplyScalar(ot),s.hemi[x]=j,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=y;const q=s.hash;(q.directionalLength!==S||q.pointLength!==E||q.spotLength!==R||q.rectAreaLength!==M||q.hemiLength!==x||q.numDirectionalShadows!==L||q.numPointShadows!==C||q.numSpotShadows!==A||q.numSpotMaps!==z||q.numLightProbes!==F)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+z-B,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=F,q.directionalLength=S,q.pointLength=E,q.spotLength=R,q.rectAreaLength=M,q.hemiLength=x,q.numDirectionalShadows=L,q.numPointShadows=C,q.numSpotShadows=A,q.numSpotMaps=z,q.numLightProbes=F,s.version=XC++)}function g(m,v){let p=0,y=0,S=0,E=0,R=0;const M=v.matrixWorldInverse;for(let x=0,L=m.length;x<L;x++){const C=m[x];if(C.isDirectionalLight){const A=s.directional[p];A.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),p++}else if(C.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),S++}else if(C.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),d.identity(),f.copy(C.matrixWorld),f.premultiply(M),d.extractRotation(f),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),E++}else if(C.isPointLight){const A=s.point[y];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),y++}else if(C.isHemisphereLight){const A=s.hemi[R];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:h,setupView:g,state:s}}function wx(o){const e=new qC(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function YC(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new wx(o),e.set(l,[h])):f>=d.length?(h=new wx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const WC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZC=`uniform sampler2D shadow_pass;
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
}`;function KC(o,e,i){let s=new py;const l=new He,f=new He,d=new Je,h=new xb({depthPacking:UT}),g=new yb,m={},v=i.maxTextureSize,p={[ur]:Wn,[Wn]:ur,[Wi]:Wi},y=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:WC,fragmentShader:ZC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new Jr;E.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Oi(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yx;let x=this.type;this.render=function(B,F,q){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const U=o.getRenderTarget(),D=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),et=o.state;et.setBlending(lr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const ot=x!==xa&&this.type===xa,ct=x===xa&&this.type!==xa;for(let rt=0,j=B.length;rt<j;rt++){const ft=B[rt],Z=ft.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const xt=Z.getFrameExtents();if(l.multiply(xt),f.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/xt.x),l.x=f.x*xt.x,Z.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/xt.y),l.y=f.y*xt.y,Z.mapSize.y=f.y)),Z.map===null||ot===!0||ct===!0){const pt=this.type!==xa?{minFilter:si,magFilter:si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qr(l.x,l.y,pt),Z.map.texture.name=ft.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const G=Z.getViewportCount();for(let pt=0;pt<G;pt++){const Tt=Z.getViewport(pt);d.set(f.x*Tt.x,f.y*Tt.y,f.x*Tt.z,f.y*Tt.w),et.viewport(d),Z.updateMatrices(ft,pt),s=Z.getFrustum(),A(F,q,Z.camera,ft,this.type)}Z.isPointLightShadow!==!0&&this.type===xa&&L(Z,q),Z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(U,D,V)};function L(B,F){const q=e.update(R);y.defines.VSM_SAMPLES!==B.blurSamples&&(y.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Qr(l.x,l.y)),y.uniforms.shadow_pass.value=B.map.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(F,null,q,y,R,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(F,null,q,S,R,null)}function C(B,F,q,U){let D=null;const V=q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(V!==void 0)D=V;else if(D=q.isPointLight===!0?g:h,o.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const et=D.uuid,ot=F.uuid;let ct=m[et];ct===void 0&&(ct={},m[et]=ct);let rt=ct[ot];rt===void 0&&(rt=D.clone(),ct[ot]=rt,F.addEventListener("dispose",z)),D=rt}if(D.visible=F.visible,D.wireframe=F.wireframe,U===xa?D.side=F.shadowSide!==null?F.shadowSide:F.side:D.side=F.shadowSide!==null?F.shadowSide:p[F.side],D.alphaMap=F.alphaMap,D.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,D.map=F.map,D.clipShadows=F.clipShadows,D.clippingPlanes=F.clippingPlanes,D.clipIntersection=F.clipIntersection,D.displacementMap=F.displacementMap,D.displacementScale=F.displacementScale,D.displacementBias=F.displacementBias,D.wireframeLinewidth=F.wireframeLinewidth,D.linewidth=F.linewidth,q.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const et=o.properties.get(D);et.light=q}return D}function A(B,F,q,U,D){if(B.visible===!1)return;if(B.layers.test(F.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&D===xa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,B.matrixWorld);const ot=e.update(B),ct=B.material;if(Array.isArray(ct)){const rt=ot.groups;for(let j=0,ft=rt.length;j<ft;j++){const Z=rt[j],xt=ct[Z.materialIndex];if(xt&&xt.visible){const G=C(B,xt,U,D);B.onBeforeShadow(o,B,F,q,ot,G,Z),o.renderBufferDirect(q,null,ot,G,B,Z),B.onAfterShadow(o,B,F,q,ot,G,Z)}}}else if(ct.visible){const rt=C(B,ct,U,D);B.onBeforeShadow(o,B,F,q,ot,rt,null),o.renderBufferDirect(q,null,ot,rt,B,null),B.onAfterShadow(o,B,F,q,ot,rt,null)}}const et=B.children;for(let ot=0,ct=et.length;ot<ct;ot++)A(et[ot],F,q,U,D)}function z(B){B.target.removeEventListener("dispose",z);for(const q in m){const U=m[q],D=B.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}const QC={[op]:lp,[cp]:dp,[up]:hp,[ao]:fp,[lp]:op,[dp]:cp,[hp]:up,[fp]:ao};function JC(o,e){function i(){let Y=!1;const wt=new Je;let zt=null;const Yt=new Je(0,0,0,0);return{setMask:function(bt){zt!==bt&&!Y&&(o.colorMask(bt,bt,bt,bt),zt=bt)},setLocked:function(bt){Y=bt},setClear:function(bt,yt,Qt,he,Xe){Xe===!0&&(bt*=he,yt*=he,Qt*=he),wt.set(bt,yt,Qt,he),Yt.equals(wt)===!1&&(o.clearColor(bt,yt,Qt,he),Yt.copy(wt))},reset:function(){Y=!1,zt=null,Yt.set(-1,0,0,0)}}}function s(){let Y=!1,wt=!1,zt=null,Yt=null,bt=null;return{setReversed:function(yt){if(wt!==yt){const Qt=e.get("EXT_clip_control");yt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),wt=yt;const he=bt;bt=null,this.setClear(he)}},getReversed:function(){return wt},setTest:function(yt){yt?nt(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(yt){zt!==yt&&!Y&&(o.depthMask(yt),zt=yt)},setFunc:function(yt){if(wt&&(yt=QC[yt]),Yt!==yt){switch(yt){case op:o.depthFunc(o.NEVER);break;case lp:o.depthFunc(o.ALWAYS);break;case cp:o.depthFunc(o.LESS);break;case ao:o.depthFunc(o.LEQUAL);break;case up:o.depthFunc(o.EQUAL);break;case fp:o.depthFunc(o.GEQUAL);break;case dp:o.depthFunc(o.GREATER);break;case hp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=yt}},setLocked:function(yt){Y=yt},setClear:function(yt){bt!==yt&&(wt&&(yt=1-yt),o.clearDepth(yt),bt=yt)},reset:function(){Y=!1,zt=null,Yt=null,bt=null,wt=!1}}}function l(){let Y=!1,wt=null,zt=null,Yt=null,bt=null,yt=null,Qt=null,he=null,Xe=null;return{setTest:function(be){Y||(be?nt(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(be){wt!==be&&!Y&&(o.stencilMask(be),wt=be)},setFunc:function(be,en,pn){(zt!==be||Yt!==en||bt!==pn)&&(o.stencilFunc(be,en,pn),zt=be,Yt=en,bt=pn)},setOp:function(be,en,pn){(yt!==be||Qt!==en||he!==pn)&&(o.stencilOp(be,en,pn),yt=be,Qt=en,he=pn)},setLocked:function(be){Y=be},setClear:function(be){Xe!==be&&(o.clearStencil(be),Xe=be)},reset:function(){Y=!1,wt=null,zt=null,Yt=null,bt=null,yt=null,Qt=null,he=null,Xe=null}}}const f=new i,d=new s,h=new l,g=new WeakMap,m=new WeakMap;let v={},p={},y=new WeakMap,S=[],E=null,R=!1,M=null,x=null,L=null,C=null,A=null,z=null,B=null,F=new Ye(0,0,0),q=0,U=!1,D=null,V=null,et=null,ot=null,ct=null;const rt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ft=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=ft>=1):Z.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=ft>=2);let xt=null,G={};const pt=o.getParameter(o.SCISSOR_BOX),Tt=o.getParameter(o.VIEWPORT),ce=new Je().fromArray(pt),P=new Je().fromArray(Tt);function ut(Y,wt,zt,Yt){const bt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(Y,yt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<zt;Qt++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(wt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return yt}const k={};k[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),k[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),k[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),nt(o.DEPTH_TEST),d.setFunc(ao),$t(!1),Pt(z_),nt(o.CULL_FACE),De(lr);function nt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function Et(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function Ut(Y,wt){return p[Y]!==wt?(o.bindFramebuffer(Y,wt),p[Y]=wt,Y===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),Y===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(Y,wt){let zt=S,Yt=!1;if(Y){zt=y.get(wt),zt===void 0&&(zt=[],y.set(wt,zt));const bt=Y.textures;if(zt.length!==bt.length||zt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Qt=bt.length;yt<Qt;yt++)zt[yt]=o.COLOR_ATTACHMENT0+yt;zt.length=bt.length,Yt=!0}}else zt[0]!==o.BACK&&(zt[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(zt)}function St(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const Xt={[jr]:o.FUNC_ADD,[iT]:o.FUNC_SUBTRACT,[aT]:o.FUNC_REVERSE_SUBTRACT};Xt[rT]=o.MIN,Xt[sT]=o.MAX;const H={[oT]:o.ZERO,[lT]:o.ONE,[cT]:o.SRC_COLOR,[rp]:o.SRC_ALPHA,[mT]:o.SRC_ALPHA_SATURATE,[hT]:o.DST_COLOR,[fT]:o.DST_ALPHA,[uT]:o.ONE_MINUS_SRC_COLOR,[sp]:o.ONE_MINUS_SRC_ALPHA,[pT]:o.ONE_MINUS_DST_COLOR,[dT]:o.ONE_MINUS_DST_ALPHA,[gT]:o.CONSTANT_COLOR,[vT]:o.ONE_MINUS_CONSTANT_COLOR,[_T]:o.CONSTANT_ALPHA,[xT]:o.ONE_MINUS_CONSTANT_ALPHA};function De(Y,wt,zt,Yt,bt,yt,Qt,he,Xe,be){if(Y===lr){R===!0&&(Et(o.BLEND),R=!1);return}if(R===!1&&(nt(o.BLEND),R=!0),Y!==nT){if(Y!==M||be!==U){if((x!==jr||A!==jr)&&(o.blendEquation(o.FUNC_ADD),x=jr,A=jr),be)switch(Y){case no:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case P_:o.blendFunc(o.ONE,o.ONE);break;case I_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case B_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case no:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case P_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case I_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,C=null,z=null,B=null,F.set(0,0,0),q=0,M=Y,U=be}return}bt=bt||wt,yt=yt||zt,Qt=Qt||Yt,(wt!==x||bt!==A)&&(o.blendEquationSeparate(Xt[wt],Xt[bt]),x=wt,A=bt),(zt!==L||Yt!==C||yt!==z||Qt!==B)&&(o.blendFuncSeparate(H[zt],H[Yt],H[yt],H[Qt]),L=zt,C=Yt,z=yt,B=Qt),(he.equals(F)===!1||Xe!==q)&&(o.blendColor(he.r,he.g,he.b,Xe),F.copy(he),q=Xe),M=Y,U=!1}function ee(Y,wt){Y.side===Wi?Et(o.CULL_FACE):nt(o.CULL_FACE);let zt=Y.side===Wn;wt&&(zt=!zt),$t(zt),Y.blending===no&&Y.transparent===!1?De(lr):De(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),d.setFunc(Y.depthFunc),d.setTest(Y.depthTest),d.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const Yt=Y.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(Y.stencilWriteMask),h.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),h.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Vt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(Y){D!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),D=Y)}function Pt(Y){Y!==$E?(nt(o.CULL_FACE),Y!==V&&(Y===z_?o.cullFace(o.BACK):Y===tT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),V=Y}function oe(Y){Y!==et&&(j&&o.lineWidth(Y),et=Y)}function Vt(Y,wt,zt){Y?(nt(o.POLYGON_OFFSET_FILL),(ot!==wt||ct!==zt)&&(o.polygonOffset(wt,zt),ot=wt,ct=zt)):Et(o.POLYGON_OFFSET_FILL)}function Ot(Y){Y?nt(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function se(Y){Y===void 0&&(Y=o.TEXTURE0+rt-1),xt!==Y&&(o.activeTexture(Y),xt=Y)}function fe(Y,wt,zt){zt===void 0&&(xt===null?zt=o.TEXTURE0+rt-1:zt=xt);let Yt=G[zt];Yt===void 0&&(Yt={type:void 0,texture:void 0},G[zt]=Yt),(Yt.type!==Y||Yt.texture!==wt)&&(xt!==zt&&(o.activeTexture(zt),xt=zt),o.bindTexture(Y,wt||k[Y]),Yt.type=Y,Yt.texture=wt)}function N(){const Y=G[xt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Bt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function te(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Nt(Y){ce.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),ce.copy(Y))}function ne(Y){P.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),P.copy(Y))}function jt(Y,wt){let zt=m.get(wt);zt===void 0&&(zt=new WeakMap,m.set(wt,zt));let Yt=zt.get(Y);Yt===void 0&&(Yt=o.getUniformBlockIndex(wt,Y.name),zt.set(Y,Yt))}function Ft(Y,wt){const Yt=m.get(wt).get(Y);g.get(wt)!==Yt&&(o.uniformBlockBinding(wt,Yt,Y.__bindingPointIndex),g.set(wt,Yt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,G={},p={},y=new WeakMap,S=[],E=null,R=!1,M=null,x=null,L=null,C=null,A=null,z=null,B=null,F=new Ye(0,0,0),q=0,U=!1,D=null,V=null,et=null,ot=null,ct=null,ce.set(0,0,o.canvas.width,o.canvas.height),P.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:nt,disable:Et,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:St,setBlending:De,setMaterial:ee,setFlipSided:$t,setCullFace:Pt,setLineWidth:oe,setPolygonOffset:Vt,setScissorTest:Ot,activeTexture:se,bindTexture:fe,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:te,texImage3D:At,updateUBOMapping:jt,uniformBlockBinding:Ft,texStorage2D:Dt,texStorage3D:Wt,texSubImage2D:gt,texSubImage3D:Mt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Bt,scissor:Nt,viewport:ne,reset:pe}}function $C(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,v=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return S?new OffscreenCanvas(N,T):El("canvas")}function R(N,T,$){let gt=1;const Mt=fe(N);if((Mt.width>$||Mt.height>$)&&(gt=$/Math.max(Mt.width,Mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const mt=Math.floor(gt*Mt.width),Bt=Math.floor(gt*Mt.height);p===void 0&&(p=E(mt,Bt));const Dt=T?E(mt,Bt):p;return Dt.width=mt,Dt.height=Bt,Dt.getContext("2d").drawImage(N,0,0,mt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+mt+"x"+Bt+")."),Dt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function M(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function C(N,T,$,gt,Mt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let mt=T;if(T===o.RED&&($===o.FLOAT&&(mt=o.R32F),$===o.HALF_FLOAT&&(mt=o.R16F),$===o.UNSIGNED_BYTE&&(mt=o.R8)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.R8UI),$===o.UNSIGNED_SHORT&&(mt=o.R16UI),$===o.UNSIGNED_INT&&(mt=o.R32UI),$===o.BYTE&&(mt=o.R8I),$===o.SHORT&&(mt=o.R16I),$===o.INT&&(mt=o.R32I)),T===o.RG&&($===o.FLOAT&&(mt=o.RG32F),$===o.HALF_FLOAT&&(mt=o.RG16F),$===o.UNSIGNED_BYTE&&(mt=o.RG8)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RG8UI),$===o.UNSIGNED_SHORT&&(mt=o.RG16UI),$===o.UNSIGNED_INT&&(mt=o.RG32UI),$===o.BYTE&&(mt=o.RG8I),$===o.SHORT&&(mt=o.RG16I),$===o.INT&&(mt=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),$===o.UNSIGNED_INT&&(mt=o.RGB32UI),$===o.BYTE&&(mt=o.RGB8I),$===o.SHORT&&(mt=o.RGB16I),$===o.INT&&(mt=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),$===o.UNSIGNED_INT&&(mt=o.RGBA32UI),$===o.BYTE&&(mt=o.RGBA8I),$===o.SHORT&&(mt=o.RGBA16I),$===o.INT&&(mt=o.RGBA32I)),T===o.RGB&&($===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(mt=o.R11F_G11F_B10F)),T===o.RGBA){const Bt=Mt?Lu:Oe.getTransfer(gt);$===o.FLOAT&&(mt=o.RGBA32F),$===o.HALF_FLOAT&&(mt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(mt=Bt===qe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function A(N,T){let $;return N?T===null||T===Kr||T===yl?$=o.DEPTH24_STENCIL8:T===ya?$=o.DEPTH32F_STENCIL8:T===xl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kr||T===yl?$=o.DEPTH_COMPONENT24:T===ya?$=o.DEPTH_COMPONENT32F:T===xl&&($=o.DEPTH_COMPONENT16),$}function z(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==Ni?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function B(N){const T=N.target;T.removeEventListener("dispose",B),q(T),T.isVideoTexture&&v.delete(T)}function F(N){const T=N.target;T.removeEventListener("dispose",F),D(T)}function q(N){const T=s.get(N);if(T.__webglInit===void 0)return;const $=N.source,gt=y.get($);if(gt){const Mt=gt[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(N),Object.keys(gt).length===0&&y.delete($)}s.remove(N)}function U(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const $=N.source,gt=y.get($);delete gt[T.__cacheKey],d.memory.textures--}function D(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Mt=0;Mt<T.__webglFramebuffer[gt].length;Mt++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Mt]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=N.textures;for(let gt=0,Mt=$.length;gt<Mt;gt++){const mt=s.get($[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove($[gt])}s.remove(N)}let V=0;function et(){V=0}function ot(){const N=V;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),V+=1,N}function ct(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function rt(N,T){const $=s.get(N);if(N.isVideoTexture&&Ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k($,N,T);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function j(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){k($,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function ft(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){k($,N,T);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const $=s.get(N);if(N.version>0&&$.__version!==N.version){nt($,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const xt={[_l]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[gp]:o.MIRRORED_REPEAT},G={[si]:o.NEAREST,[wT]:o.NEAREST_MIPMAP_NEAREST,[eu]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[Mh]:o.LINEAR_MIPMAP_NEAREST,[Wr]:o.LINEAR_MIPMAP_LINEAR},pt={[OT]:o.NEVER,[HT]:o.ALWAYS,[zT]:o.LESS,[iy]:o.LEQUAL,[PT]:o.EQUAL,[FT]:o.GEQUAL,[IT]:o.GREATER,[BT]:o.NOTEQUAL};function Tt(N,T){if(T.type===ya&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ni||T.magFilter===Mh||T.magFilter===eu||T.magFilter===Wr||T.minFilter===Ni||T.minFilter===Mh||T.minFilter===eu||T.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,xt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,xt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,xt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,G[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,G[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==eu&&T.minFilter!==Wr||T.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ce(N,T){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B));const gt=T.source;let Mt=y.get(gt);Mt===void 0&&(Mt={},y.set(gt,Mt));const mt=ct(T);if(mt!==N.__cacheKey){Mt[mt]===void 0&&(Mt[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Mt[mt].usedTimes++;const Bt=Mt[N.__cacheKey];Bt!==void 0&&(Mt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&U(T)),N.__cacheKey=mt,N.__webglTexture=Mt[mt].texture}return $}function P(N,T,$){return Math.floor(Math.floor(N/$)/T)}function ut(N,T,$,gt){const mt=N.updateRanges;if(mt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,$,gt,T.data);else{mt.sort((At,Nt)=>At.start-Nt.start);let Bt=0;for(let At=1;At<mt.length;At++){const Nt=mt[Bt],ne=mt[At],jt=Nt.start+Nt.count,Ft=P(ne.start,T.width,4),pe=P(Nt.start,T.width,4);ne.start<=jt+1&&Ft===pe&&P(ne.start+ne.count-1,T.width,4)===Ft?Nt.count=Math.max(Nt.count,ne.start+ne.count-Nt.start):(++Bt,mt[Bt]=ne)}mt.length=Bt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Wt=o.getParameter(o.UNPACK_SKIP_PIXELS),te=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let At=0,Nt=mt.length;At<Nt;At++){const ne=mt[At],jt=Math.floor(ne.start/4),Ft=Math.ceil(ne.count/4),pe=jt%T.width,Y=Math.floor(jt/T.width),wt=Ft,zt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,Y),i.texSubImage2D(o.TEXTURE_2D,0,pe,Y,wt,zt,$,gt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,te)}}function k(N,T,$){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const Mt=ce(N,T),mt=T.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+$);const Bt=s.get(mt);if(mt.version!==Bt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+$);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Wt=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),te=T.colorSpace===rr||Dt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let At=R(T.image,!1,l.maxTextureSize);At=se(T,At);const Nt=f.convert(T.format,T.colorSpace),ne=f.convert(T.type);let jt=C(T.internalFormat,Nt,ne,T.colorSpace,T.isVideoTexture);Tt(gt,T);let Ft;const pe=T.mipmaps,Y=T.isVideoTexture!==!0,wt=Bt.__version===void 0||Mt===!0,zt=mt.dataReady,Yt=z(T,At);if(T.isDepthTexture)jt=A(T.format===Ml,T.type),wt&&(Y?i.texStorage2D(o.TEXTURE_2D,1,jt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Nt,ne,null));else if(T.isDataTexture)if(pe.length>0){Y&&wt&&i.texStorage2D(o.TEXTURE_2D,Yt,jt,pe[0].width,pe[0].height);for(let bt=0,yt=pe.length;bt<yt;bt++)Ft=pe[bt],Y?zt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Nt,ne,Ft.data):i.texImage2D(o.TEXTURE_2D,bt,jt,Ft.width,Ft.height,0,Nt,ne,Ft.data);T.generateMipmaps=!1}else Y?(wt&&i.texStorage2D(o.TEXTURE_2D,Yt,jt,At.width,At.height),zt&&ut(T,At,Nt,ne)):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Nt,ne,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,jt,pe[0].width,pe[0].height,At.depth);for(let bt=0,yt=pe.length;bt<yt;bt++)if(Ft=pe[bt],T.format!==Li)if(Nt!==null)if(Y){if(zt)if(T.layerUpdates.size>0){const Qt=rx(Ft.width,Ft.height,T.format,T.type);for(const he of T.layerUpdates){const Xe=Ft.data.subarray(he*Qt/Ft.data.BYTES_PER_ELEMENT,(he+1)*Qt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,he,Ft.width,Ft.height,1,Nt,Xe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,At.depth,Nt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,jt,Ft.width,Ft.height,At.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?zt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,At.depth,Nt,ne,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,jt,Ft.width,Ft.height,At.depth,0,Nt,ne,Ft.data)}else{Y&&wt&&i.texStorage2D(o.TEXTURE_2D,Yt,jt,pe[0].width,pe[0].height);for(let bt=0,yt=pe.length;bt<yt;bt++)Ft=pe[bt],T.format!==Li?Nt!==null?Y?zt&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Nt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?zt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Nt,ne,Ft.data):i.texImage2D(o.TEXTURE_2D,bt,jt,Ft.width,Ft.height,0,Nt,ne,Ft.data)}else if(T.isDataArrayTexture)if(Y){if(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,jt,At.width,At.height,At.depth),zt)if(T.layerUpdates.size>0){const bt=rx(At.width,At.height,T.format,T.type);for(const yt of T.layerUpdates){const Qt=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,Nt,ne,Qt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Nt,ne,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,At.width,At.height,At.depth,0,Nt,ne,At.data);else if(T.isData3DTexture)Y?(wt&&i.texStorage3D(o.TEXTURE_3D,Yt,jt,At.width,At.height,At.depth),zt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Nt,ne,At.data)):i.texImage3D(o.TEXTURE_3D,0,jt,At.width,At.height,At.depth,0,Nt,ne,At.data);else if(T.isFramebufferTexture){if(wt)if(Y)i.texStorage2D(o.TEXTURE_2D,Yt,jt,At.width,At.height);else{let bt=At.width,yt=At.height;for(let Qt=0;Qt<Yt;Qt++)i.texImage2D(o.TEXTURE_2D,Qt,jt,bt,yt,0,Nt,ne,null),bt>>=1,yt>>=1}}else if(pe.length>0){if(Y&&wt){const bt=fe(pe[0]);i.texStorage2D(o.TEXTURE_2D,Yt,jt,bt.width,bt.height)}for(let bt=0,yt=pe.length;bt<yt;bt++)Ft=pe[bt],Y?zt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Nt,ne,Ft):i.texImage2D(o.TEXTURE_2D,bt,jt,Nt,ne,Ft);T.generateMipmaps=!1}else if(Y){if(wt){const bt=fe(At);i.texStorage2D(o.TEXTURE_2D,Yt,jt,bt.width,bt.height)}zt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,ne,At)}else i.texImage2D(o.TEXTURE_2D,0,jt,Nt,ne,At);M(T)&&x(gt),Bt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function nt(N,T,$){if(T.image.length!==6)return;const gt=ce(N,T),Mt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+$);const mt=s.get(Mt);if(Mt.version!==mt.__version||gt===!0){i.activeTexture(o.TEXTURE0+$);const Bt=Oe.getPrimaries(Oe.workingColorSpace),Dt=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),Wt=T.colorSpace===rr||Bt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,Nt=[];for(let yt=0;yt<6;yt++)!te&&!At?Nt[yt]=R(T.image[yt],!0,l.maxCubemapSize):Nt[yt]=At?T.image[yt].image:T.image[yt],Nt[yt]=se(T,Nt[yt]);const ne=Nt[0],jt=f.convert(T.format,T.colorSpace),Ft=f.convert(T.type),pe=C(T.internalFormat,jt,Ft,T.colorSpace),Y=T.isVideoTexture!==!0,wt=mt.__version===void 0||gt===!0,zt=Mt.dataReady;let Yt=z(T,ne);Tt(o.TEXTURE_CUBE_MAP,T);let bt;if(te){Y&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,pe,ne.width,ne.height);for(let yt=0;yt<6;yt++){bt=Nt[yt].mipmaps;for(let Qt=0;Qt<bt.length;Qt++){const he=bt[Qt];T.format!==Li?jt!==null?Y?zt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,he.width,he.height,jt,he.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,he.width,he.height,jt,Ft,he.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,pe,he.width,he.height,0,jt,Ft,he.data)}}}else{if(bt=T.mipmaps,Y&&wt){bt.length>0&&Yt++;const yt=fe(Nt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,pe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){Y?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Nt[yt].width,Nt[yt].height,jt,Ft,Nt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pe,Nt[yt].width,Nt[yt].height,0,jt,Ft,Nt[yt].data);for(let Qt=0;Qt<bt.length;Qt++){const Xe=bt[Qt].image[yt].image;Y?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,Xe.width,Xe.height,jt,Ft,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,pe,Xe.width,Xe.height,0,jt,Ft,Xe.data)}}else{Y?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,jt,Ft,Nt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pe,jt,Ft,Nt[yt]);for(let Qt=0;Qt<bt.length;Qt++){const he=bt[Qt];Y?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,jt,Ft,he.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,pe,jt,Ft,he.image[yt])}}}M(T)&&x(o.TEXTURE_CUBE_MAP),mt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Et(N,T,$,gt,Mt,mt){const Bt=f.convert($.format,$.colorSpace),Dt=f.convert($.type),Wt=C($.internalFormat,Bt,Dt,$.colorSpace),te=s.get(T),At=s.get($);if(At.__renderTarget=T,!te.__hasExternalTextures){const Nt=Math.max(1,T.width>>mt),ne=Math.max(1,T.height>>mt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,mt,Wt,Nt,ne,T.depth,0,Bt,Dt,null):i.texImage2D(Mt,mt,Wt,Nt,ne,0,Bt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Mt,At.__webglTexture,0,oe(T)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Mt,At.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(N,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const gt=T.depthTexture,Mt=gt&&gt.isDepthTexture?gt.type:null,mt=A(T.stencilBuffer,Mt),Bt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=oe(T);Vt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,mt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,N)}else{const gt=T.textures;for(let Mt=0;Mt<gt.length;Mt++){const mt=gt[Mt],Bt=f.convert(mt.format,mt.colorSpace),Dt=f.convert(mt.type),Wt=C(mt.internalFormat,Bt,Dt,mt.colorSpace),te=oe(T);$&&Vt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Wt,T.width,T.height):Vt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),rt(T.depthTexture,0);const Mt=gt.__webglTexture,mt=oe(T);if(T.depthTexture.format===Sl)Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===Ml)Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function St(N){const T=s.get(N),$=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Mt)};gt.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=gt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const gt=N.texture.mipmaps;gt&&gt.length>0?Ct(T.__webglFramebuffer[0],N):Ct(T.__webglFramebuffer,N)}else if($){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[gt],N,!1);else{const Mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}else{const gt=N.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,N,!1);else{const Mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(N,T,$){const gt=s.get(N);T!==void 0&&Et(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&St(N)}function H(N){const T=N.texture,$=s.get(N),gt=s.get(T);N.addEventListener("dispose",F);const Mt=N.textures,mt=N.isWebGLCubeRenderTarget===!0,Bt=Mt.length>1;if(Bt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),mt){$.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<T.mipmaps.length;Wt++)$.__webglFramebuffer[Dt][Wt]=o.createFramebuffer()}else $.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)$.__webglFramebuffer[Dt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let Dt=0,Wt=Mt.length;Dt<Wt;Dt++){const te=s.get(Mt[Dt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Vt(N)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Wt=Mt[Dt];$.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt]);const te=f.convert(Wt.format,Wt.colorSpace),At=f.convert(Wt.type),Nt=C(Wt.internalFormat,te,At,Wt.colorSpace,N.isXRRenderTarget===!0),ne=oe(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Nt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut($.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Tt(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)Et($.__webglFramebuffer[Dt][Wt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else Et($.__webglFramebuffer[Dt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(T)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Bt){for(let Dt=0,Wt=Mt.length;Dt<Wt;Dt++){const te=Mt[Dt],At=s.get(te);let Nt=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,At.__webglTexture),Tt(Nt,te),Et($.__webglFramebuffer,N,te,o.COLOR_ATTACHMENT0+Dt,Nt,0),M(te)&&x(Nt)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Dt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,gt.__webglTexture),Tt(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)Et($.__webglFramebuffer[Wt],N,T,o.COLOR_ATTACHMENT0,Dt,Wt);else Et($.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Dt,0);M(T)&&x(Dt),i.unbindTexture()}N.depthBuffer&&St(N)}function De(N){const T=N.textures;for(let $=0,gt=T.length;$<gt;$++){const Mt=T[$];if(M(Mt)){const mt=L(N),Bt=s.get(Mt).__webglTexture;i.bindTexture(mt,Bt),x(mt),i.unbindTexture()}}}const ee=[],$t=[];function Pt(N){if(N.samples>0){if(Vt(N)===!1){const T=N.textures,$=N.width,gt=N.height;let Mt=o.COLOR_BUFFER_BIT;const mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(N),Dt=T.length>1;if(Dt)for(let te=0;te<T.length;te++)i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Wt=N.texture.mipmaps;Wt&&Wt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let te=0;te<T.length;te++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[te]);const At=s.get(T[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,$,gt,0,0,$,gt,Mt,o.NEAREST),g===!0&&(ee.length=0,$t.length=0,ee.push(o.COLOR_ATTACHMENT0+te),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ee.push(mt),$t.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ee))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let te=0;te<T.length;te++){i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[te]);const At=s.get(T[te]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function oe(N){return Math.min(l.maxSamples,N.samples)}function Vt(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(N){const T=d.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function se(N,T){const $=N.colorSpace,gt=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==oo&&$!==rr&&(Oe.getTransfer($)===qe?(gt!==Li||Mt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=et,this.setTexture2D=rt,this.setTexture2DArray=j,this.setTexture3D=ft,this.setTextureCube=Z,this.rebindTextures=Xt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Vt}function t3(o,e){function i(s,l=rr){let f;const d=Oe.getTransfer(l);if(s===Ma)return o.UNSIGNED_BYTE;if(s===nm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===im)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Jx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===$x)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Kx)return o.BYTE;if(s===Qx)return o.SHORT;if(s===xl)return o.UNSIGNED_SHORT;if(s===em)return o.INT;if(s===Kr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Al)return o.HALF_FLOAT;if(s===ty)return o.ALPHA;if(s===ey)return o.RGB;if(s===Li)return o.RGBA;if(s===Sl)return o.DEPTH_COMPONENT;if(s===Ml)return o.DEPTH_STENCIL;if(s===am)return o.RED;if(s===rm)return o.RED_INTEGER;if(s===ny)return o.RG;if(s===sm)return o.RG_INTEGER;if(s===om)return o.RGBA_INTEGER;if(s===Eu||s===Tu||s===bu||s===Au)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Eu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Eu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Tu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Au)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vp||s===_p||s===xp||s===yp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===vp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===_p)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Sp||s===Mp||s===Ep)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Sp||s===Mp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp||s===Pp||s===Ip)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===zp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ip)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Bp||s===Fp||s===Hp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Bp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Fp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Gp||s===Vp||s===kp||s===Xp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Gp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Vp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===kp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Xp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===yl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const e3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n3=`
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

}`;class i3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new gy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Qi({vertexShader:e3,fragmentShader:n3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new fo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a3 extends uo{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",g=1,m=null,v=null,p=null,y=null,S=null,E=null;const R=typeof XRWebGLBinding<"u",M=new i3,x={},L=i.getContextAttributes();let C=null,A=null;const z=[],B=[],F=new He;let q=null;const U=new Di;U.viewport=new Je;const D=new Di;D.viewport=new Je;const V=[U,D],et=new bb;let ot=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let nt=z[k];return nt===void 0&&(nt=new jh,z[k]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(k){let nt=z[k];return nt===void 0&&(nt=new jh,z[k]=nt),nt.getGripSpace()},this.getHand=function(k){let nt=z[k];return nt===void 0&&(nt=new jh,z[k]=nt),nt.getHandSpace()};function rt(k){const nt=B.indexOf(k.inputSource);if(nt===-1)return;const Et=z[nt];Et!==void 0&&(Et.update(k.inputSource,k.frame,m||d),Et.dispatchEvent({type:k.type,data:k.inputSource}))}function j(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",ft);for(let k=0;k<z.length;k++){const nt=B[k];nt!==null&&(B[k]=null,z[k].disconnect(nt))}ot=null,ct=null,M.reset();for(const k in x)delete x[k];e.setRenderTarget(C),S=null,y=null,p=null,l=null,A=null,ut.stop(),s.isPresenting=!1,e.setPixelRatio(q),e.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){f=k,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){h=k,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(k){m=k},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(C=e.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",j),l.addEventListener("inputsourceschange",ft),L.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(F),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,Ct=null;L.depth&&(Ct=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=L.stencil?Ml:Sl,Ut=L.stencil?yl:Kr);const St={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(St),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new Qr(y.textureWidth,y.textureHeight,{format:Li,type:Ma,depthTexture:new my(y.textureWidth,y.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Et={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(l,i,Et),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new Qr(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await l.requestReferenceSpace(h),ut.setContext(l),ut.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(k){for(let nt=0;nt<k.removed.length;nt++){const Et=k.removed[nt],Ut=B.indexOf(Et);Ut>=0&&(B[Ut]=null,z[Ut].disconnect(Et))}for(let nt=0;nt<k.added.length;nt++){const Et=k.added[nt];let Ut=B.indexOf(Et);if(Ut===-1){for(let St=0;St<z.length;St++)if(St>=B.length){B.push(Et),Ut=St;break}else if(B[St]===null){B[St]=Et,Ut=St;break}if(Ut===-1)break}const Ct=z[Ut];Ct&&Ct.connect(Et)}}const Z=new lt,xt=new lt;function G(k,nt,Et){Z.setFromMatrixPosition(nt.matrixWorld),xt.setFromMatrixPosition(Et.matrixWorld);const Ut=Z.distanceTo(xt),Ct=nt.projectionMatrix.elements,St=Et.projectionMatrix.elements,Xt=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),De=(Ct[9]+1)/Ct[5],ee=(Ct[9]-1)/Ct[5],$t=(Ct[8]-1)/Ct[0],Pt=(St[8]+1)/St[0],oe=Xt*$t,Vt=Xt*Pt,Ot=Ut/(-$t+Pt),se=Ot*-$t;if(nt.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(se),k.translateZ(Ot),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Ct[10]===-1)k.projectionMatrix.copy(nt.projectionMatrix),k.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const fe=Xt+Ot,N=H+Ot,T=oe-se,$=Vt+(Ut-se),gt=De*H/N*fe,Mt=ee*H/N*fe;k.projectionMatrix.makePerspective(T,$,gt,Mt,fe,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function pt(k,nt){nt===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(nt.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(l===null)return;let nt=k.near,Et=k.far;M.texture!==null&&(M.depthNear>0&&(nt=M.depthNear),M.depthFar>0&&(Et=M.depthFar)),et.near=D.near=U.near=nt,et.far=D.far=U.far=Et,(ot!==et.near||ct!==et.far)&&(l.updateRenderState({depthNear:et.near,depthFar:et.far}),ot=et.near,ct=et.far),et.layers.mask=k.layers.mask|6,U.layers.mask=et.layers.mask&3,D.layers.mask=et.layers.mask&5;const Ut=k.parent,Ct=et.cameras;pt(et,Ut);for(let St=0;St<Ct.length;St++)pt(Ct[St],Ut);Ct.length===2?G(et,U,D):et.projectionMatrix.copy(U.projectionMatrix),Tt(k,et,Ut)};function Tt(k,nt,Et){Et===null?k.matrix.copy(nt.matrixWorld):(k.matrix.copy(Et.matrixWorld),k.matrix.invert(),k.matrix.multiply(nt.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(nt.projectionMatrix),k.projectionMatrixInverse.copy(nt.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=jp*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(k){g=k,y!==null&&(y.fixedFoveation=k),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=k)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(et)},this.getCameraTexture=function(k){return x[k]};let ce=null;function P(k,nt){if(v=nt.getViewerPose(m||d),E=nt,v!==null){const Et=v.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Ut=!1;Et.length!==et.cameras.length&&(et.cameras.length=0,Ut=!0);for(let H=0;H<Et.length;H++){const De=Et[H];let ee=null;if(S!==null)ee=S.getViewport(De);else{const Pt=p.getViewSubImage(y,De);ee=Pt.viewport,H===0&&(e.setRenderTargetTextures(A,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(A))}let $t=V[H];$t===void 0&&($t=new Di,$t.layers.enable(H),$t.viewport=new Je,V[H]=$t),$t.matrix.fromArray(De.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(De.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ee.x,ee.y,ee.width,ee.height),H===0&&(et.matrix.copy($t.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),Ut===!0&&et.cameras.push($t)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const H=p.getDepthInformation(Et[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Ct&&Ct.includes("camera-access")&&R){e.state.unbindTexture(),p=s.getBinding();for(let H=0;H<Et.length;H++){const De=Et[H].camera;if(De){let ee=x[De];ee||(ee=new gy,x[De]=ee);const $t=p.getCameraImage(De);ee.sourceTexture=$t}}}}for(let Et=0;Et<z.length;Et++){const Ut=B[Et],Ct=z[Et];Ut!==null&&Ct!==void 0&&Ct.update(Ut,nt,m||d)}ce&&ce(k,nt),nt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:nt}),E=null}const ut=new _y;ut.setAnimationLoop(P),this.setAnimationLoop=function(k){ce=k},this.dispose=function(){}}}const Gr=new Ea,r3=new vn;function s3(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,fy(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,L,C,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(M,x):x.isMeshToonMaterial?(f(M,x),p(M,x)):x.isMeshPhongMaterial?(f(M,x),v(M,x)):x.isMeshStandardMaterial?(f(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,A)):x.isMeshMatcapMaterial?(f(M,x),E(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),R(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?g(M,x,L,C):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Wn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Wn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const L=e.get(x),C=L.envMap,A=L.envMapRotation;C&&(M.envMap.value=C,Gr.copy(A),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),M.envMapRotation.value.setFromMatrix4(r3.makeRotationFromEuler(Gr)),M.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,L,C){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*L,M.scale.value=C*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,L){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const L=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function o3(o,e,i,s){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,C){const A=C.program;s.uniformBlockBinding(L,A)}function m(L,C){let A=l[L.id];A===void 0&&(E(L),A=v(L),l[L.id]=A,L.addEventListener("dispose",M));const z=C.program;s.updateUBOMapping(L,z);const B=e.render.frame;f[L.id]!==B&&(y(L),f[L.id]=B)}function v(L){const C=p();L.__bindingPointIndex=C;const A=o.createBuffer(),z=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,z,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,C,A),A}function p(){for(let L=0;L<h;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const C=l[L.id],A=L.uniforms,z=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,C);for(let B=0,F=A.length;B<F;B++){const q=Array.isArray(A[B])?A[B]:[A[B]];for(let U=0,D=q.length;U<D;U++){const V=q[U];if(S(V,B,U,z)===!0){const et=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let ct=0;for(let rt=0;rt<ot.length;rt++){const j=ot[rt],ft=R(j);typeof j=="number"||typeof j=="boolean"?(V.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,et+ct,V.__data)):j.isMatrix3?(V.__data[0]=j.elements[0],V.__data[1]=j.elements[1],V.__data[2]=j.elements[2],V.__data[3]=0,V.__data[4]=j.elements[3],V.__data[5]=j.elements[4],V.__data[6]=j.elements[5],V.__data[7]=0,V.__data[8]=j.elements[6],V.__data[9]=j.elements[7],V.__data[10]=j.elements[8],V.__data[11]=0):(j.toArray(V.__data,ct),ct+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,C,A,z){const B=L.value,F=C+"_"+A;if(z[F]===void 0)return typeof B=="number"||typeof B=="boolean"?z[F]=B:z[F]=B.clone(),!0;{const q=z[F];if(typeof B=="number"||typeof B=="boolean"){if(q!==B)return z[F]=B,!0}else if(q.equals(B)===!1)return q.copy(B),!0}return!1}function E(L){const C=L.uniforms;let A=0;const z=16;for(let F=0,q=C.length;F<q;F++){const U=Array.isArray(C[F])?C[F]:[C[F]];for(let D=0,V=U.length;D<V;D++){const et=U[D],ot=Array.isArray(et.value)?et.value:[et.value];for(let ct=0,rt=ot.length;ct<rt;ct++){const j=ot[ct],ft=R(j),Z=A%z,xt=Z%ft.boundary,G=Z+xt;A+=xt,G!==0&&z-G<ft.storage&&(A+=z-G),et.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=A,A+=ft.storage}}}const B=A%z;return B>0&&(A+=z-B),L.__size=A,L.__cache={},this}function R(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function M(L){const C=L.target;C.removeEventListener("dispose",M);const A=d.indexOf(C.__bindingPointIndex);d.splice(A,1),o.deleteBuffer(l[C.id]),delete l[C.id],delete f[C.id]}function x(){for(const L in l)o.deleteBuffer(l[L]);d=[],l={},f={}}return{bind:g,update:m,dispose:x}}class l3{constructor(e={}){const{canvas:i=VT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const L=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let z=!1;this._outputColorSpace=xi;let B=0,F=0,q=null,U=-1,D=null;const V=new Je,et=new Je;let ot=null;const ct=new Ye(0);let rt=0,j=i.width,ft=i.height,Z=1,xt=null,G=null;const pt=new Je(0,0,j,ft),Tt=new Je(0,0,j,ft);let ce=!1;const P=new py;let ut=!1,k=!1;const nt=new vn,Et=new lt,Ut=new Je,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Xt(){return q===null?Z:1}let H=s;function De(w,J){return i.getContext(w,J)}try{const w={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${tm}`),i.addEventListener("webglcontextlost",zt,!1),i.addEventListener("webglcontextrestored",Yt,!1),i.addEventListener("webglcontextcreationerror",bt,!1),H===null){const J="webgl2";if(H=De(J,w),H===null)throw De(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ee,$t,Pt,oe,Vt,Ot,se,fe,N,T,$,gt,Mt,mt,Bt,Dt,Wt,te,At,Nt,ne,jt,Ft,pe;function Y(){ee=new _R(H),ee.init(),jt=new t3(H,ee),$t=new fR(H,ee,e,jt),Pt=new JC(H,ee),$t.reversedDepthBuffer&&y&&Pt.buffers.depth.setReversed(!0),oe=new SR(H),Vt=new FC,Ot=new $C(H,ee,Pt,Vt,$t,jt,oe),se=new hR(A),fe=new vR(A),N=new Rb(H),Ft=new cR(H,N),T=new xR(H,N,oe,Ft),$=new ER(H,T,N,oe),At=new MR(H,$t,Ot),Dt=new dR(Vt),gt=new BC(A,se,fe,ee,$t,Ft,Dt),Mt=new s3(A,Vt),mt=new GC,Bt=new YC(ee),te=new lR(A,se,fe,Pt,$,S,g),Wt=new KC(A,$,$t),pe=new o3(H,oe,$t,Pt),Nt=new uR(H,ee,oe),ne=new yR(H,ee,oe),oe.programs=gt.programs,A.capabilities=$t,A.extensions=ee,A.properties=Vt,A.renderLists=mt,A.shadowMap=Wt,A.state=Pt,A.info=oe}Y();const wt=new a3(A,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const w=ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(j,ft,!1))},this.getSize=function(w){return w.set(j,ft)},this.setSize=function(w,J,dt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,ft=J,i.width=Math.floor(w*Z),i.height=Math.floor(J*Z),dt===!0&&(i.style.width=w+"px",i.style.height=J+"px"),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(j*Z,ft*Z).floor()},this.setDrawingBufferSize=function(w,J,dt){j=w,ft=J,Z=dt,i.width=Math.floor(w*dt),i.height=Math.floor(J*dt),this.setViewport(0,0,w,J)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,J,dt,ht){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,J,dt,ht),Pt.viewport(V.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,J,dt,ht){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,J,dt,ht),Pt.scissor(et.copy(Tt).multiplyScalar(Z).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){Pt.setScissorTest(ce=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){G=w},this.getClearColor=function(w){return w.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,dt=!0){let ht=0;if(w){let tt=!1;if(q!==null){const Rt=q.texture.format;tt=Rt===om||Rt===sm||Rt===rm}if(tt){const Rt=q.texture.type,Ht=Rt===Ma||Rt===Kr||Rt===xl||Rt===yl||Rt===nm||Rt===im,kt=te.getClearColor(),Lt=te.getClearAlpha(),Zt=kt.r,le=kt.g,ae=kt.b;Ht?(E[0]=Zt,E[1]=le,E[2]=ae,E[3]=Lt,H.clearBufferuiv(H.COLOR,0,E)):(R[0]=Zt,R[1]=le,R[2]=ae,R[3]=Lt,H.clearBufferiv(H.COLOR,0,R))}else ht|=H.COLOR_BUFFER_BIT}J&&(ht|=H.DEPTH_BUFFER_BIT),dt&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",zt,!1),i.removeEventListener("webglcontextrestored",Yt,!1),i.removeEventListener("webglcontextcreationerror",bt,!1),te.dispose(),mt.dispose(),Bt.dispose(),Vt.dispose(),se.dispose(),fe.dispose(),$.dispose(),Ft.dispose(),pe.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",pn),wt.removeEventListener("sessionend",Dn),Ji.stop()};function zt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const w=oe.autoReset,J=Wt.enabled,dt=Wt.autoUpdate,ht=Wt.needsUpdate,tt=Wt.type;Y(),oe.autoReset=w,Wt.enabled=J,Wt.autoUpdate=dt,Wt.needsUpdate=ht,Wt.type=tt}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){const J=w.target;J.removeEventListener("dispose",yt),Qt(J)}function Qt(w){he(w),Vt.remove(w)}function he(w){const J=Vt.get(w).programs;J!==void 0&&(J.forEach(function(dt){gt.releaseProgram(dt)}),w.isShaderMaterial&&gt.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,dt,ht,tt,Rt){J===null&&(J=Ct);const Ht=tt.isMesh&&tt.matrixWorld.determinant()<0,kt=Nl(w,J,dt,ht,tt);Pt.setMaterial(ht,Ht);let Lt=dt.index,Zt=1;if(ht.wireframe===!0){if(Lt=T.getWireframeAttribute(dt),Lt===void 0)return;Zt=2}const le=dt.drawRange,ae=dt.attributes.position;let Me=le.start*Zt,Be=(le.start+le.count)*Zt;Rt!==null&&(Me=Math.max(Me,Rt.start*Zt),Be=Math.min(Be,(Rt.start+Rt.count)*Zt)),Lt!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Lt.count)):ae!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,ae.count));const $e=Be-Me;if($e<0||$e===1/0)return;Ft.setup(tt,ht,kt,dt,Lt);let ze,Ue=Nt;if(Lt!==null&&(ze=N.get(Lt),Ue=ne,Ue.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*Xt()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(tt.isLine){let re=ht.linewidth;re===void 0&&(re=1),Pt.setLineWidth(re*Xt()),tt.isLineSegments?Ue.setMode(H.LINES):tt.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else tt.isPoints?Ue.setMode(H.POINTS):tt.isSprite&&Ue.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Tl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const re=tt._multiDrawStarts,Pe=tt._multiDrawCounts,ye=tt._multiDrawCount,mn=Lt?N.get(Lt).bytesPerElement:1,Zn=Vt.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<ye;Ne++)Zn.setValue(H,"_gl_DrawID",Ne),Ue.render(re[Ne]/mn,Pe[Ne])}else if(tt.isInstancedMesh)Ue.renderInstances(Me,$e,tt.count);else if(dt.isInstancedBufferGeometry){const re=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Pe=Math.min(dt.instanceCount,re);Ue.renderInstances(Me,$e,Pe)}else Ue.render(Me,$e)};function Xe(w,J,dt){w.transparent===!0&&w.side===Wi&&w.forceSinglePass===!1?(w.side=Wn,w.needsUpdate=!0,li(w,J,dt),w.side=ur,w.needsUpdate=!0,li(w,J,dt),w.side=Wi):li(w,J,dt)}this.compile=function(w,J,dt=null){dt===null&&(dt=w),x=Bt.get(dt),x.init(J),C.push(x),dt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),w!==dt&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ht=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){const kt=Rt[Ht];Xe(kt,dt,tt),ht.add(kt)}else Xe(Rt,dt,tt),ht.add(Rt)}),x=C.pop(),ht},this.compileAsync=function(w,J,dt=null){const ht=this.compile(w,J,dt);return new Promise(tt=>{function Rt(){if(ht.forEach(function(Ht){Vt.get(Ht).currentProgram.isReady()&&ht.delete(Ht)}),ht.size===0){tt(w);return}setTimeout(Rt,10)}ee.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let be=null;function en(w){be&&be(w)}function pn(){Ji.stop()}function Dn(){Ji.start()}const Ji=new _y;Ji.setAnimationLoop(en),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){be=w,wt.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},wt.addEventListener("sessionstart",pn),wt.addEventListener("sessionend",Dn),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(J),J=wt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,J,q),x=Bt.get(w,C.length),x.init(J),C.push(x),nt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P.setFromProjectionMatrix(nt,Zi,J.reversedDepth),k=this.localClippingEnabled,ut=Dt.init(this.clippingPlanes,k),M=mt.get(w,L.length),M.init(),L.push(M),wt.enabled===!0&&wt.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&po(Rt,J,-1/0,A.sortObjects)}po(w,J,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(xt,G),St=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,St&&te.addToRenderList(M,w),this.info.render.frame++,ut===!0&&Dt.beginShadows();const dt=x.state.shadowsArray;Wt.render(dt,w,J),ut===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(x.setupLights(),J.isArrayCamera){const Rt=J.cameras;if(tt.length>0)for(let Ht=0,kt=Rt.length;Ht<kt;Ht++){const Lt=Rt[Ht];dr(ht,tt,w,Lt)}St&&te.render(w);for(let Ht=0,kt=Rt.length;Ht<kt;Ht++){const Lt=Rt[Ht];Ul(M,w,Lt,Lt.viewport)}}else tt.length>0&&dr(ht,tt,w,J),St&&te.render(w),Ul(M,w,J);q!==null&&F===0&&(Ot.updateMultisampleRenderTarget(q),Ot.updateRenderTargetMipmap(q)),w.isScene===!0&&w.onAfterRender(A,w,J),Ft.resetDefaultState(),U=-1,D=null,C.pop(),C.length>0?(x=C[C.length-1],ut===!0&&Dt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function po(w,J,dt,ht){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)dt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||P.intersectsSprite(w)){ht&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);const Ht=$.update(w),kt=w.material;kt.visible&&M.push(w,Ht,kt,dt,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||P.intersectsObject(w))){const Ht=$.update(w),kt=w.material;if(ht&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Ut.copy(Ht.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(kt)){const Lt=Ht.groups;for(let Zt=0,le=Lt.length;Zt<le;Zt++){const ae=Lt[Zt],Me=kt[ae.materialIndex];Me&&Me.visible&&M.push(w,Ht,Me,dt,Ut.z,ae)}}else kt.visible&&M.push(w,Ht,kt,dt,Ut.z,null)}}const Rt=w.children;for(let Ht=0,kt=Rt.length;Ht<kt;Ht++)po(Rt[Ht],J,dt,ht)}function Ul(w,J,dt,ht){const tt=w.opaque,Rt=w.transmissive,Ht=w.transparent;x.setupLightsView(dt),ut===!0&&Dt.setGlobalState(A.clippingPlanes,dt),ht&&Pt.viewport(V.copy(ht)),tt.length>0&&$i(tt,J,dt),Rt.length>0&&$i(Rt,J,dt),Ht.length>0&&$i(Ht,J,dt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function dr(w,J,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ht.id]===void 0&&(x.state.transmissionRenderTarget[ht.id]=new Qr(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Al:Ma,minFilter:Wr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Rt=x.state.transmissionRenderTarget[ht.id],Ht=ht.viewport||V;Rt.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);const kt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(ct),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),St&&te.render(dt);const le=A.toneMapping;A.toneMapping=cr;const ae=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),x.setupLightsView(ht),ut===!0&&Dt.setGlobalState(A.clippingPlanes,ht),$i(w,dt,ht),Ot.updateMultisampleRenderTarget(Rt),Ot.updateRenderTargetMipmap(Rt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,$e=J.length;Be<$e;Be++){const ze=J[Be],Ue=ze.object,re=ze.geometry,Pe=ze.material,ye=ze.group;if(Pe.side===Wi&&Ue.layers.test(ht.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,hr(Ue,dt,ht,re,Pe,ye),Pe.side=mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(Ot.updateMultisampleRenderTarget(Rt),Ot.updateRenderTargetMipmap(Rt))}A.setRenderTarget(kt,Lt,Zt),A.setClearColor(ct,rt),ae!==void 0&&(ht.viewport=ae),A.toneMapping=le}function $i(w,J,dt){const ht=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,Rt=w.length;tt<Rt;tt++){const Ht=w[tt],kt=Ht.object,Lt=Ht.geometry,Zt=Ht.group;let le=Ht.material;le.allowOverride===!0&&ht!==null&&(le=ht),kt.layers.test(dt.layers)&&hr(kt,J,dt,Lt,le,Zt)}}function hr(w,J,dt,ht,tt,Rt){w.onBeforeRender(A,J,dt,ht,tt,Rt),w.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(A,J,dt,ht,w,Rt),tt.transparent===!0&&tt.side===Wi&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,w,Rt),tt.side=ur,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,w,Rt),tt.side=Wi):A.renderBufferDirect(dt,J,ht,tt,w,Rt),w.onAfterRender(A,J,dt,ht,tt,Rt)}function li(w,J,dt){J.isScene!==!0&&(J=Ct);const ht=Vt.get(w),tt=x.state.lights,Rt=x.state.shadowsArray,Ht=tt.state.version,kt=gt.getParameters(w,tt.state,Rt,J,dt),Lt=gt.getProgramCacheKey(kt);let Zt=ht.programs;ht.environment=w.isMeshStandardMaterial?J.environment:null,ht.fog=J.fog,ht.envMap=(w.isMeshStandardMaterial?fe:se).get(w.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",yt),Zt=new Map,ht.programs=Zt);let le=Zt.get(Lt);if(le!==void 0){if(ht.currentProgram===le&&ht.lightsStateVersion===Ht)return Ta(w,kt),le}else kt.uniforms=gt.getUniforms(w),w.onBeforeCompile(kt,A),le=gt.acquireProgram(kt,Lt),Zt.set(Lt,le),ht.uniforms=kt.uniforms;const ae=ht.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ae.clippingPlanes=Dt.uniform),Ta(w,kt),ht.needsLights=Ll(w),ht.lightsStateVersion=Ht,ht.needsLights&&(ae.ambientLightColor.value=tt.state.ambient,ae.lightProbe.value=tt.state.probe,ae.directionalLights.value=tt.state.directional,ae.directionalLightShadows.value=tt.state.directionalShadow,ae.spotLights.value=tt.state.spot,ae.spotLightShadows.value=tt.state.spotShadow,ae.rectAreaLights.value=tt.state.rectArea,ae.ltc_1.value=tt.state.rectAreaLTC1,ae.ltc_2.value=tt.state.rectAreaLTC2,ae.pointLights.value=tt.state.point,ae.pointLightShadows.value=tt.state.pointShadow,ae.hemisphereLights.value=tt.state.hemi,ae.directionalShadowMap.value=tt.state.directionalShadowMap,ae.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ae.spotShadowMap.value=tt.state.spotShadowMap,ae.spotLightMatrix.value=tt.state.spotLightMatrix,ae.spotLightMap.value=tt.state.spotLightMap,ae.pointShadowMap.value=tt.state.pointShadowMap,ae.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=le,ht.uniformsList=null,le}function pr(w){if(w.uniformsList===null){const J=w.currentProgram.getUniforms();w.uniformsList=Ru.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Ta(w,J){const dt=Vt.get(w);dt.outputColorSpace=J.outputColorSpace,dt.batching=J.batching,dt.batchingColor=J.batchingColor,dt.instancing=J.instancing,dt.instancingColor=J.instancingColor,dt.instancingMorph=J.instancingMorph,dt.skinning=J.skinning,dt.morphTargets=J.morphTargets,dt.morphNormals=J.morphNormals,dt.morphColors=J.morphColors,dt.morphTargetsCount=J.morphTargetsCount,dt.numClippingPlanes=J.numClippingPlanes,dt.numIntersection=J.numClipIntersection,dt.vertexAlphas=J.vertexAlphas,dt.vertexTangents=J.vertexTangents,dt.toneMapping=J.toneMapping}function Nl(w,J,dt,ht,tt){J.isScene!==!0&&(J=Ct),Ot.resetTextureUnits();const Rt=J.fog,Ht=ht.isMeshStandardMaterial?J.environment:null,kt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oo,Lt=(ht.isMeshStandardMaterial?fe:se).get(ht.envMap||Ht),Zt=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,le=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ae=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Be=!!dt.morphAttributes.color;let $e=cr;ht.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&($e=A.toneMapping);const ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,re=Vt.get(ht),Pe=x.state.lights;if(ut===!0&&(k===!0||w!==D)){const an=w===D&&ht.id===U;Dt.setState(ht,w,an)}let ye=!1;ht.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Pe.state.version||re.outputColorSpace!==kt||tt.isBatchedMesh&&re.batching===!1||!tt.isBatchedMesh&&re.batching===!0||tt.isBatchedMesh&&re.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&re.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&re.instancing===!1||!tt.isInstancedMesh&&re.instancing===!0||tt.isSkinnedMesh&&re.skinning===!1||!tt.isSkinnedMesh&&re.skinning===!0||tt.isInstancedMesh&&re.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&re.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&re.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&re.instancingMorph===!1&&tt.morphTexture!==null||re.envMap!==Lt||ht.fog===!0&&re.fog!==Rt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Dt.numPlanes||re.numIntersection!==Dt.numIntersection)||re.vertexAlphas!==Zt||re.vertexTangents!==le||re.morphTargets!==ae||re.morphNormals!==Me||re.morphColors!==Be||re.toneMapping!==$e||re.morphTargetsCount!==Ue)&&(ye=!0):(ye=!0,re.__version=ht.version);let mn=re.currentProgram;ye===!0&&(mn=li(ht,J,tt));let Zn=!1,Ne=!1,ba=!1;const Ze=mn.getUniforms(),Pn=re.uniforms;if(Pt.useProgram(mn.program)&&(Zn=!0,Ne=!0,ba=!0),ht.id!==U&&(U=ht.id,Ne=!0),Zn||D!==w){Pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",w.projectionMatrix),Ze.setValue(H,"viewMatrix",w.matrixWorldInverse);const Un=Ze.map.cameraPosition;Un!==void 0&&Un.setValue(H,Et.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),D!==w&&(D=w,Ne=!0,ba=!0)}if(tt.isSkinnedMesh){Ze.setOptional(H,tt,"bindMatrix"),Ze.setOptional(H,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(H,"boneTexture",an.boneTexture,Ot))}tt.isBatchedMesh&&(Ze.setOptional(H,tt,"batchingTexture"),Ze.setValue(H,"batchingTexture",tt._matricesTexture,Ot),Ze.setOptional(H,tt,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",tt._indirectTexture,Ot),Ze.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",tt._colorsTexture,Ot));const ln=dt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&At.update(tt,dt,mn),(Ne||re.receiveShadow!==tt.receiveShadow)&&(re.receiveShadow=tt.receiveShadow,Ze.setValue(H,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&J.environment!==null&&(Pn.envMapIntensity.value=J.environmentIntensity),Ne&&(Ze.setValue(H,"toneMappingExposure",A.toneMappingExposure),re.needsLights&&Vu(Pn,ba),Rt&&ht.fog===!0&&Mt.refreshFogUniforms(Pn,Rt),Mt.refreshMaterialUniforms(Pn,ht,Z,ft,x.state.transmissionRenderTarget[w.id]),Ru.upload(H,pr(re),Pn,Ot)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ru.upload(H,pr(re),Pn,Ot),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ze.setValue(H,"center",tt.center),Ze.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Ze.setValue(H,"normalMatrix",tt.normalMatrix),Ze.setValue(H,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const an=ht.uniformsGroups;for(let Un=0,$r=an.length;Un<$r;Un++){const zi=an[Un];pe.update(zi,mn),pe.bind(zi,mn)}}return mn}function Vu(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Ll(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,J,dt){const ht=Vt.get(w);ht.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Vt.get(w.texture).__webglTexture=J,Vt.get(w.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){const dt=Vt.get(w);dt.__webglFramebuffer=J,dt.__useDefaultFramebuffer=J===void 0};const mo=H.createFramebuffer();this.setRenderTarget=function(w,J=0,dt=0){q=w,B=J,F=dt;let ht=!0,tt=null,Rt=!1,Ht=!1;if(w){const Lt=Vt.get(w);if(Lt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Lt.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(Lt.__hasExternalTextures)Ot.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ae=w.depthTexture;if(Lt.__boundDepthTexture!==ae){if(ae!==null&&Vt.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}const Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);const le=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(le[J])?tt=le[J][dt]:tt=le[J],Rt=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?tt=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(le)?tt=le[dt]:tt=le,V.copy(w.viewport),et.copy(w.scissor),ot=w.scissorTest}else V.copy(pt).multiplyScalar(Z).floor(),et.copy(Tt).multiplyScalar(Z).floor(),ot=ce;if(dt!==0&&(tt=mo),Pt.bindFramebuffer(H.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(w,tt),Pt.viewport(V),Pt.scissor(et),Pt.setScissorTest(ot),Rt){const Lt=Vt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt.__webglTexture,dt)}else if(Ht){const Lt=J;for(let Zt=0;Zt<w.textures.length;Zt++){const le=Vt.get(w.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,le.__webglTexture,dt,Lt)}}else if(w!==null&&dt!==0){const Lt=Vt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Lt.__webglTexture,dt)}U=-1},this.readRenderTargetPixels=function(w,J,dt,ht,tt,Rt,Ht,kt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Lt=Lt[Ht]),Lt){Pt.bindFramebuffer(H.FRAMEBUFFER,Lt);try{const Zt=w.textures[kt],le=Zt.format,ae=Zt.type;if(!$t.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-ht&&dt>=0&&dt<=w.height-tt&&(w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+kt),H.readPixels(J,dt,ht,tt,jt.convert(le),jt.convert(ae),Rt))}finally{const Zt=q!==null?Vt.get(q).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(w,J,dt,ht,tt,Rt,Ht,kt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Lt=Lt[Ht]),Lt)if(J>=0&&J<=w.width-ht&&dt>=0&&dt<=w.height-tt){Pt.bindFramebuffer(H.FRAMEBUFFER,Lt);const Zt=w.textures[kt],le=Zt.format,ae=Zt.type;if(!$t.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+kt),H.readPixels(J,dt,ht,tt,jt.convert(le),jt.convert(ae),0);const Be=q!==null?Vt.get(q).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Be);const $e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await kT(H,$e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer(Me),H.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,dt=0){const ht=Math.pow(2,-dt),tt=Math.floor(w.image.width*ht),Rt=Math.floor(w.image.height*ht),Ht=J!==null?J.x:0,kt=J!==null?J.y:0;Ot.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,dt,0,0,Ht,kt,tt,Rt),Pt.unbindTexture()};const mr=H.createFramebuffer(),ku=H.createFramebuffer();this.copyTextureToTexture=function(w,J,dt=null,ht=null,tt=0,Rt=null){Rt===null&&(tt!==0?(Tl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=tt,tt=0):Rt=0);let Ht,kt,Lt,Zt,le,ae,Me,Be,$e;const ze=w.isCompressedTexture?w.mipmaps[Rt]:w.image;if(dt!==null)Ht=dt.max.x-dt.min.x,kt=dt.max.y-dt.min.y,Lt=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,le=dt.min.y,ae=dt.isBox3?dt.min.z:0;else{const ln=Math.pow(2,-tt);Ht=Math.floor(ze.width*ln),kt=Math.floor(ze.height*ln),w.isDataArrayTexture?Lt=ze.depth:w.isData3DTexture?Lt=Math.floor(ze.depth*ln):Lt=1,Zt=0,le=0,ae=0}ht!==null?(Me=ht.x,Be=ht.y,$e=ht.z):(Me=0,Be=0,$e=0);const Ue=jt.convert(J.format),re=jt.convert(J.type);let Pe;J.isData3DTexture?(Ot.setTexture3D(J,0),Pe=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ot.setTexture2DArray(J,0),Pe=H.TEXTURE_2D_ARRAY):(Ot.setTexture2D(J,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),ba=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,le),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ae);const Ze=w.isDataArrayTexture||w.isData3DTexture,Pn=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){const ln=Vt.get(w),an=Vt.get(J),Un=Vt.get(ln.__renderTarget),$r=Vt.get(an.__renderTarget);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let zi=0;zi<Lt;zi++)Ze&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(w).__webglTexture,tt,ae+zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(J).__webglTexture,Rt,$e+zi)),H.blitFramebuffer(Zt,le,Ht,kt,Me,Be,Ht,kt,H.DEPTH_BUFFER_BIT,H.NEAREST);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||Vt.has(w)){const ln=Vt.get(w),an=Vt.get(J);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,mr),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ku);for(let Un=0;Un<Lt;Un++)Ze?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,tt,ae+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,tt),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Rt,$e+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Rt),tt!==0?H.blitFramebuffer(Zt,le,Ht,kt,Me,Be,Ht,kt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(Pe,Rt,Me,Be,$e+Un,Zt,le,Ht,kt):H.copyTexSubImage2D(Pe,Rt,Me,Be,Zt,le,Ht,kt);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Pe,Rt,Me,Be,$e,Ht,kt,Lt,Ue,re,ze.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,Rt,Me,Be,$e,Ht,kt,Lt,Ue,ze.data):H.texSubImage3D(Pe,Rt,Me,Be,$e,Ht,kt,Lt,Ue,re,ze):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Be,Ht,kt,Ue,re,ze.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,Me,Be,ze.width,ze.height,Ue,ze.data):H.texSubImage2D(H.TEXTURE_2D,Rt,Me,Be,Ht,kt,Ue,re,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ba),Rt===0&&J.generateMipmaps&&H.generateMipmap(Pe),Pt.unbindTexture()},this.initRenderTarget=function(w){Vt.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){B=0,F=0,q=null,Pt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Yp=6371.0088;function co(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function c3(o,e=1){const i=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(i)+(Math.log(s)-Math.log(i))*co((2400-o)/1750))}const wi=120,u3=3.55;function Dx(o,e){const i=Math.ceil(wi*e),s=Array.from({length:2*i+1},(d,h)=>(1-((h-i)/i)**2)**3),l=s.reduce((d,h)=>d+h),f=o.length-1;return o.map((d,h)=>{let g=0;for(let m=0;m<s.length;m++)g+=s[m]*o[Math.max(0,Math.min(f,h+m-i))];return g/l})}const Ey=o=>Math.min(1,o*.22);function f3(o,e,i,s,l){if(!o.length)return()=>e;const f=Math.ceil(l*wi),d=Math.log(e),h=new Float64Array(f+1),g=new Float64Array(f+1).fill(1/0),m=s/o.reduce((x,L)=>x+L.weight,0);let v=0;for(const x of o){const L=v;v+=x.weight*m;const C=Math.log(c3(x.length,i));for(let A=Math.round(L*wi);A<Math.round(v*wi);A++){h[A]=C;const z=(A/wi-L)/(v-L);g[A]=C+.45+1.1*(2*z-1)**2}}h.fill(h[Math.round(s*wi)-1],Math.round(s*wi));const p=Dx(h,.49),y=Ey(s);for(let x=0;x<=f;x++){const L=x/wi,C=co(L/y),A=co((l-L)/(l-s));p[x]=Math.min(p[x],g[x]),p[x]=d+(p[x]-d)*C*A}const S=.34,E=Math.ceil(S*wi);p.fill(d,0,E+1),p.fill(d,f-E);const R=u3/wi;for(let x=E;x<=f-E;x++){const L=R*Math.min(x-E,f-E-x);p[x]=Math.max(p[x],d-L)}for(let x=1;x<=f;x++)p[x]=Math.min(p[x],p[x-1]+R);for(let x=f-1;x>=0;x--)p[x]=Math.min(p[x],p[x+1]+R);const M=Dx(p,S);return x=>{if(x<=0||x>=l)return e;const L=x*wi,C=Math.floor(L);return Math.exp(M[C]+(L-C)*(M[C+1]-M[C]))}}function Ux(o,e){const i=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+i)}const to={left:-123.48,top:39.16,width:2.32,height:2.56},fl={left:-122.5,top:37.84,width:.16,height:.16},dm=[{key:"bay",outer:to,photo:"bay.webp",left:-122.86,top:38.12,width:.84,height:.84},{key:"kii",photo:"kii.jpg",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",photo:"alishan.jpg",left:120.11,top:23.99,width:.94,height:1.35}];function Wp(o,e,i,s=0){return i>=o.left-s&&i<=o.left+o.width+s&&e<=o.top+s&&e>=o.top-o.height-s}function Nx(o,e,i=.6){return dm.find(s=>Wp(s.outer??s,o,e,i))}const tp=180/Math.PI,Ty="./terrain/";async function Zp(o){const e=await new vy().loadAsync(Ty+o);return e.flipY=!1,e.anisotropy=2,e}async function d3(o){const e=dm.find(S=>S.key===o),i=new Image;i.src=Ty+o+".png",await i.decode();const s=i.naturalWidth,l=i.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=l;const d=f.getContext("2d");d.drawImage(i,0,0);const h=d.getImageData(0,0,s,l).data,g=new Uint8Array(s*l);for(let S=0;S<g.length;S++)g[S]=h[4*S];f.width=f.height=1;const m=new mb(g,s,l,am);m.magFilter=m.minFilter=Ni,o==="world"&&(m.wrapS=_l),m.needsUpdate=!0;const v=new Je(-180,90,360,180);!e&&o!=="world"&&v.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;e&&(v.set(e.left,e.top,e.width,e.height),p=await Zp(e.photo).catch(()=>{}));const y=o==="bay"?await Zp("bay-wide.webp").catch(()=>{}):void 0;return{samples:g,width:s,height:l,map:m,bounds:v,photo:p,wide:y}}function ep(o,e,i,s=0){const{width:l,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-i)/d.w,v=d.z===360?1:co(Math.min(g,1-g,m,1-m)*12);if(!v)return s;const p=g*l-.5,y=Math.max(0,Math.min(f-1,m*f-.5)),S=Math.floor(p),E=Math.floor(y),R=(S+l)%l,M=(S+1)%l,x=E*l,L=Math.min(E+1,f-1)*l,C=p-S,A=y-E,z=(h[x+R]*(1-C)+h[x+M]*C)*(1-A)+(h[L+R]*(1-C)+h[L+M]*C)*A;return s+(z*z/7290-s)*v}const by=`
uniform sampler2D worldDEM, tileDEM, regionDEM;
uniform vec4 tileBox,regionBox;
uniform vec3 east,north,front;
uniform vec2 extent;
uniform float tilt,strength,datum,depthScale,perspective;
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
`,h3=by+`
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
  if(ll.x-center>180.) ll.x-=360.;
  if(ll.x-center< -180.) ll.x+=360.;
}`,p3=by+`
uniform sampler2D earth,detail,aerial,wide;
uniform vec4 wideBox;
uniform bool hasWide,hasDetail;
uniform vec4 aerialBox;
uniform float aerialMix;
uniform float blend;
void main(){
  vec2 uv=vec2(ll.x/360.+.5,ll.y/180.+.5);
  vec3 tex=texture2D(earth,uv).rgb;
  float water=smoothstep(.015,.13,tex.b-tex.r);
  vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
  col=mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
  // The oblique portrait view reaches well beyond the central DEM.
  // A lighter outer mosaic covers the far shore without stretching the city.
  if(hasWide){
    vec2 outerUV=coords(ll,wideBox);
    vec3 outerTex=texture2D(wide,clamp(outerUV,0.,1.)).rgb;
    float edge=min(min(outerUV.x,outerUV.y),min(1.-outerUV.x,1.-outerUV.y));
    col=mix(col,pow(outerTex,vec3(.87))*vec3(1.04,1.08,1.12),smoothstep(0.,.026,edge)*blend);
  }
  vec2 r=coords(ll,regionBox);
  float regional=hasDetail?fade(r):0.;
  vec3 closer=texture2D(detail,clamp(r,0.,1.)).rgb;
  vec3 regionalColor=hasWide?pow(closer,vec3(.87))*vec3(1.04,1.08,1.12):pow(closer,vec3(.83))*vec3(1.12,1.14,1.06);
  col=mix(col,regionalColor,regional*blend);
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
}`;function m3(o){const e=new Map,i=new Map,s=new hy,l=new Hu,f=new fo(2,2,320,320),d={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},detail:{value:o},aerial:{value:o},wide:{value:o},hasWide:{value:!1},hasDetail:{value:!1},wideBox:{value:new Je(to.left,to.top,to.width,to.height)},aerialBox:{value:new Je(fl.left,fl.top,fl.width,fl.height)},aerialMix:{value:0},tileBox:{value:new Je},regionBox:{value:new Je},east:{value:new lt},north:{value:new lt},front:{value:new lt},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},h=new Qi({uniforms:d,vertexShader:h3,fragmentShader:p3,side:Wi}),g=new Oi(f,h);g.frustumCulled=!1,s.add(g);let m=!1;function v(E){E.map.dispose(),E.photo?.dispose(),E.aerial?.dispose(),E.wide?.dispose()}function p(E){if(!e.has(E)){if(!i.has(E)){const R=d3(E).then(M=>{if(m){v(M);return}if(e.set(E,M),e.size>9+dm.length){const x=[...e.keys()].find(L=>/^\d+$/.test(L));v(e.get(x)),e.delete(x)}}).catch(()=>{console.warn("Terrain layer unavailable",E)}).finally(()=>i.delete(E));i.set(E,R)}return i.get(E)}}async function y(E,R){const M=new Set,x=new Set;let L=!1;for(let z=0;z<R.length;z++)if(!(R[z]>900))for(const{place:[,,B,F]}of E.slice(z,z+2)){const q=Nx(B,F);q&&(q.key!=="bay"||R[z]<240&&Wp(to,B,F))&&x.add(q.key),R[z]<24&&Wp(fl,B,F,.05)&&(L=!0),M.size<8&&M.add(Ux(B,F))}if(!M.size)return;const C=["world",...x,...M];for(let z=0;z<C.length;z+=2)await Promise.all(C.slice(z,z+2).map(p));const A=e.get("bay");A&&L&&!A.aerial&&(i.has("sf")||i.set("sf",Zp("sf.webp").then(z=>{if(m)return z.dispose();A.aerial=z}).catch(()=>console.warn("Aerial imagery unavailable")).finally(()=>i.delete("sf"))),await i.get("sf"))}function S(E,R,M,x,L,C,A,z){const B=e.get("world"),F=Math.min(L.x,L.y),q=Math.max(L.x,L.y),U=F*2*Yp;if(!B||U>=1650)return null;const D=e.get(Ux(C,A))||B,V=Nx(C,A,Math.max(.6,q*tp*2.7)),et=e.get(V?.key||"")||B,ot=(ut,k)=>{let nt=ep(B,ut,k);return D!==B&&(nt=ep(D,ut,k,nt)),et!==B&&(nt=ep(et,ut,k,nt)),nt},ct=co(Math.log(1650/U)/Math.log(1650/145)),rt=z?ct*.74:0,j=z?ct*Math.min(7,1.26+U*.027)/Yp:0,ft=U/1300,Z=(2*ot(A,C)+ot(A+ft,C)+ot(A-ft,C)+ot(A,C+ft)+ot(A,C-ft))/6,xt=z?ct/(q*5.5):0,G=d;G.east.value.copy(M),G.north.value.copy(x),G.front.value.copy(R),G.extent.value.copy(L),G.worldDEM.value=B.map,G.tileDEM.value=D.map,G.regionDEM.value=et.map,G.tileBox.value.copy(D.bounds),G.regionBox.value.copy(et.bounds),G.detail.value=et.photo||o,G.hasWide.value=!!et.wide,G.hasDetail.value=!!et.photo,G.wide.value=et.wide||o,G.aerial.value=et.aerial||o,G.aerialMix.value=et.aerial?co((32-U)/19):0,G.strength.value=j,G.tilt.value=rt,G.datum.value=Z,G.perspective.value=xt,G.depthScale.value=5*q,G.blend.value=ct,E.render(s,l);const pt=Math.cos(rt),Tt=Math.sin(rt),ce=ut=>ot(Math.atan2(ut.x,ut.z)*tp,Math.asin(Math.max(-1,Math.min(1,ut.y/ut.length())))*tp);return{height:ce,project:(ut,k,nt,Et)=>{const Ut=ut.length(),St=((Et??ce(ut))-Z)*j+Math.max(0,Ut-1)*ct,Xt=1/Math.max(.35,1-(-nt*Tt+St*pt)*xt);return{x:k*Xt,y:(nt*pt+St*Tt)*Xt}}}}return{prepare:y,render:S,dispose(){m=!0,e.forEach(v),e.clear(),f.dispose(),h.dispose()}}}const Ay={ratio:"9:16",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},g3=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,Xr={lon:0,lat:0,zoom:1},sr=Math.PI/180,fr=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function Kp(o){return o=fr(o),o*o*(3-2*o)}function bl(o,e){const i=Math.cos(o*sr);return new lt(i*Math.sin(e*sr),Math.sin(o*sr),i*Math.cos(e*sr))}const v3=o=>bl(o[2],o[3]);function or(o,e,i){const s=new lt().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new lt(1,0,0):new lt(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*fr(i))}function _3(o,e){const i=kx(o,e),s=o.map(m=>v3(m.place));let l=s.reduce((m,v)=>m.add(v),new lt).normalize();l.length()<.5&&(l=s[0]||bl(24,-22)),s.length>1&&l.dot(s[0])<.18&&(l=or(s[0],s[1],.5));const f=Math.max(0,...s.map(m=>l.angleTo(m))),d=s.length>1&&f<.22&&f>0,h=d?Math.min(1450,.51/f):1;if(s.length>1&&!d){const m=or(s[0],s[1],.5),v=or(l,m,.51),p=bl(Math.asin(fr(v.y,-1,1))/sr*.61,Math.atan2(v.x,v.z)/sr);p.dot(s[0])>.2&&p.dot(s[1])>.2&&(l=p)}return{legs:o.slice(1).map((m,v)=>{const p=s[v],y=s[v+1],S=Iu(o[v].place,m.place),E=m.mode==="Flight"?Math.min(.2,S/36e3):0,R=x=>or(p,y,x).multiplyScalar(1+E*Math.sin(Math.PI*x)),M=Array.from({length:97},(x,L)=>R(L/96));return{a:p,b:y,length:S,path:R,samples:M,dest:m,weight:i.frames[v]}}),points:s,center:l,overviewZoom:h,stops:o,total:Vx(o),timing:i}}function Qp(o,e,i){let s=fr(e,0,i)*30+1e-8,l=0;for(;l<o.legs.length-1&&s>=o.legs[l].weight;)s-=o.legs[l++].weight;const f=o.legs[l],d=f?fr(s/f.weight):0;return{index:l,leg:f,t:Kp(d)*.7+d*.3}}function x3(o,e,i,s){const{center:l,legs:f,overviewZoom:d}=o,h=f3(f,d,e,i,s),g=Ey(i);return m=>{if(!f.length||m<=0||m>=s)return{aim:l,zoom:d};const v=h(m),p=new lt;for(let C=-8;C<=8;C++){const A=fr(m+C*.034,0,i),{leg:z,t:B}=Qp(o,A,i),F=(1-(C/9)**2)**3;p.addScaledVector(or(z.a,z.b,B),F)}p.normalize();const{leg:y,t:S}=Qp(o,m,i),E=or(y.a,y.b,S),R=E.angleTo(p)*v/.52,M=or(E,p,R<1e-6?1:Math.tanh(R)/R),L=(1-Kp(m/g)*Kp((s-m)/(s-i)))*Math.min(1,d/v);return{aim:or(M,l,L),zoom:v}}}const y3={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      gl_FragColor=vec4(mix(ground,col,smoothstep(1650.,4100.,span)),1.);
    }`};function S3(o,e,i,s,l){o.save(),o.translate(e,i),o.rotate(s),o.scale(l/60,l/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ar(o,e,i,s,l,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+l+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=l*.36,o.shadowOffsetY=l*.08,o.fillText(e,i,s,f),o.restore()}function M3(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const E3=M3();async function T3(){const o=new l3({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=S=>new vy().loadAsync("./"+S),[i,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);i.wrapS=s.wrapS=_l,i.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const l=m3(i),f={earth:{value:i},cloud:{value:s},east:{value:new lt},north:{value:new lt},front:{value:new lt},extent:{value:new He}},d=new hy,h=new Hu,g=new fo(2,2),m=new Qi({...y3,uniforms:f}),v=new Oi(g,m);v.frustumCulled=!1,d.add(v);let p;function y(S,E,R,M,x=!1,L=Xr){const C=S.getContext("2d",{alpha:!1}),A=S.width,z=S.height,B=A/2,F=z/2,{stops:q,legs:U,points:D}=E,{end:V,duration:et}=E.timing,ot=Qp(E,M,et),{index:ct,leg:rt}=ot,j=x?.46:ot.t;(!p||p.route!==E||p.detail!==R.detail||p.end!==V)&&(p={route:E,detail:R.detail,end:V,sample:x3(E,R.detail,et,V)});const{aim:ft,zoom:Z}=p.sample(x?0:M),xt=Math.atan2(ft.x,ft.z)/sr+L.lon,G=fr(Math.asin(fr(ft.y,-1,1))/sr+L.lat,-89.98,89.98),pt=f.front.value.copy(bl(G,xt)),Tt=f.east.value.copy(bl(0,xt+90)),ce=f.north.value.crossVectors(pt,Tt).normalize(),ut=x&&R.ratio==="16:9"?Math.min(A*.89,z*.835):Math.min(A,z),k=ut/600,nt=ut*(A<z?.434:.459)*Z*L.zoom;if(f.extent.value.set(B/nt,F/nt),(o.domElement.width!==A||o.domElement.height!==z)&&o.setSize(A,z,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");S.dataset.zoom=String(Z);const Et=l.render(o,pt,Tt,ce,f.extent.value,G,xt,R.terrain);Et||o.render(d,h);const Ut=(Ot,se)=>{const fe=Ot.dot(Tt),N=Ot.dot(ce),T=Ot.dot(pt);if(Et&&T>0&&Math.abs(fe)<4*f.extent.value.x&&Math.abs(N)<4*f.extent.value.y){const $=Et.project(Ot,fe,N,se);return{x:B+nt*$.x,y:F-nt*$.y,z:T}}return{x:B+nt*fe,y:F-nt*N,z:T}};if(C.drawImage(o.domElement,0,0,A,z),C.save(),Z<3)for(const[Ot,se,fe,N]of E3){const T=Ot*A,$=se*z;if((T-B)**2+($-F)**2<nt*nt*1.01)continue;C.fillStyle=N>.6?"#d4ecff":"#a0c9ff",C.globalAlpha=.16+N*.62;const gt=k*(.35+fe*1.2);C.fillRect(T,$,gt,gt)}C.restore();const Ct=M>=V&&R.summary&&!x,St=x||M>=et,Xt=R.color,H=Et?D.map(Et.height):[],De=(Ot,se,fe)=>Ut(Ot,Et&&U[se].dest.mode==="Flight"?H[se]*(1-fe)+H[se+1]*fe:void 0),ee=rt?De(rt.path(j),ct,j):null;C.lineJoin="round",C.lineCap="round";for(let Ot=0;Ot<U.length;Ot++){const se=U[Ot];if(!St&&Ot>ct)break;C.save(),C.globalAlpha=St||Ot===ct?1:.74,C.beginPath();let fe=!1;const N=!St&&Ot===ct?Math.floor(j*96):96;if(Z>10&&Math.min(pt.angleTo(se.a),pt.angleTo(se.b))>se.length/Yp+5*Math.max(f.extent.value.x,f.extent.value.y)){C.restore();continue}for(let T=0;T<=N;T++){const $=De(se.samples[T],Ot,T/96);if($.z<0){fe=!1;continue}fe?C.lineTo($.x,$.y):C.moveTo($.x,$.y),fe=!0}N<96&&ee&&fe&&ee.z>0&&C.lineTo(ee.x,ee.y),se.dest.mode==="Hike"&&C.setLineDash([3*k,5*k]),C.strokeStyle="rgba(6,10,25,.6)",C.lineWidth=4.8*k,C.stroke(),C.strokeStyle=Xt,C.shadowColor=Xt,C.shadowBlur=6*k,C.lineWidth=3.1*k,C.stroke(),C.restore()}const $t=D.map(Ot=>Ut(Ot)),Pt=[],oe=new Set,Vt=Array.from(D.keys()).reverse();St||Vt.sort((Ot,se)=>Math.abs(Ot-ct-1)-Math.abs(se-ct-1));for(const Ot of Vt){const{x:se,y:fe,z:N}=$t[Ot];if(N<0||!St&&Ot>ct+1||se<0||fe<0||se>A||fe>z||(C.save(),C.shadowBlur=6*k,C.shadowColor="#04112c",C.beginPath(),C.arc(se,fe,6*k,0,Math.PI*2),C.fillStyle=Xt,C.fill(),C.lineWidth=2.6*k,C.strokeStyle="#fff",C.stroke(),C.restore(),!R.labels||Ct||!St&&Ot<ct||Pt.length>=10))continue;const T=Sh(q[Ot].place),$=q[Ot].place,gt=[T,$[2],$[3]].join("|");if(oe.has(gt))continue;const Mt=(A<z?23:18)*k;C.font="700 "+Mt+"px Inter, sans-serif";const mt=Math.min(C.measureText(T).width/2,A*.18)+9*k,Bt=Mt*.87,Dt=se<B?-1:1,Wt=[[Dt*(mt+7*k),0],[0,-Bt-12*k],[0,Bt+12*k],[-Dt*(mt+7*k),0]];for(const[te,At]of Wt){const Nt=se+te,ne=fe+At;if(!(Nt<mt+k*5||Nt>A-mt-k*5||ne<Bt||ne>z-Bt)&&!Pt.some(jt=>Math.abs(Nt-jt.x)<mt+jt.dx&&Math.abs(ne-jt.y)<Bt+jt.dy)&&!$t.some(jt=>jt.z>=0&&Math.abs(Nt-jt.x)<mt+4*k&&Math.abs(ne-jt.y)<Bt)){oe.add(gt),Pt.push({x:Nt,y:ne,dx:mt,dy:Bt}),C.save(),C.fillStyle="rgba(6,16,35,.84)",C.beginPath(),C.roundRect(Nt-mt,ne-Bt,2*mt,2*Bt,8*k),C.fill(),C.restore(),ar(C,T,Nt,ne,Mt,2*mt-14*k);break}}}if(ee&&rt&&ee.z>0&&(!St||x)){const Ot=De(rt.path(Math.min(1,j+.005)),ct,Math.min(1,j+.005)),se=De(rt.path(Math.max(0,j-.005)),ct,Math.max(0,j-.005)),fe=Math.atan2(Ot.y-se.y,Ot.x-se.x);rt.dest.mode==="Flight"?S3(C,ee.x,ee.y,fe,k*53):ar(C,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[rt.dest.mode],ee.x,ee.y,k*40,k*60)}if(rt&&!x&&R.caption&&!St){const Ot=C.createLinearGradient(0,0,0,z);Ot.addColorStop(0,"#0108197d"),Ot.addColorStop(.19,"#01081900"),Ot.addColorStop(.7,"#01081900"),Ot.addColorStop(1,"#010819a6"),C.fillStyle=Ot,C.fillRect(0,0,A,z);const se=Gx(rt.dest.date,!0);se&&ar(C,se.toUpperCase(),B,z*.072,k*16,A*.8),ar(C,Sh(q[ct].place)+"  →  "+Sh(rt.dest.place),B,z*.86,k*26,A*.9),ar(C,rt.dest.mode+"   ·   "+np(rt.length*j)+" km",B,z*.916,k*17,A*.86)}Ct&&(C.fillStyle="rgba(4,12,29,.50)",C.fillRect(0,0,A,z),ar(C,R.title||"My journey",B,F-45*k,k*47,A*.86),ar(C,np(E.total)+" km",B,F+17*k,k*31,A*.85),ar(C,q.length+" stops    ·    "+U.length+" legs",B,F+62*k,k*20,A*.8))}return{draw:y,prepare(S){return l.prepare(S.stops,S.legs.map(E=>E.length))},dispose(){l.dispose(),g.dispose(),m.dispose(),i.dispose(),s.dispose(),o.dispose()}}}function b3({stops:o,config:e,setConfig:i,onReady:s,blocked:l}){const f=Jt.useRef(null),d=Jt.useRef(null),[h,g]=Jt.useState(),[m,v]=Jt.useState(""),[[p,y],S]=Jt.useState([0,0]),[E,R]=Jt.useState(!1),[M,x]=Jt.useState(!1),[L,C]=Jt.useState(0),[A,z]=Jt.useState(!0),[B,F]=Jt.useState(Xr),[q,U]=Jt.useState(""),[D,V]=Jt.useState(),et=Jt.useRef(null),ot=Jt.useMemo(()=>_3(o,{seconds:e.seconds,summary:e.summary}),[o,e.seconds,e.summary]),ct=g3(e),{seconds:rt}=e,j=!!h&&o.length>=2&&!l&&D===ot;Jt.useEffect(()=>{if(!h)return;let G=!0;return h.prepare(ot).then(()=>{G&&V(ot)}),()=>{G=!1}},[h,ot]),Jt.useEffect(()=>{let G=!0,pt;return T3().then(Tt=>{G?(g(Tt),s(Tt),pt=Tt):Tt.dispose()}).catch(()=>v("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{G=!1,pt?.dispose()}},[]),Jt.useEffect(()=>{const G=d.current,pt=new ResizeObserver(()=>{const{width:Tt,height:ce}=G.getBoundingClientRect(),P=Tt<620?96:126,ut=Math.min(Tt-16,(ce-P)*ct),k=Math.max(80,Math.round(ut));S(A&&ct>1?[Math.round(Tt),Math.round(ce)]:[k,Math.round(k/ct)])});return pt.observe(G),()=>pt.disconnect()},[ct,A]),Jt.useEffect(()=>{x(!1),z(!0),F(Xr),C(0)},[ot,rt]),Jt.useEffect(()=>{l&&(x(!1),U(""))},[l]),Jt.useEffect(()=>{if(!h||!f.current||!p||l)return;const G=f.current,pt=Math.min(2,devicePixelRatio,1920/p,1920/y),Tt=Math.round(p*pt),ce=Math.round(y*pt);(G.width!==Tt||G.height!==ce)&&(G.width=Tt,G.height=ce);try{h.draw(G,ot,e,L,A,B)}catch(P){v(P.message)}},[h,ot,p,y,e,L,A,B,l,D]),Jt.useEffect(()=>{if(!M)return;let G=0;const pt=performance.now()-L*1e3,Tt=ce=>{const P=Math.min(rt,(ce-pt)/1e3);C(P),P>=rt?x(!1):G=requestAnimationFrame(Tt)};return G=requestAnimationFrame(Tt),()=>cancelAnimationFrame(G)},[M,rt]);function ft(){j&&(M||(L>=rt&&C(0),z(!1),F(Xr)),x(!M))}Jt.useEffect(()=>{function G(Tt){Tt.key==="Escape"&&(q?U(""):R(!1)),Tt.code==="Space"&&Tt.target===document.body&&j&&!document.querySelector("dialog[open]")&&(Tt.preventDefault(),ft())}const pt=Tt=>{Tt.target.closest(".tools")||U("")};return document.addEventListener("keydown",G),document.addEventListener("pointerdown",pt),()=>{document.removeEventListener("keydown",G),document.removeEventListener("pointerdown",pt)}});function Z(G){U(q===G?"":G)}function xt(G){i({...e,...G}),U("")}return O.jsxs("section",{ref:d,className:"stage "+(ct<1?"vertical ":"")+(E?"expanded":""),"aria-label":"Video preview",children:[O.jsxs("div",{className:"tools",children:[O.jsxs("div",{className:"pop",children:[O.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":q==="ratio",onClick:()=>Z("ratio"),children:[ct===1?O.jsx(HE,{}):ct>1?O.jsx(AE,{}):O.jsx(CE,{}),e.ratio,O.jsx(Cu,{})]}),q==="ratio"&&O.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((G,pt)=>O.jsxs("button",{onClick:()=>xt({ratio:G}),children:[["Landscape","Portrait","Square"][pt]," ",G," ",e.ratio===G&&O.jsx(pl,{})]},G))})]}),O.jsxs("div",{className:"pop",children:[O.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":q==="duration",onClick:()=>Z("duration"),children:[O.jsx(K1,{}),rt===60?"1 min":rt+"s",O.jsx(Cu,{})]}),q==="duration"&&O.jsx("div",{className:"dropdown durations",children:qE.map(G=>O.jsxs("button",{"aria-label":G+" seconds","aria-pressed":rt===G,onClick:()=>xt({seconds:G}),children:[G===60?"1 min":G+"s"," ",rt===G&&O.jsx(pl,{})]},G))})]}),O.jsxs("div",{className:"pop last",children:[O.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":q==="style",onClick:()=>Z("style"),children:[O.jsx(PE,{}),O.jsx("span",{children:"Customize"})]}),q==="style"&&O.jsxs("div",{className:"dropdown right settings",children:[O.jsx("b",{children:"Route color"}),O.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((G,pt)=>O.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][pt],onClick:()=>i({...e,color:G}),style:{background:G},children:G===e.color&&O.jsx(pl,{})},G))}),O.jsxs("label",{children:["Local zoom",O.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:G=>i({...e,detail:Number(G.target.value)}),children:[O.jsx("option",{value:"0.65",children:"Wide"}),O.jsx("option",{value:"1",children:"Close"}),O.jsx("option",{value:"1.35",children:"Extra close"})]})]}),O.jsxs("label",{children:["3D terrain",O.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>i({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((G,pt)=>O.jsxs("label",{children:[["Place labels","Travel details","End card"][pt],O.jsx("input",{type:"checkbox",checked:e[G],onChange:()=>i({...e,[G]:!e[G]})})]},G)),e.summary&&O.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:G=>i({...e,title:G.target.value})}),O.jsx("button",{className:"done",onClick:()=>U(""),children:"Done"})]})]})]}),O.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:ct<1?"portrait":A&&ct>1?"poster":"",style:{width:p,height:y},onPointerDown:G=>{!j&&o.length>0||(x(!1),et.current=[G.clientX,G.clientY],G.currentTarget.setPointerCapture(G.pointerId))},onLostPointerCapture:()=>et.current=null,onPointerMove:G=>{if(!et.current)return;const[pt,Tt]=et.current;et.current=[G.clientX,G.clientY];const ce=140/Math.min(p,y)/Number(G.currentTarget.dataset.zoom||1);F(P=>({...P,lon:P.lon-(G.clientX-pt)*ce,lat:Math.min(145,Math.max(-145,P.lat+(G.clientY-Tt)*ce))}))}}),h&&D!==ot&&!l&&O.jsxs("div",{className:"terrain-status",children:[O.jsx(D_,{className:"spin"}),"Loading terrain"]}),(!h||m)&&O.jsx("div",{className:"loading",children:m||O.jsxs(O.Fragment,{children:[O.jsx(D_,{className:"spin"}),"Loading globe"]})}),(B!==Xr||!A&&!M)&&O.jsxs("button",{className:"glass reset",onClick:()=>{F(Xr),z(!0),x(!1),C(0)},children:[O.jsx(Fx,{}),"Reset view"]}),O.jsxs("div",{className:"player",children:[O.jsx("button",{className:"play",onClick:ft,"aria-label":M?"Pause":"Play",disabled:!j,children:M?O.jsx(xE,{fill:"currentColor"}):O.jsx(EE,{fill:"currentColor"})}),O.jsxs("div",{className:"timer",children:[N_(L)," ",O.jsx("span",{children:"/"})," ",O.jsx("span",{children:N_(rt)})]}),O.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:rt,step:1/30,value:L,disabled:!j,style:{background:"linear-gradient(90deg,white "+L/rt*100+"%,#ffffff40 0)"},onChange:G=>{x(!1),F(Xr),z(!1),C(+G.target.value)}}),O.jsx("button",{className:"icon","aria-label":E?"Exit full screen":"Full screen",onClick:()=>R(!E),children:E?O.jsx(vE,{}):O.jsx(mE,{})})]})]})}const Lx=[SE,VE,H1,rE,OE,P1,O1],Ry="wayfare.editor.1";function A3(){try{const o=JSON.parse(localStorage.getItem(Ry)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=vl)return o}catch{}return{stops:Pu,config:Ay}}const Ox=A3();function Cy({p:o}){const[e,i]=Jt.useState(!1);return o[1]&&!e?O.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>i(!0)}):O.jsx(wu,{className:"pin"})}function hl({title:o,children:e,close:i}){const s=Jt.useRef(null);return Jt.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),O.jsx("dialog",{ref:s,onCancel:l=>{l.preventDefault(),i()},onClick:l=>{l.target===s.current&&i()},"aria-label":o,children:O.jsxs("div",{className:"modal",children:[O.jsxs("div",{className:"between",children:[O.jsx("h2",{children:o}),O.jsx("button",{className:"icon","aria-label":"Close",onClick:i,children:O.jsx(Hx,{})})]}),e]})})}function R3({stop:o,choose:e,ready:i}){const[s,l]=Jt.useState(""),[f,d]=Jt.useState(o?.date||""),[h,g]=Jt.useState(0),[m,v]=Jt.useState(!!o&&ml(o.place)),[p,y]=Jt.useState(o?Nu(o.place):""),[S,E]=Jt.useState(o?gl(o.place):""),[R,M]=Jt.useState(""),x=Jt.useRef(""),L=s?qx(s):[...o?[o.place]:[],...Pu.map(A=>A.place).filter(A=>A[0]!==o?.place[0])],C=A=>e({place:A,date:f,mode:o?.mode||"Flight",speed:o?.speed??1});return O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"choice picker-choice",children:[O.jsxs("button",{className:m?"":"on","aria-pressed":!m,onClick:()=>v(!1),children:[O.jsx(U_,{}),"Search"]}),O.jsxs("button",{className:m?"on":"","aria-pressed":m,onClick:()=>{if(!m&&s.trim()&&s!==x.current){x.current=s;const A=L[0];if(A&&ml(A))y(Nu(A)),E(gl(A));else{const[z,B]=s.split("@");y(z.trim()),E(B?.trim()||"")}M("")}v(!0)},children:[O.jsx(wu,{}),"GPS coordinates"]})]}),m?O.jsxs("form",{className:"gps",onChange:()=>M(""),onSubmit:A=>{A.preventDefault();try{C(ip(p,S))}catch(z){M(z.message)}},children:[O.jsxs("label",{children:["Place name (optional)",O.jsx("input",{"data-focus":!0,autoFocus:!0,autoComplete:"off",value:p,onChange:A=>y(A.target.value),placeholder:"16th St. Mission, US"})]}),O.jsxs("label",{children:["Latitude, longitude",O.jsx("input",{required:!0,autoComplete:"off",value:S,onChange:A=>E(A.target.value),placeholder:"37.765062, -122.419694","aria-describedby":"gps-help"})]}),O.jsx("small",{id:"gps-help",children:"Paste decimal coordinates from a map. Use a minus sign for south or west."}),R&&O.jsx("p",{className:"error",role:"alert",children:R}),O.jsxs("label",{className:"datefield",children:["Arrival date (optional)",O.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),O.jsxs("button",{className:"primary wide",type:"submit",children:[O.jsx(wu,{}),o?"Save changes":"Add GPS stop"]})]}):O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"search",children:[O.jsx(U_,{}),O.jsx("input",{"data-focus":!0,placeholder:"City, airport code or landmark",autoComplete:"off",value:s,"aria-label":"Search places",onChange:A=>{l(A.target.value),g(0)},onKeyDown:A=>{if(A.key==="Enter"&&L[h]&&C(L[h]),A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();const z=Math.max(0,Math.min(L.length-1,h+(A.key==="ArrowDown"?1:-1)));g(z),document.getElementById("hit"+z)?.scrollIntoView({block:"nearest"})}}})]}),O.jsxs("label",{className:"datefield",children:["Arrival date (optional)",O.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),O.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),O.jsxs("div",{className:"results",children:[L.map((A,z)=>O.jsxs("button",{id:"hit"+z,className:h===z?"picked":"",onClick:()=>C(A),children:[O.jsx(Cy,{p:A},A[1]),O.jsxs("div",{children:[O.jsxs("strong",{children:[A[0]," ",A[5]&&" · "+A[5]]}),O.jsx("span",{children:ml(A)?gl(A):(A[6]?A[6]+", ":A[4]?A[4]+", ":"")+$p(A[1])})]}),O.jsx(Bx,{})]},z+A[0])),!L.length&&O.jsx("p",{children:i==="loading"?"Loading cities…":i==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Choose GPS coordinates above to place this stop."})]}),O.jsxs("p",{className:"hint",children:["You can also paste a name and coordinates here, like ",O.jsx("b",{children:"Mt Fuji @ 35.36, 138.73"}),"."]})]})]})}function C3({renderer:o,stops:e,config:i,close:s}){const[l,f]=Jt.useState(1080),[d,h]=Jt.useState(-1),[g,m]=Jt.useState(""),[v,p]=Jt.useState(),y=Jt.useRef(null),S=Jt.useRef("");Jt.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(S.current)},[]);async function E(){m(""),h(0);const x=new AbortController;y.current=x;try{await document.fonts.ready;const{renderMovie:L}=await d1(async()=>{const{renderMovie:z}=await import("./export-TlAJ45Mc.js");return{renderMovie:z}},[],import.meta.url),{blob:C,type:A}=await L(o,e,i,l,x.signal,h);if(x.signal.aborted)return;S.current=URL.createObjectURL(C),p({url:S.current,type:A,size:C.size})}catch(L){x.signal.aborted||(m(L.message||"Export failed. Try 720p."),h(-1))}}const R=i.ratio==="16:9",M=l===1080?1920:1280;return O.jsxs(hl,{title:v?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[O.jsxs("p",{children:[R?M:l," × ",i.ratio==="9:16"?M:l,"  ·  ",i.seconds," ","seconds  ·  30 fps"]}),v?O.jsxs(O.Fragment,{children:[O.jsx("video",{controls:!0,playsInline:!0,src:v.url}),O.jsxs("a",{className:"primary wide",download:"wayfare-"+l+"p."+v.type,href:v.url,children:[O.jsx(Ix,{})," Download ",v.type.toUpperCase()," · ",(v.size/1e6).toFixed(1)," MB"]})]}):d<0?O.jsxs(O.Fragment,{children:[O.jsx("div",{className:"choice",children:[1080,720].map(x=>O.jsxs("button",{onClick:()=>f(x),className:l===x?"on":"",children:[x,"p ",x===1080?"Full HD":"HD"]},x))}),O.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&O.jsx("p",{className:"error",role:"alert",children:g}),O.jsxs("button",{className:"primary wide",onClick:E,children:["Create video ",O.jsx(Px,{})]})]}):O.jsxs(O.Fragment,{children:[O.jsx("progress",{value:d,max:"1"}),O.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),O.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function w3(){const[o,e]=Jt.useState(Ox.stops),[i,s]=Jt.useState({...Ay,...Ox.config}),l=Jt.useMemo(()=>kx(o,i),[o,i.seconds,i.summary]),[f,d]=Jt.useState(),[h,g]=Jt.useState("loading"),[m,v]=Jt.useState(""),[p,y]=Jt.useState(""),[S,E]=Jt.useState(0),[R,M]=Jt.useState(!1),[x,L]=Jt.useState(""),[C,A]=Jt.useState(""),[z,B]=Jt.useState(""),F=Jt.useRef(-1),q=Jt.useRef(null),[U,D]=Jt.useState(!0);Jt.useEffect(()=>{KE().then(()=>g("ok")).catch(()=>g("failed"))},[]),Jt.useEffect(()=>{try{localStorage.setItem(Ry,JSON.stringify({stops:o,config:i}))}catch{D(!1)}},[o,i]),Jt.useEffect(()=>{function G(Tt){Tt.target.closest("[data-popup]")||y("")}const pt=Tt=>{Tt.key==="Escape"&&y("")};return document.addEventListener("pointerdown",G),document.addEventListener("keydown",pt),()=>{document.removeEventListener("pointerdown",G),document.removeEventListener("keydown",pt)}},[]);function V(G=""){y(""),B(""),v(G)}function et(G){y(p===G?"":G)}function ot(G){e(G),y(""),M(!1),A(""),L(""),V()}function ct(G){E(G),V("search")}function rt(G,pt){const Tt=o.slice();Tt[G]=pt,e(Tt),y("")}function j(G,pt){if(G<0||pt<0||pt>=o.length||G===pt)return;const Tt=[...o];Tt.splice(pt,0,...Tt.splice(G,1)),e(Tt),y("")}async function ft(G){try{await navigator.clipboard.writeText(G),B("Copied"),setTimeout(()=>B(""),2200)}catch{document.querySelector("dialog textarea")?.select(),B("Selected — use Copy")}}const Z=O.jsxs("button",{className:"ai",onClick:()=>V("ai"),children:[O.jsx("span",{className:"magic",children:O.jsx(BE,{})}),O.jsxs("span",{children:[O.jsx("strong",{children:"Get AI prompt"}),O.jsx("small",{children:"Turn travel notes into an itinerary"})]}),O.jsx(X1,{})]}),xt=()=>V();return O.jsxs(O.Fragment,{children:[O.jsxs("header",{children:[O.jsxs("div",{className:"brand",children:[O.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),O.jsxs("div",{className:"actions",children:[O.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>V("help"),children:[O.jsx(q1,{}),O.jsx("span",{children:"How it works"})]}),O.jsxs("button",{className:"primary export",disabled:!f||o.length<2,onClick:()=>V("export"),children:[O.jsx(Ix,{}),"Export video"]})]})]}),O.jsxs("main",{children:[O.jsxs("aside",{children:[O.jsxs("div",{className:"head",children:[O.jsxs("div",{className:"between",children:[O.jsx("h1",{children:"Your itinerary"}),O.jsxs("div",{className:"pop","data-popup":!0,children:[O.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>et("options"),children:O.jsx(eE,{})}),p==="options"&&O.jsxs("div",{className:"dropdown right",children:[O.jsxs("button",{onClick:()=>V("text"),disabled:!o.length,children:[O.jsx(iE,{}),"View as text"]}),O.jsxs("button",{onClick:()=>V("reset"),children:[O.jsx(Fx,{}),"Restore example"]}),O.jsxs("button",{onClick:()=>V("clear"),disabled:!o.length,children:[O.jsx(XE,{}),"Clear itinerary"]})]})]})]}),O.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",O.jsx("i",{}),np(Vx(o))," km"]}),O.jsxs("div",{className:"choice",children:[O.jsxs("button",{className:R?"":"on",onClick:()=>M(!1),children:[O.jsx(fE,{}),"Manual"]}),O.jsxs("button",{className:R?"on":"",onClick:()=>M(!0),children:[O.jsx(W1,{}),"Paste itinerary"]})]})]}),O.jsx("div",{className:"scroll",ref:q,children:R?O.jsxs("div",{className:"paste",children:[O.jsx("h3",{children:"Paste your route"}),O.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",O.jsx("button",{className:"inline",onClick:()=>V("ai"),children:"AI prompt"}),"."]}),O.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+ap,value:x,onChange:G=>{L(G.target.value),A("")}}),O.jsxs("div",{className:"between",children:[O.jsx("button",{className:"link",onClick:()=>{L(ap),A("")},children:"Use example"}),O.jsx("button",{className:"link",onClick:()=>{L(tu(o)),A("")},children:"Use current stops"})]}),C&&O.jsx("p",{className:"error",role:"alert",children:C}),O.jsxs("button",{className:"primary wide",disabled:!x.trim()||h==="loading",onClick:()=>{try{ot(JE(x))}catch(G){A(G.message)}},children:["Replace itinerary ",O.jsx(Px,{})]}),O.jsxs("p",{className:"hint",children:["For a custom stop, use ",O.jsx("b",{children:"Name @ latitude, longitude"}),". For example",O.jsx("br",{}),O.jsx("b",{children:"| 16th St. Mission, US @ 37.765062, -122.419694 | Train"})]})]}):O.jsxs(O.Fragment,{children:[!o.length&&O.jsxs("div",{className:"empty",children:[O.jsx(wu,{}),O.jsx("h3",{children:"Where are you starting?"}),O.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),O.jsx("div",{className:"route",children:o.map((G,pt)=>{const Tt=G.place,ce=Lx[Du.indexOf(G.mode)];return O.jsxs("div",{className:"stop",onDragOver:P=>P.preventDefault(),onDrop:P=>{P.preventDefault(),j(F.current,pt),F.current=-1},children:[pt>0&&O.jsxs("div",{className:"leg",children:[O.jsxs("div",{className:"pop","data-popup":!0,children:[O.jsxs("button",{className:"travel","aria-label":"Travel to "+Tt[0],onClick:()=>et("leg"+pt),children:[O.jsx(ce,{}),G.mode,O.jsx(Cu,{})]}),p==="leg"+pt&&O.jsx("div",{className:"dropdown methods "+(pt>=3?"up":""),children:Du.map((P,ut)=>{const k=Lx[ut];return O.jsxs("button",{onClick:()=>rt(pt,{...G,mode:P}),children:[O.jsx(k,{}),P,P===G.mode&&O.jsx(pl,{})]},P)})})]}),O.jsx("span",{className:"leg-divider"}),O.jsxs("label",{className:"speed "+((G.speed??1)!==1?"adjusted":""),title:"Speed relative to other legs. The total video length stays fixed.",children:[O.jsx(oE,{}),G.speed??1,"×",O.jsx(Cu,{}),O.jsx("select",{"aria-label":"Speed to "+Tt[0]+" (leg "+pt+")",value:G.speed??1,onChange:P=>rt(pt,{...G,speed:Number(P.target.value)}),children:zu.map(P=>O.jsxs("option",{value:P,children:[P,"×"]},P))})]}),O.jsx("span",{className:"leg-time",title:l.frames[pt-1]+" frames at 30 fps",children:l.frames[pt-1]<3?l.frames[pt-1]+"f":(l.frames[pt-1]/30).toFixed(1)+"s"})]}),O.jsxs("div",{className:"entry",children:[O.jsxs("div",{className:"pop handle","data-popup":!0,children:[O.jsx("button",{draggable:!0,"aria-label":"Move "+Tt[0],title:"Drag or move stop",onClick:()=>et("move"+pt),onDragStart:P=>{F.current=pt,P.dataTransfer.setData("text/plain",String(pt))},onDragEnd:()=>F.current=-1,children:O.jsx(cE,{})}),p==="move"+pt&&O.jsxs("div",{className:"dropdown "+(pt>=3?"up":""),children:[O.jsxs("button",{disabled:!pt,onClick:()=>j(pt,pt-1),children:[O.jsx(N1,{}),"Move up"]}),O.jsxs("button",{disabled:pt===o.length-1,onClick:()=>j(pt,pt+1),children:[O.jsx(w1,{}),"Move down"]})]})]}),O.jsxs("button",{className:"place",onClick:()=>ct(pt),children:[O.jsx(Cy,{p:Tt},Tt[1]),O.jsxs("div",{children:[O.jsxs("strong",{children:[Tt[0],Tt[5]?" · "+Tt[5]:""]}),O.jsx("span",{children:ml(Tt)?gl(Tt):$p(Tt[1])})]})]}),O.jsxs("label",{className:"date",title:"Edit arrival date",children:[O.jsx(B1,{}),Gx(G.date)||"Date",O.jsx("input",{type:"date",value:G.date,"aria-label":Tt[0]+" date",onClick:P=>{try{P.currentTarget.showPicker()}catch{}},onChange:P=>rt(pt,{...G,date:P.target.value})})]}),O.jsx("button",{className:"icon remove","aria-label":"Remove "+Tt[0],onClick:()=>e(o.filter((P,ut)=>pt!==ut)),children:O.jsx(Hx,{})})]})]},pt)})}),O.jsxs("button",{className:"add",disabled:o.length>=vl,onClick:()=>ct(o.length),children:[O.jsx(Bx,{}),o.length>=vl?"120 stop limit":"Add stop"]})]})}),O.jsxs("div",{className:"foot",children:[Z,!U&&O.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),O.jsx(b3,{stops:o,config:i,setConfig:s,onReady:d,blocked:m==="export"})]}),m==="search"&&O.jsx(hl,{title:S===o.length?"Add stop":"Edit stop",close:xt,children:O.jsx(R3,{ready:h,stop:o[S],choose:G=>{const pt=S===o.length;rt(S,G),xt(),pt&&requestAnimationFrame(()=>q.current?.scrollTo({top:q.current.scrollHeight,behavior:"smooth"}))}})}),(m==="ai"||m==="text")&&O.jsxs(hl,{title:m==="ai"?"Get AI prompt":"Your itinerary as text",close:xt,children:[O.jsx("p",{children:m==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),O.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:G=>G.currentTarget.select(),value:m==="ai"?O_:tu(o)}),O.jsxs("div",{className:"buttons",children:[O.jsx("button",{className:"secondary",onClick:()=>{m==="text"&&L(tu(o)),M(!0),xt(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),O.jsxs("button",{className:"primary",onClick:()=>ft(m==="ai"?O_:tu(o)),children:[z?O.jsx(pl,{}):O.jsx(J1,{}),z||(m==="ai"?"Copy prompt":"Copy text")]})]})]}),m==="help"&&O.jsxs(hl,{title:"How it works",close:xt,children:[O.jsx("h3",{children:"1. Build your route"}),O.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them. A slower speed gives that leg more time within the selected duration. Changing every speed by the same factor leaves the timing unchanged."}),O.jsxs("p",{children:["For a station, trailhead or other precise stop, choose ",O.jsx("b",{children:"GPS coordinates"})," when adding or editing a stop. You can also paste ",O.jsx("b",{children:"Name, US @ latitude, longitude"}),". The country code is optional. The coordinates stay in your browser and are included when you copy the itinerary."]}),O.jsx("h3",{children:"2. Preview your journey"}),O.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),O.jsx("h3",{children:"3. Download your video"}),O.jsx("p",{children:"New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),O.jsxs("p",{className:"privacy",children:[O.jsx(NE,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),O.jsxs("small",{children:["Imagery by NASA Earth Observatory, USDA and USGS The National Map, with modified Copernicus Sentinel data (2026). Terrain from NOAA ETOPO and Mapzen."," ",O.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",O.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",O.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),O.jsx("button",{className:"primary wide",onClick:xt,children:"Got it"})]}),(m==="clear"||m==="reset")&&O.jsxs(hl,{title:m==="clear"?"Clear itinerary?":"Restore example?",close:xt,children:[O.jsx("p",{children:"This will replace all stops and any text you have pasted."}),O.jsxs("div",{className:"buttons",children:[O.jsx("button",{className:"secondary",onClick:xt,children:"Cancel"}),O.jsx("button",{className:"primary",onClick:()=>ot(m==="clear"?[]:Pu),children:m==="clear"?"Clear itinerary":"Restore example"})]})]}),m==="export"&&f&&O.jsx(C3,{renderer:f,config:i,stops:o,close:xt})]})}M1.createRoot(document.getElementById("root")).render(O.jsx(w3,{}));export{g3 as a,_3 as i};
