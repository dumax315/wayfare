(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();const $M="modulepreload",t1=function(o,e){return new URL(o,e).href},lv={},e1=function(e,i,s){let c=Promise.resolve();if(i&&i.length>0){let m=function(_){return Promise.all(_.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");c=m(i.map(_=>{if(_=t1(_,s),_ in lv)return;lv[_]=!0;const p=_.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let E=d.length-1;E>=0;E--){const A=d[E];if(A.href===_&&(!p||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${y}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":$M,p||(S.as="script"),S.crossOrigin="",S.href=_,g&&S.setAttribute("nonce",g),document.head.appendChild(S),p)return new Promise((E,A)=>{S.addEventListener("load",E),S.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${_}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return c.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var ch={exports:{}},nl={};var cv;function n1(){if(cv)return nl;cv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:d,ref:c!==void 0?c:null,props:f}}return nl.Fragment=e,nl.jsx=i,nl.jsxs=i,nl}var uv;function i1(){return uv||(uv=1,ch.exports=n1()),ch.exports}var B=i1(),uh={exports:{}},fe={};var fv;function a1(){if(fv)return fe;fv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=S&&O[S]||O["@@iterator"],typeof O=="function"?O:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function L(O,ft,V){this.props=O,this.context=ft,this.refs=x,this.updater=V||A}L.prototype.isReactComponent={},L.prototype.setState=function(O,ft){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ft,"setState")},L.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function R(){}R.prototype=L.prototype;function w(O,ft,V){this.props=O,this.context=ft,this.refs=x,this.updater=V||A}var F=w.prototype=new R;F.constructor=w,M(F,L.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function I(){}var Y={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function D(O,ft,V){var it=V.ref;return{$$typeof:o,type:O,key:ft,ref:it!==void 0?it:null,props:V}}function G(O,ft){return D(O.type,ft,O.props)}function nt(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function lt(O){var ft={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(V){return ft[V]})}var ct=/\/+/g;function rt(O,ft){return typeof O=="object"&&O!==null&&O.key!=null?lt(""+O.key):ft.toString(36)}function k(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(I,I):(O.status="pending",O.then(function(ft){O.status==="pending"&&(O.status="fulfilled",O.value=ft)},function(ft){O.status==="pending"&&(O.status="rejected",O.reason=ft)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function ut(O,ft,V,it,Tt){var Lt=typeof O;(Lt==="undefined"||Lt==="boolean")&&(O=null);var Ct=!1;if(O===null)Ct=!0;else switch(Lt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(O.$$typeof){case o:case e:Ct=!0;break;case _:return Ct=O._init,ut(Ct(O._payload),ft,V,it,Tt)}}if(Ct)return Tt=Tt(O),Ct=it===""?"."+rt(O,0):it,P(Tt)?(V="",Ct!=null&&(V=Ct.replace(ct,"$&/")+"/"),ut(Tt,ft,V,"",function(H){return H})):Tt!=null&&(nt(Tt)&&(Tt=G(Tt,V+(Tt.key==null||O&&O.key===Tt.key?"":(""+Tt.key).replace(ct,"$&/")+"/")+Ct)),ft.push(Tt)),1;Ct=0;var St=it===""?".":it+":";if(P(O))for(var qt=0;qt<O.length;qt++)it=O[qt],Lt=St+rt(it,qt),Ct+=ut(it,ft,V,Lt,Tt);else if(qt=E(O),typeof qt=="function")for(O=qt.call(O),qt=0;!(it=O.next()).done;)it=it.value,Lt=St+rt(it,qt++),Ct+=ut(it,ft,V,Lt,Tt);else if(Lt==="object"){if(typeof O.then=="function")return ut(k(O),ft,V,it,Tt);throw ft=String(O),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(O,ft,V){if(O==null)return O;var it=[],Tt=0;return ut(O,it,"","",function(Lt){return ft.call(V,Lt,Tt++)}),it}function mt(O){if(O._status===-1){var ft=O._result,V=ft();V.then(function(it){(O._status===0||O._status===-1)&&(O._status=1,O._result=it,V.status===void 0&&(V.status="fulfilled",V.value=it))},function(it){(O._status===0||O._status===-1)&&(O._status=2,O._result=it,V.status===void 0&&(V.status="rejected",V.reason=it))}),O._status===-1&&(O._status=0,O._result=V)}if(O._status===1)return O._result.default;throw O._result}var X=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function pt(O){var ft=Y.T,V={};V.types=ft!==null?ft.types:null,Y.T=V;try{var it=O(),Tt=Y.S;Tt!==null&&Tt(V,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(I,X)}catch(Lt){X(Lt)}finally{ft!==null&&V.types!==null&&(ft.types=V.types),Y.T=ft}}function bt(O){var ft=Y.T;if(ft!==null){var V=ft.types;V===null?ft.types=[O]:V.indexOf(O)===-1&&V.push(O)}else pt(bt.bind(null,O))}var le={map:Z,forEach:function(O,ft,V){Z(O,function(){ft.apply(this,arguments)},V)},count:function(O){var ft=0;return Z(O,function(){ft++}),ft},toArray:function(O){return Z(O,function(ft){return ft})||[]},only:function(O){if(!nt(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return fe.Activity=p,fe.Children=le,fe.Component=L,fe.Fragment=i,fe.Profiler=c,fe.PureComponent=w,fe.StrictMode=s,fe.Suspense=g,fe.ViewTransition=y,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,fe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return Y.H.useMemoCache(O)}},fe.addTransitionType=bt,fe.cache=function(O){return function(){return O.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(O,ft,V){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var it=M({},O.props),Tt=O.key;if(ft!=null)for(Lt in ft.key!==void 0&&(Tt=""+ft.key),ft)!U.call(ft,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&ft.ref===void 0||(it[Lt]=ft[Lt]);var Lt=arguments.length-2;if(Lt===1)it.children=V;else if(1<Lt){for(var Ct=Array(Lt),St=0;St<Lt;St++)Ct[St]=arguments[St+2];it.children=Ct}return D(O.type,Tt,it)},fe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:f,_context:O},O},fe.createElement=function(O,ft,V){var it,Tt={},Lt=null;if(ft!=null)for(it in ft.key!==void 0&&(Lt=""+ft.key),ft)U.call(ft,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(Tt[it]=ft[it]);var Ct=arguments.length-2;if(Ct===1)Tt.children=V;else if(1<Ct){for(var St=Array(Ct),qt=0;qt<Ct;qt++)St[qt]=arguments[qt+2];Tt.children=St}if(O&&O.defaultProps)for(it in Ct=O.defaultProps,Ct)Tt[it]===void 0&&(Tt[it]=Ct[it]);return D(O,Lt,Tt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(O){return{$$typeof:h,render:O}},fe.isValidElement=nt,fe.lazy=function(O){return{$$typeof:_,_payload:{_status:-1,_result:O},_init:mt}},fe.memo=function(O,ft){return{$$typeof:m,type:O,compare:ft===void 0?null:ft}},fe.startTransition=pt,fe.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},fe.use=function(O){return Y.H.use(O)},fe.useActionState=function(O,ft,V){return Y.H.useActionState(O,ft,V)},fe.useCallback=function(O,ft){return Y.H.useCallback(O,ft)},fe.useContext=function(O){return Y.H.useContext(O)},fe.useDebugValue=function(){},fe.useDeferredValue=function(O,ft){return Y.H.useDeferredValue(O,ft)},fe.useEffect=function(O,ft){return Y.H.useEffect(O,ft)},fe.useEffectEvent=function(O){return Y.H.useEffectEvent(O)},fe.useId=function(){return Y.H.useId()},fe.useImperativeHandle=function(O,ft,V){return Y.H.useImperativeHandle(O,ft,V)},fe.useInsertionEffect=function(O,ft){return Y.H.useInsertionEffect(O,ft)},fe.useLayoutEffect=function(O,ft){return Y.H.useLayoutEffect(O,ft)},fe.useMemo=function(O,ft){return Y.H.useMemo(O,ft)},fe.useOptimistic=function(O,ft){return Y.H.useOptimistic(O,ft)},fe.useReducer=function(O,ft,V){return Y.H.useReducer(O,ft,V)},fe.useRef=function(O){return Y.H.useRef(O)},fe.useState=function(O){return Y.H.useState(O)},fe.useSyncExternalStore=function(O,ft,V){return Y.H.useSyncExternalStore(O,ft,V)},fe.useTransition=function(){return Y.H.useTransition()},fe.version="19.3.1",fe}var dv;function kp(){return dv||(dv=1,uh.exports=a1()),uh.exports}var ee=kp(),fh={exports:{}},il={},dh={exports:{}},hh={};var hv;function r1(){return hv||(hv=1,(function(o){function e(k,ut){var Z=k.length;k.push(ut);t:for(;0<Z;){var mt=Z-1>>>1,X=k[mt];if(0<c(X,ut))k[mt]=ut,k[Z]=X,Z=mt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ut=k[0],Z=k.pop();if(Z!==ut){k[0]=Z;t:for(var mt=0,X=k.length,pt=X>>>1;mt<pt;){var bt=2*(mt+1)-1,le=k[bt],O=bt+1,ft=k[O];if(0>c(le,Z))O<X&&0>c(ft,le)?(k[mt]=ft,k[O]=Z,mt=O):(k[mt]=le,k[bt]=Z,mt=bt);else if(O<X&&0>c(ft,Z))k[mt]=ft,k[O]=Z,mt=O;else break t}}return ut}function c(k,ut){var Z=k.sortIndex-ut.sortIndex;return Z!==0?Z:k.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],_=1,p=null,y=3,S=!1,E=!1,A=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function w(k){for(var ut=i(m);ut!==null;){if(ut.callback===null)s(m);else if(ut.startTime<=k)s(m),ut.sortIndex=ut.expirationTime,e(g,ut);else break;ut=i(m)}}function F(k){if(A=!1,w(k),!E)if(i(g)!==null)E=!0,P||(P=!0,nt());else{var ut=i(m);ut!==null&&rt(F,ut.startTime-k)}}var P=!1,I=-1,Y=5,U=-1;function D(){return M?!0:!(o.unstable_now()-U<Y)}function G(){if(M=!1,P){var k=o.unstable_now();U=k;var ut=!0;try{t:{E=!1,A&&(A=!1,L(I),I=-1),S=!0;var Z=y;try{e:{for(w(k),p=i(g);p!==null&&!(p.expirationTime>k&&D());){var mt=p.callback;if(typeof mt=="function"){p.callback=null,y=p.priorityLevel;var X=mt(p.expirationTime<=k);if(k=o.unstable_now(),typeof X=="function"){p.callback=X,w(k),ut=!0;break e}p===i(g)&&s(g),w(k)}else s(g);p=i(g)}if(p!==null)ut=!0;else{var pt=i(m);pt!==null&&rt(F,pt.startTime-k),ut=!1}}break t}finally{p=null,y=Z,S=!1}ut=void 0}}finally{ut?nt():P=!1}}}var nt;if(typeof R=="function")nt=function(){R(G)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ct=lt.port2;lt.port1.onmessage=G,nt=function(){ct.postMessage(null)}}else nt=function(){x(G,0)};function rt(k,ut){I=x(function(){k(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var ut=3;break;default:ut=y}var Z=y;y=ut;try{return k()}finally{y=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,ut){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Z=y;y=k;try{return ut()}finally{y=Z}},o.unstable_scheduleCallback=function(k,ut,Z){var mt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?mt+Z:mt):Z=mt,k){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=Z+X,k={id:_++,callback:ut,priorityLevel:k,startTime:Z,expirationTime:X,sortIndex:-1},Z>mt?(k.sortIndex=Z,e(m,k),i(g)===null&&k===i(m)&&(A?(L(I),I=-1):A=!0,rt(F,Z-mt))):(k.sortIndex=X,e(g,k),E||S||(E=!0,P||(P=!0,nt()))),k},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(k){var ut=y;return function(){var Z=y;y=ut;try{return k.apply(this,arguments)}finally{y=Z}}}})(hh)),hh}var pv;function s1(){return pv||(pv=1,dh.exports=r1()),dh.exports}var ph={exports:{}},wn={};var mv;function o1(){if(mv)return wn;mv=1;var o=kp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:S==null?null:S===d?d:""+S,children:_,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(_){return{$$typeof:f,_reason:_}},wn.createPortal=function(_,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(_,p,null,y)},wn.flushSync=function(_){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},wn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},wn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):y==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},wn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(_,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(_,p){if(typeof _=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},wn.requestFormReset=function(_){s.d.r(_)},wn.unstable_batchedUpdates=function(_,p){return _(p)},wn.useFormState=function(_,p,y){return g.H.useFormState(_,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var gv;function l1(){if(gv)return ph.exports;gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ph.exports=o1(),ph.exports}var _v;function c1(){if(_v)return il;_v=1;var o=s1(),e=kp(),i=l1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return g(l),t;if(u===r)return g(l),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=u;else{for(var v=!1,b=l.child;b;){if(b===a){v=!0,a=l,r=u;break}if(b===r){v=!0,r=l,a=u;break}b=b.sibling}if(!v){for(b=u.child;b;){if(b===a){v=!0,a=u,r=l;break}if(b===r){v=!0,r=u,a=l;break}b=b.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,l,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,L=null;function R(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function w(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var u=n;u;u=a(u))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,Y=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),bt=Symbol.for("react.legacy_hidden"),le=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),V=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case lt:return"Profiler";case nt:return"StrictMode";case ut:return"Suspense";case Z:return"SuspenseList";case pt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case rt:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case mt:return n=t.displayName||null,n!==null?n:Lt(t.type)||"Memo";case X:n=t._payload,t=t._init;try{return Lt(t(n))}catch{}}return null}var Ct=Array.isArray,St=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},De=[],te=-1;function Jt(t){return{current:t}}function zt(t){0>te||(t.current=De[te],De[te]=null,te--)}function re(t,n){te++,De[te]=t.current,t.current=n}var Mt=Jt(null),Gt=Jt(null),ue=Jt(null),Se=Jt(null);function N(t,n){switch(re(ue,n),re(Gt,t),re(Mt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?__(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=__(n),t=v_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}zt(Mt),re(Mt,t)}function T(){zt(Mt),zt(Gt),zt(ue)}function $(t){var n=t.memoizedState;n!==null&&(Ps._currentValue=n.memoizedState,re(Se,t)),n=Mt.current;var a=v_(n,t.type);n!==a&&(re(Gt,t),re(Mt,a))}function gt(t){Gt.current===t&&(zt(Mt),zt(Gt)),Se.current===t&&(zt(Se),Ps._currentValue=H)}var Et,_t;function jt(t){if(Et===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Et=n&&n[1]||"",_t=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+t+_t}var Ut=!1;function kt(t,n){if(!t||Ut)return"";Ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Pt){var W=Pt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Pt){W=Pt}xt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){W=Pt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Pt){if(Pt&&W&&typeof Pt.stack=="string")return[Pt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),v=u[0],b=u[1];if(v&&b){var z=v.split(`
`),Q=b.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===Q.length)for(r=z.length-1,l=Q.length-1;1<=r&&0<=l&&z[r]!==Q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==Q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==Q[l]){var st=`
`+z[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{Ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?jt(a):""}function Yt(t,n){switch(t.tag){case 26:case 27:case 5:return jt(t.type);case 16:return jt("Lazy");case 13:return t.child!==n&&n!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return kt(t.type,!1);case 11:return kt(t.type.render,!1);case 1:return kt(t.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Yt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,oe=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,he=o.unstable_requestPaint,j=o.unstable_now,Dt=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,Wt=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,de=o.log,Xe=o.unstable_setDisableYieldValue,be=null,en=null;function pn(t){if(typeof de=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(be,t)}catch{}}var Dn=Math.clz32?Math.clz32:Rl,Ji=Math.log,fo=Math.LN2;function Rl(t){return t>>>=0,t===0?32:31-(Ji(t)/fo|0)|0}var dr=256,$i=262144,hr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?l=li(r):(v&=b,v!==0?l=li(v):a||(a=b&~t,a!==0&&(l=li(a))))):(b=r&~u,b!==0?l=li(b):v!==0?l=li(v):a||(a=r&~t,a!==0&&(l=li(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Cl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),l=1<<r;n|=t[r],a&=~l}return n}function Pu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wl(){var t=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),t}function ho(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function mr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Iu(t,n,a,r,l,u){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,Q=t.hiddenUpdates;for(a=v&~a;0<a;){var st=31-Dn(a),xt=1<<st;b[st]=0,z[st]=-1;var W=Q[st];if(W!==null)for(Q[st]=null,st=0;st<W.length;st++){var at=W[st];at!==null&&(at.lane&=-536870913)}a&=~xt}r!==0&&C(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(v&~n))}function C(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function dt(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function wt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:ev(t.type))}function Ft(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Vt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Vt,Zt="__reactProps$"+Vt,se="__reactContainer$"+Vt,ie="__reactEvents$"+Vt,Me="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,Je="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ue="__reactLoad$"+Vt;function ae(t){delete t[Nt],delete t[Zt],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[se]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=z_(t);t!==null;){if(a=t[Nt])return a;t=z_(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[Nt]||t[se]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function ba(t){t[Ue]=void 0}var Ze=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$r={},zi={};function vy(t){return It.call(zi,t)?!0:It.call($r,t)?!1:Un.test(t)?zi[t]=!0:($r[t]=!0,!1)}var Le=!1;function im(){var t=Le;return Le=!1,t}function Dl(t,n,a){if(vy(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ul(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function am(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function xy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(v){a=""+v,u.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Bu(t){if(!t._valueTracker){var n=am(t)?"checked":"value";t._valueTracker=xy(t,n,""+t[n])}}function rm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=am(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var yy=/[\n"\\]/g;function ci(t){return t.replace(yy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Fu(t,n,a,r,l,u,v,b){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Hu(t,Kn(t.value)):Hu(t,Kn(n)):a!=null?Hu(t,Kn(a)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Kn(b):t.removeAttribute("name")}function sm(t,n,a,r,l,u,v,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Bu(t);return}a=a!=null?""+Kn(a):"",n=n!=null?""+Kn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Bu(t)}function Hu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ts(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kn(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function om(t,n,a){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kn(a):""}function lm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Bu(t)}function es(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Sy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Sy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function um(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(cm(t,l,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&cm(t,u,n[u])}function Gu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var My=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ey=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(t){return Ey.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var Vu=null;function ku(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ns=null,is=null;function fm(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[Zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Fu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Zt]||null;if(!l)throw Error(s(90));Fu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&rm(r)}break t;case"textarea":om(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ts(t,!!a.multiple,n,!1)}}}var Xu=!1;function dm(t,n,a){if(Xu)return t(n,a);Xu=!0;try{var r=t(n);return r}finally{if(Xu=!1,(ns!==null||is!==null)&&(Nc(),ns&&(n=ns,t=is,is=ns=null,fm(n),t)))for(n=0;n<t.length;n++)fm(t[n])}}function po(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Zt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=!1;if(ea)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){qu=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{qu=!1}var Aa=null,ju=null,Ll=null;function hm(){if(Ll)return Ll;var t,n=ju,a=n.length,r,l="value"in Aa?Aa.value:Aa.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===l[u-r];r++);return Ll=l.slice(t,1<r?1-r:void 0)}function Ol(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function pm(){return!1}function In(t){function n(a,r,l,u,v){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=v,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:pm,this.isPropagationStopped=pm,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=In(Ra),go=I({},Ra,{view:0,detail:0}),Ty=In(go),Yu,Wu,_o,Il=I({},go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ku,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_o&&(_o&&t.type==="mousemove"?(Yu=t.screenX-_o.screenX,Wu=t.screenY-_o.screenY):Wu=Yu=0,_o=t),Yu)},movementY:function(t){return"movementY"in t?t.movementY:Wu}}),mm=In(Il),by=I({},Il,{dataTransfer:0}),Ay=In(by),Ry=I({},go,{relatedTarget:0}),Zu=In(Ry),Cy=I({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),wy=In(Cy),Dy=I({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Uy=In(Dy),Ny=I({},Ra,{data:0}),gm=In(Ny),Ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Oy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Py(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=zy[t])?!!n[t]:!1}function Ku(){return Py}var Iy=I({},go,{key:function(t){if(t.key){var n=Ly[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Oy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ku,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),By=In(Iy),Fy=I({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_m=In(Fy),Hy=I({},Ra,{submitter:0}),Gy=In(Hy),Vy=I({},go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ku}),ky=In(Vy),Xy=I({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),qy=In(Xy),jy=I({},Il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Yy=In(jy),Wy=I({},Ra,{newState:0,oldState:0,source:0}),Zy=In(Wy),Ky=[9,13,27,32],Qu=ea&&"CompositionEvent"in window,vo=null;ea&&"documentMode"in document&&(vo=document.documentMode);var Qy=ea&&"TextEvent"in window&&!vo,vm=ea&&(!Qu||vo&&8<vo&&11>=vo),xm=" ",ym=!1;function Sm(t,n){switch(t){case"keyup":return Ky.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function Jy(t,n){switch(t){case"compositionend":return Mm(n);case"keypress":return n.which!==32?null:(ym=!0,xm);case"textInput":return t=n.data,t===xm&&ym?null:t;default:return null}}function $y(t,n){if(as)return t==="compositionend"||!Qu&&Sm(t,n)?(t=hm(),Ll=ju=Aa=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return vm&&n.locale!=="ko"?null:n.data;default:return null}}var tS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Em(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!tS[t.type]:n==="textarea"}function Tm(t,n,a,r){ns?is?is.push(r):is=[r]:ns=r,n=Bc(n,"onChange"),0<n.length&&(a=new Pl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var xo=null,yo=null;function eS(t){f_(t,0)}function Bl(t){var n=mn(t);if(rm(n))return t}function bm(t,n){if(t==="change")return n}var Am=!1;if(ea){var Ju;if(ea){var $u="oninput"in document;if(!$u){var Rm=document.createElement("div");Rm.setAttribute("oninput","return;"),$u=typeof Rm.oninput=="function"}Ju=$u}else Ju=!1;Am=Ju&&(!document.documentMode||9<document.documentMode)}function Cm(){xo&&(xo.detachEvent("onpropertychange",wm),yo=xo=null)}function wm(t){if(t.propertyName==="value"&&Bl(yo)){var n=[];Tm(n,yo,t,ku(t)),dm(eS,n)}}function nS(t,n,a){t==="focusin"?(Cm(),xo=n,yo=a,xo.attachEvent("onpropertychange",wm)):t==="focusout"&&Cm()}function iS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bl(yo)}function aS(t,n){if(t==="click")return Bl(n)}function rS(t,n){if(t==="input"||t==="change")return Bl(n)}function sS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:sS;function So(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!It.call(n,l)||!Qn(t[l],n[l]))return!1}return!0}function tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Um(t,n){var a=Dm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Dm(a)}}function Nm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Nm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Lm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=tf(t.document)}return n}function ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var oS=ea&&"documentMode"in document&&11>=document.documentMode,rs=null,nf=null,Mo=null,af=!1;function Om(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;af||rs==null||rs!==tf(r)||(r=rs,"selectionStart"in r&&ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mo&&So(Mo,r)||(Mo=r,r=Bc(nf,"onSelect"),0<r.length&&(n=new Pl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=rs)))}function gr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ss={animationend:gr("Animation","AnimationEnd"),animationiteration:gr("Animation","AnimationIteration"),animationstart:gr("Animation","AnimationStart"),transitionrun:gr("Transition","TransitionRun"),transitionstart:gr("Transition","TransitionStart"),transitioncancel:gr("Transition","TransitionCancel"),transitionend:gr("Transition","TransitionEnd")},rf={},zm={};ea&&(zm=document.createElement("div").style,"AnimationEvent"in window||(delete ss.animationend.animation,delete ss.animationiteration.animation,delete ss.animationstart.animation),"TransitionEvent"in window||delete ss.transitionend.transition);function _r(t){if(rf[t])return rf[t];if(!ss[t])return t;var n=ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in zm)return rf[t]=n[a];return t}var Pm=_r("animationend"),Im=_r("animationiteration"),Bm=_r("animationstart"),lS=_r("transitionrun"),cS=_r("transitionstart"),uS=_r("transitioncancel"),Fm=_r("transitionend"),Hm=new Map,sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sf.push("scrollEnd");function yi(t,n){Hm.set(t,n),ln(n,[t])}var fS=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var a=fS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Gm(t){if(t==null||typeof t=="string")return t;var n=null,a=As;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ia(t,n){return t=Gm(t),n=Gm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],os=0,of=0;function Hl(){for(var t=os,n=of=os=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var l=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&l!==null){var v=r.pending;v===null?l.next=l:(l.next=v.next,v.next=l),r.pending=l}u!==0&&Vm(a,l,u)}}function Gl(t,n,a,r){ui[os++]=t,ui[os++]=n,ui[os++]=a,ui[os++]=r,of|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function lf(t,n,a,r){return Gl(t,n,a,r),Vl(t)}function vr(t,n){return Gl(t,null,null,n),Vl(t)}function Vm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Dn(a),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),u):null}function Vl(t){if(50<Xo)throw Xo=0,Uc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ls={};function dS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,r){return new dS(t,n,a,r)}function cf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function km(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,r,l,u){var v=0;if(r=t,typeof r=="function")cf(r)&&(v=1);else if(typeof r=="string")v=HM(t,a,Mt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case pt:return t=Vn(31,a,n,l),t.elementType=pt,t.lanes=u,t;case G:return xr(a.children,l,u,n);case nt:v=8,l|=24;break;case lt:return t=Vn(12,a,n,l|2),t.elementType=lt,t.lanes=u,t;case ut:return t=Vn(13,a,n,l),t.elementType=ut,t.lanes=u,t;case Z:return t=Vn(19,a,n,l),t.elementType=Z,t.lanes=u,t;case bt:case O:return t=l|32,t=Vn(30,a,n,t),t.elementType=O,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case rt:v=10;break t;case ct:v=9;break t;case k:v=11;break t;case mt:v=14;break t;case X:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(v,a,n,l),n.elementType=t,n.type=r,n.lanes=u,n}function xr(t,n,a,r){return t=Vn(7,t,r,n),t.lanes=a,t}function uf(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function Xm(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function ff(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var qm=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=qm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},qm.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var cs=[],us=0,Xl=null,Eo=0,di=[],hi=0,Ca=null,Ii=1,Bi="";function ra(t,n){cs[us++]=Eo,cs[us++]=Xl,Xl=t,Eo=n}function jm(t,n,a){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ca=t;var r=Ii;t=Bi;var l=32-Dn(r)-1;r&=~(1<<l),a+=1;var u=32-Dn(n)+l;if(30<u){var v=l-l%5;u=(r&(1<<v)-1).toString(32),r>>=v,l-=v,Ii=1<<32-Dn(n)+l|a<<l|r,Bi=u+t}else Ii=1<<u|a<<l|r,Bi=t}function ql(t){t.return!==null&&(ra(t,1),jm(t,1,0))}function df(t){for(;t===Xl;)Xl=cs[--us],cs[us]=null,Eo=cs[--us],cs[us]=null;for(;t===Ca;)Ca=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function Ym(t,n){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ii=n.id,Bi=n.overflow,Ca=t}var yn=null,Ke=null,ye=!1,wa=null,pi=!1,hf=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw To(fi(n,t)),hf}function Wm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Nt]=t,n[Zt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<jo.length;a++)Te(jo[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),sm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),lm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||m_(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Da(t,!0)}function jl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function fs(t){if(t!==yn)return!1;if(!ye)return jl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||kd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Da(t),jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=O_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=O_(t)}else n===27?(n=Ke,ja(t.type)?(t=Jd,Jd=null,Ke=t):Ke=n):Ke=yn?gi(t.stateNode.nextSibling):null;return!0}function yr(){Ke=yn=null,ye=!1}function pf(){var t=wa;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),wa=null),t}function To(t){wa===null?wa=[t]:wa.push(t)}var mf=Jt(null),Sr=null,sa=null;function Ua(t,n,a){re(mf,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=mf.current,zt(mf)}function Yl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function gf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var v=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var z=0;z<n.length;z++)if(b.context===n[z]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),Yl(u.return,a,t),r||(v=null);break t}u=b.next}}else if(l.tag===18){if(v=l.return,v===null)throw Error(s(341));v.lanes|=a,u=v.alternate,u!==null&&(u.lanes|=a),Yl(v,a,t),v=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,v=l.alternate,v!==null&&(v.lanes|=a),Yl(l.return,a,t),v=l.child,v=v!==null?v.sibling:null):v=l.child;if(v!==null)v.return=l;else for(v=l;v!==null;){if(v===t){v=null;break}if(l=v.sibling,l!==null){l.return=v.return,v=l;break}v=v.return}l=v}}function Mr(t,n,a,r){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var v=l.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var b=l.type;Qn(l.pendingProps.value,v.value)||(t!==null?t.push(b):t=[b])}}else if(l===Se.current){if(v=l.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ps):t=[Ps])}l=l.return}return t!==null&&gf(n,t,a,r),n.flags|=262144,t!==null}function Wl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Er(t){Sr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Zm(Sr,t)}function Zl(t,n){return Sr===null&&Er(t),Zm(t,n)}function Zm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(s(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var hS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},pS=o.unstable_scheduleCallback,mS=o.unstable_NormalPriority,cn={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new hS,data:new Map,refCount:0}}function bo(t){t.refCount--,t.refCount===0&&pS(mS,function(){t.controller.abort()})}function Km(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ao=null;function gS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ro=null,vf=0,Tr=0,ds=null;function _S(t,n){if(Ro===null){var a=Ro=[];vf=0,Tr=Od(),ds={status:"pending",value:void 0,then:function(r){a.push(r)}}}return vf++,n.then(Qm,Qm),n}function Qm(){if(--vf===0&&(Ao=null,Ro!==null)){ds!==null&&(ds.status="fulfilled");var t=Ro;Ro=null,Tr=0,ds=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function vS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Jm=St.S;St.S=function(t,n){if(X0=j(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&_S(t,n),Ao!==null)for(var a=Ds;a!==null;)Km(a,Ao),a=a.next;if(a=t.types,a!==null){for(var r=Ds;r!==null;)Km(r,a),r=r.next;if(Tr!==0){r=Ao,r===null&&(r=Ao=[]);for(var l=0;l<a.length;l++){var u=a[l];r.indexOf(u)===-1&&r.push(u)}}}Jm!==null&&Jm(t,n)};var br=Jt(null);function xf(){var t=br.current;return t!==null?t:We.pooledCache}function Kl(t,n){n===null?re(br,br.current):re(br,n.pool)}function $m(){var t=xf();return t===null?null:{parent:cn._currentValue,pool:t}}var hs=Error(s(460)),yf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function tg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function eg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ig(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ig(t),t}throw Rr=n,hs}}function Ar(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rr=a,hs):a}}var Rr=null;function ng(){if(Rr===null)throw Error(s(459));var t=Rr;return Rr=null,t}function ig(t){if(t===hs||t===Ql)throw Error(s(483))}var ps=null,Co=0;function $l(t){var n=Co;return Co+=1,ps===null&&(ps=[]),eg(ps,t,n)}function Na(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function tc(t,n){throw n.$$typeof===Y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function ag(t){function n(K,q){if(t){var et=K.deletions;et===null?(K.deletions=[q],K.flags|=16):et.push(q)}}function a(K,q){if(!t)return null;for(;q!==null;)n(K,q),q=q.sibling;return null}function r(K){for(var q=new Map;K!==null;)K.key===null?q.set(K.index,K):q.set(K.key,K),K=K.sibling;return q}function l(K,q){return K=aa(K,q),K.index=0,K.sibling=null,K}function u(K,q,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<q?(K.flags|=2,q):et):(K.flags|=134217730,q)):(K.flags|=1048576,q)}function v(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,q,et,vt){return q===null||q.tag!==6?(q=uf(et,K.mode,vt),q.return=K,q):(q=l(q,et),q.return=K,q)}function z(K,q,et,vt){var Xt=et.type;return Xt===G?(K=st(K,q,et.props.children,vt,et.key),Na(K,et),K):q!==null&&(q.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===X&&Ar(Xt)===q.type)?(q=l(q,et.props),Na(q,et),q.return=K,q):(q=kl(et.type,et.key,et.props,null,K.mode,vt),Na(q,et),q.return=K,q)}function Q(K,q,et,vt){return q===null||q.tag!==4||q.stateNode.containerInfo!==et.containerInfo||q.stateNode.implementation!==et.implementation?(q=ff(et,K.mode,vt),q.return=K,q):(q=l(q,et.children||[]),q.return=K,q)}function st(K,q,et,vt,Xt){return q===null||q.tag!==7?(q=xr(et,K.mode,vt,Xt),q.return=K,q):(q=l(q,et),q.return=K,q)}function xt(K,q,et){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=uf(""+q,K.mode,et),q.return=K,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case U:return et=kl(q.type,q.key,q.props,null,K.mode,et),Na(et,q),et.return=K,et;case D:return q=ff(q,K.mode,et),q.return=K,q;case X:return q=Ar(q),xt(K,q,et)}if(Ct(q)||it(q))return q=xr(q,K.mode,et,null),q.return=K,q;if(typeof q.then=="function")return xt(K,$l(q),et);if(q.$$typeof===rt)return xt(K,Zl(K,q),et);tc(K,q)}return null}function W(K,q,et,vt){var Xt=q!==null?q.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Xt!==null?null:b(K,q,""+et,vt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case U:return et.key===Xt?z(K,q,et,vt):null;case D:return et.key===Xt?Q(K,q,et,vt):null;case X:return et=Ar(et),W(K,q,et,vt)}if(Ct(et)||it(et))return Xt!==null?null:st(K,q,et,vt,null);if(typeof et.then=="function")return W(K,q,$l(et),vt);if(et.$$typeof===rt)return W(K,q,Zl(K,et),vt);tc(K,et)}return null}function at(K,q,et,vt,Xt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return K=K.get(et)||null,b(q,K,""+vt,Xt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case U:return K=K.get(vt.key===null?et:vt.key)||null,z(q,K,vt,Xt);case D:return K=K.get(vt.key===null?et:vt.key)||null,Q(q,K,vt,Xt);case X:return vt=Ar(vt),at(K,q,et,vt,Xt)}if(Ct(vt)||it(vt))return K=K.get(et)||null,st(q,K,vt,Xt,null);if(typeof vt.then=="function")return at(K,q,et,$l(vt),Xt);if(vt.$$typeof===rt)return at(K,q,et,Zl(q,vt),Xt);tc(q,vt)}return null}function Pt(K,q,et,vt){for(var Xt=null,Re=null,ne=q,ce=q=0,dn=null;ne!==null&&ce<et.length;ce++){ne.index>ce?(dn=ne,ne=null):dn=ne.sibling;var we=W(K,ne,et[ce],vt);if(we===null){ne===null&&(ne=dn);break}t&&ne&&we.alternate===null&&n(K,ne),q=u(we,q,ce),Re===null?Xt=we:Re.sibling=we,Re=we,ne=dn}if(ce===et.length)return a(K,ne),ye&&ra(K,ce),Xt;if(ne===null){for(;ce<et.length;ce++)ne=xt(K,et[ce],vt),ne!==null&&(q=u(ne,q,ce),Re===null?Xt=ne:Re.sibling=ne,Re=ne);return ye&&ra(K,ce),Xt}for(ne=r(ne);ce<et.length;ce++)dn=at(ne,K,ce,et[ce],vt),dn!==null&&(t&&(we=dn.alternate,we!==null&&ne.delete(we.key===null?ce:we.key)),q=u(dn,q,ce),Re===null?Xt=dn:Re.sibling=dn,Re=dn);return t&&ne.forEach(function(Qa){return n(K,Qa)}),ye&&ra(K,ce),Xt}function Kt(K,q,et,vt){if(et==null)throw Error(s(151));for(var Xt=null,Re=null,ne=q,ce=q=0,dn=null,we=et.next();ne!==null&&!we.done;ce++,we=et.next()){ne.index>ce?(dn=ne,ne=null):dn=ne.sibling;var Qa=W(K,ne,we.value,vt);if(Qa===null){ne===null&&(ne=dn);break}t&&ne&&Qa.alternate===null&&n(K,ne),q=u(Qa,q,ce),Re===null?Xt=Qa:Re.sibling=Qa,Re=Qa,ne=dn}if(we.done)return a(K,ne),ye&&ra(K,ce),Xt;if(ne===null){for(;!we.done;ce++,we=et.next())we=xt(K,we.value,vt),we!==null&&(q=u(we,q,ce),Re===null?Xt=we:Re.sibling=we,Re=we);return ye&&ra(K,ce),Xt}for(ne=r(ne);!we.done;ce++,we=et.next())we=at(ne,K,ce,we.value,vt),we!==null&&(t&&(dn=we.alternate,dn!==null&&ne.delete(dn.key===null?ce:dn.key)),q=u(we,q,ce),Re===null?Xt=we:Re.sibling=we,Re=we);return t&&ne.forEach(function(JM){return n(K,JM)}),ye&&ra(K,ce),Xt}function me(K,q,et,vt){if(typeof et=="object"&&et!==null&&et.type===G&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case U:t:{for(var Xt=et.key;q!==null;){if(q.key===Xt){if(Xt=et.type,Xt===G){if(q.tag===7){a(K,q.sibling),vt=l(q,et.props.children),Na(vt,et),vt.return=K,K=vt;break t}}else if(q.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===X&&Ar(Xt)===q.type){a(K,q.sibling),vt=l(q,et.props),Na(vt,et),vt.return=K,K=vt;break t}a(K,q);break}else n(K,q);q=q.sibling}et.type===G?(vt=xr(et.props.children,K.mode,vt,et.key),Na(vt,et),vt.return=K,K=vt):(vt=kl(et.type,et.key,et.props,null,K.mode,vt),Na(vt,et),vt.return=K,K=vt)}return v(K);case D:t:{for(Xt=et.key;q!==null;){if(q.key===Xt)if(q.tag===4&&q.stateNode.containerInfo===et.containerInfo&&q.stateNode.implementation===et.implementation){a(K,q.sibling),vt=l(q,et.children||[]),vt.return=K,K=vt;break t}else{a(K,q);break}else n(K,q);q=q.sibling}vt=ff(et,K.mode,vt),vt.return=K,K=vt}return v(K);case X:return et=Ar(et),me(K,q,et,vt)}if(Ct(et))return Pt(K,q,et,vt);if(it(et)){if(Xt=it(et),typeof Xt!="function")throw Error(s(150));return et=Xt.call(et),Kt(K,q,et,vt)}if(typeof et.then=="function")return me(K,q,$l(et),vt);if(et.$$typeof===rt)return me(K,q,Zl(K,et),vt);tc(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,q!==null&&q.tag===6?(a(K,q.sibling),vt=l(q,et),vt.return=K,K=vt):(a(K,q),vt=uf(et,K.mode,vt),vt.return=K,K=vt),v(K)):a(K,q)}return function(K,q,et,vt){try{Co=0;var Xt=me(K,q,et,vt);return ps=null,Xt}catch(ne){if(ne===hs||ne===Ql)throw ne;var Re=Vn(29,ne,null,K.mode);return Re.lanes=vt,Re.return=K,Re}}}var Cr=ag(!0),rg=ag(!1),La=!1;function Sf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Vl(t),Vm(t,null,a),n}return Gl(t,r,n,a),Vl(t)}function wo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function Ef(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=v:u=u.next=v,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Tf=!1;function Do(){if(Tf){var t=ds;if(t!==null)throw t}}function Uo(t,n,a,r){Tf=!1;var l=t.updateQueue;La=!1;var u=l.firstBaseUpdate,v=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var z=b,Q=z.next;z.next=null,v===null?u=Q:v.next=Q,v=z;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==v&&(b===null?st.firstBaseUpdate=Q:b.next=Q,st.lastBaseUpdate=z))}if(u!==null){var xt=l.baseState;v=0,st=Q=z=null,b=u;do{var W=b.lane&-536870913,at=W!==b.lane;if(at?(Ae&W)===W:(r&W)===W){W!==0&&W===Tr&&(Tf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Pt=t,Kt=b;W=n;var me=a;switch(Kt.tag){case 1:if(Pt=Kt.payload,typeof Pt=="function"){xt=Pt.call(me,xt,W);break t}xt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Kt.payload,W=typeof Pt=="function"?Pt.call(me,xt,W):Pt,W==null)break t;xt=I({},xt,W);break t;case 2:La=!0}}W=b.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[W]:at.push(W))}else at={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Q=st=at,z=xt):st=st.next=at,v|=W;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;at=b,b=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);st===null&&(z=xt),l.baseState=z,l.firstBaseUpdate=Q,l.lastBaseUpdate=st,u===null&&(l.shared.lanes=0),Va|=v,t.lanes=v,t.memoizedState=xt}}function sg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function og(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)sg(a[t],n)}var Pa=Jt(null),ec=Jt(0);function lg(t,n){t=da,re(ec,t),re(Pa,n),da=t|n.baseLanes}function bf(){re(ec,da),re(Pa,Pa.current)}function Af(){da=ec.current,zt(Pa),zt(ec)}var bn=Jt(null),Nn=null;function Ia(t){var n=t.alternate;re(An,An.current&1),re(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function Rf(t){re(An,An.current),re(bn,t),Nn===null&&(Nn=t)}function cg(t){t.tag===22?(re(An,An.current),re(bn,t),Nn===null&&(Nn=t)):Ba()}function Ba(){re(An,An.current),re(bn,bn.current)}function Jn(t){zt(bn),Nn===t&&(Nn=null),zt(An)}var An=Jt(0);function No(t,n){re(bn,bn.current),re(An,n)}function Cf(t){zt(An),zt(bn),Nn===t&&(Nn=null)}function nc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kd(a)||Qd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,pe=null,qe=null,un=null,ic=!1,ms=!1,wr=!1,ac=0,Lo=0,gs=null,xS=0;function rn(){throw Error(s(321))}function wf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function Df(t,n,a,r,l,u){return la=u,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=t===null||t.memoizedState===null?jg:Yg,wr=!1,u=a(r,l),wr=!1,ms&&(u=fg(n,a,r,l)),ug(t),u}function ug(t){St.H=fc;var n=qe!==null&&qe.next!==null;if(la=0,un=qe=pe=null,ic=!1,Lo=0,gs=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Wl(t)&&(fn=!0))}function fg(t,n,a,r){pe=t;var l=0;do{if(ms&&(gs=null),Lo=0,ms=!1,25<=l)throw Error(s(301));if(l+=1,un=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}St.H=RS,u=n(a,r)}while(ms);return u}function yS(){var t=St.H,n=t.useState()[0];return n=typeof n.then=="function"?Oo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(pe.flags|=1024),n}function Uf(){var t=ac!==0;return ac=0,t}function Nf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Lf(t){if(ic){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ic=!1}la=0,un=qe=pe=null,ms=!1,Lo=ac=0,gs=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?pe.memoizedState=un=t:un=un.next=t,un}function on(){if(qe===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=un===null?pe.memoizedState:un.next;if(n!==null)un=n,qe=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},un===null?pe.memoizedState=un=t:un=un.next=t}return un}function rc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(t){var n=Lo;return Lo+=1,gs===null&&(gs=[]),t=eg(gs,t,n),n=pe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?jg:Yg),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Oo(t);if(t.$$typeof===ft)return;if(t.$$typeof===rt)return Tn(t)}throw Error(s(438,String(t)))}function Of(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=rc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=le;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function oc(t){var n=on();return zf(n,qe,t)}function zf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var v=l.next;l.next=u.next,u.next=v}n.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=v=null,z=null,Q=n,st=!1;do{var xt=Q.lane&-536870913;if(xt!==Q.lane?(Ae&xt)===xt:(la&xt)===xt){var W=Q.revertLane;if(W===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),xt===Tr&&(st=!0);else if((la&W)===W){Q=Q.next,W===Tr&&(st=!0);continue}else xt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(b=z=xt,v=u):z=z.next=xt,pe.lanes|=W,Va|=W;xt=Q.action,wr&&a(u,xt),u=Q.hasEagerState?Q.eagerState:a(u,xt)}else W={lane:xt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(b=z=W,v=u):z=z.next=W,pe.lanes|=xt,Va|=xt;Q=Q.next}while(Q!==null&&Q!==n);if(z===null?v=u:z.next=b,!Qn(u,t.memoizedState)&&(fn=!0,st&&(a=ds,a!==null)))throw a;t.memoizedState=u,t.baseState=v,t.baseQueue=z,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Pf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var v=l=l.next;do u=t(u,v.action),v=v.next;while(v!==l);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function dg(t,n,a){var r=pe,l=on(),u=ye;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!Qn((qe||l).memoizedState,a);if(v&&(l.memoizedState=a,fn=!0),l=l.queue,Ff(mg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||v||un!==null&&(un.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},pg.bind(null,r,l,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));u||(la&127)!==0||hg(r,n,a)}return a}function hg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=rc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function pg(t,n,a,r){n.value=a,n.getSnapshot=r,gg(n)&&_g(t)}function mg(t,n,a){return a(function(){gg(n)&&_g(t)})}function gg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function _g(t){var n=vr(t,2);n!==null&&jn(n,t,2)}function If(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),wr){pn(!0);try{a()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function vg(t,n,a,r){return t.baseState=a,zf(t,qe,typeof r=="function"?r:ca)}function SS(t,n,a,r,l){if(uc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){u.listeners.push(v)}};St.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,xg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function xg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var u=St.T,v={};v.types=u!==null?u.types:null,St.T=v;try{var b=a(l,r),z=St.S;z!==null&&z(v,b),yg(t,n,b)}catch(Q){Bf(t,n,Q)}finally{u!==null&&v.types!==null&&(u.types=v.types),St.T=u}}else try{u=a(l,r),yg(t,n,u)}catch(Q){Bf(t,n,Q)}}function yg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Sg(t,n,r)},function(r){return Bf(t,n,r)}):Sg(t,n,a)}function Sg(t,n,a){n.status="fulfilled",n.value=a,Mg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,xg(t,a)))}function Bf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Mg(n),n=n.next;while(n!==r)}t.action=null}function Mg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Eg(t,n){return n}function Tg(t,n){if(ye){var a=We.formState;if(a!==null){t:{var r=pe;if(ye){if(Ke){e:{for(var l=Ke,u=pi;l.nodeType!==8;){if(!u){l=null;break e}if(l=gi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Ke=gi(l.nextSibling),r=l.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Eg,lastRenderedState:n},a.queue=r,a=kg.bind(null,pe,r),r.dispatch=a,r=If(!1),u=Xf.bind(null,pe,!1,r.queue),r=Bn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=SS.bind(null,pe,l,u,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function bg(t){var n=on();return Ag(n,qe,t)}function Ag(t,n,a){if(n=zf(t,n,Eg)[0],t=oc(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Oo(n)}catch(v){throw v===hs?Ql:v}else r=n;n=on();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,_s(9,{destroy:void 0},MS.bind(null,l,a),null)),[r,u,t]}function MS(t,n){t.action=n}function Rg(t){var n=on(),a=qe;if(a!==null)return Ag(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function _s(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=rc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Cg(){return on().memoizedState}function lc(t,n,a,r){var l=Bn();pe.flags|=t,l.memoizedState=_s(1|n,{destroy:void 0},a,r===void 0?null:r)}function cc(t,n,a,r){var l=on();r=r===void 0?null:r;var u=l.memoizedState.inst;qe!==null&&r!==null&&wf(r,qe.memoizedState.deps)?l.memoizedState=_s(n,u,a,r):(pe.flags|=t,l.memoizedState=_s(1|n,u,a,r))}function wg(t,n){lc(8390656,8,t,n)}function Ff(t,n){cc(2048,8,t,n)}function ES(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=rc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Dg(t){var n=on().memoizedState;return ES({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Ug(t,n){return cc(4,2,t,n)}function Ng(t,n){return cc(4,4,t,n)}function Lg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Og(t,n,a){a=a!=null?a.concat([t]):null,cc(4,4,Lg.bind(null,n,t),a)}function Hf(){}function zg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&wf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Pg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&wf(n,r[1]))return r[0];if(r=t(),wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r}function Gf(t,n,a){return a===void 0||(la&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=j0(),pe.lanes|=t,Va|=t,a)}function Ig(t,n,a,r){return Qn(a,n)?a:Pa.current!==null?(t=Gf(t,a,r),Qn(t,n)||(fn=!0),t):(la&106)===0||(la&1073741824)!==0&&(Ae&261930)===0?(fn=!0,t.memoizedState=a):(t=j0(),pe.lanes|=t,Va|=t,n)}function Bg(t,n,a,r,l){var u=qt.p;qt.p=u!==0&&8>u?u:8;var v=St.T,b={};b.types=v!==null?v.types:null,St.T=b,Xf(t,!1,n,a);try{var z=l(),Q=St.S;if(Q!==null&&Q(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=vS(z,r);zo(t,n,st,ni(t))}else zo(t,n,r,ni(t))}catch(xt){zo(t,n,{then:function(){},status:"rejected",reason:xt},ni())}finally{qt.p=u,v!==null&&b.types!==null&&(v.types=b.types),St.T=v}}function TS(){}function Vf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=Fg(t).queue;Bg(t,l,n,H,a===null?TS:function(){return Hg(t),a(r)})}function Fg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Hg(t){var n=Fg(t);n.next===null&&(n=t.alternate.memoizedState),zo(t,n.next.queue,{},ni())}function kf(){return Tn(Ps)}function Gg(){return on().memoizedState}function Vg(){return on().memoizedState}function bS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ni();t=Oa(a);var r=za(n,t,a);r!==null&&(jn(r,n,a),wo(r,n,a)),n={cache:_f()},t.payload=n;return}n=n.return}}function AS(t,n,a){var r=ni();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uc(t)?Xg(n,a):(a=lf(t,n,a,r),a!==null&&(jn(a,t,r),qg(a,n,r)))}function kg(t,n,a){var r=ni();zo(t,n,a,r)}function zo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uc(t))Xg(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var v=n.lastRenderedState,b=u(v,a);if(l.hasEagerState=!0,l.eagerState=b,Qn(b,v))return Gl(t,n,l,0),We===null&&Hl(),!1}catch{}if(a=lf(t,n,l,r),a!==null)return jn(a,t,r),qg(a,n,r),!0}return!1}function Xf(t,n,a,r){if(r={lane:2,revertLane:Od(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(t)){if(n)throw Error(s(479))}else n=lf(t,a,r,2),n!==null&&jn(n,t,2)}function uc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Xg(t,n){ms=ic=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function qg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var fc={readContext:Tn,use:sc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},jg={readContext:Tn,use:sc,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:wg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,lc(4194308,4,Lg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return lc(4194308,4,t,n)},useInsertionEffect:function(t,n){lc(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var r=t();if(wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Bn();if(a!==void 0){var l=a(n);if(wr){pn(!0);try{a(n)}finally{pn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=AS.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=If(t);var n=t.queue,a=kg.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Hf,useDeferredValue:function(t,n){var a=Bn();return Gf(a,t,n)},useTransition:function(){var t=If(!1);return t=Bg.bind(null,pe,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,l=Bn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Ae&127)!==0||hg(r,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,wg(mg.bind(null,r,u,t),[t]),r.flags|=2048,_s(9,{destroy:void 0},pg.bind(null,r,u,a,n),null),a},useId:function(){var t=Bn(),n=We.identifierPrefix;if(ye){var a=Bi,r=Ii;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ac++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=xS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:kf,useFormState:Tg,useActionState:Tg,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Xf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Of,useCacheRefresh:function(){return Bn().memoizedState=bS.bind(null,pe)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Yg={readContext:Tn,use:sc,useCallback:zg,useContext:Tn,useEffect:Ff,useImperativeHandle:Og,useInsertionEffect:Ug,useLayoutEffect:Ng,useMemo:Pg,useReducer:oc,useRef:Cg,useState:function(){return oc(ca)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=on();return Ig(a,qe.memoizedState,t,n)},useTransition:function(){var t=oc(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:dg,useId:Gg,useHostTransitionStatus:kf,useFormState:bg,useActionState:bg,useOptimistic:function(t,n){var a=on();return vg(a,qe,t,n)},useMemoCache:Of,useCacheRefresh:Vg,useEffectEvent:Dg},RS={readContext:Tn,use:sc,useCallback:zg,useContext:Tn,useEffect:Ff,useImperativeHandle:Og,useInsertionEffect:Ug,useLayoutEffect:Ng,useMemo:Pg,useReducer:Pf,useRef:Cg,useState:function(){return Pf(ca)},useDebugValue:Hf,useDeferredValue:function(t,n){var a=on();return qe===null?Gf(a,t,n):Ig(a,qe.memoizedState,t,n)},useTransition:function(){var t=Pf(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:dg,useId:Gg,useHostTransitionStatus:kf,useFormState:Rg,useActionState:Rg,useOptimistic:function(t,n){var a=on();return qe!==null?vg(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Of,useCacheRefresh:Vg,useEffectEvent:Dg};function qf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ni(),l=Oa(r);l.payload=n,a!=null&&(l.callback=a),n=za(t,l,r),n!==null&&(jn(n,t,r),wo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ni(),l=Oa(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=za(t,l,r),n!==null&&(jn(n,t,r),wo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ni(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(jn(n,t,a),wo(n,t,a))}};function Wg(t,n,a,r,l,u,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,v):n.prototype&&n.prototype.isPureReactComponent?!So(a,r)||!So(l,u):!0}function Zg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&jf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Kg(t){Fl(t)}function Qg(t){console.error(t)}function Jg(t){Fl(t)}function dc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function $g(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Yf(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){dc(t,n)},a}function t0(t){return t=Oa(t),t.tag=3,t}function e0(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){$g(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){$g(n,a,r),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function CS(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Mr(n,a,l,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?Lc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ud(t,r,l)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ud(t,r,l)),!1}throw Error(s(435,a.tag))}return Ud(t,r,l),Lc(),!1}if(ye)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==hf&&(t=Error(s(422),{cause:r}),To(fi(t,a)))):(r!==hf&&(n=Error(s(423),{cause:r}),To(fi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=fi(r,a),l=Yf(t.stateNode,r,l),Ef(t,l),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,a),ko===null?ko=[u]:ko.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Yf(a.stateNode,r,t),Ef(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=t0(l),e0(l,t,a,r),Ef(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Wf=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?rg(n,null,a,r):Cr(n,t.child,a,r)}function n0(t,n,a,r,l){a=a.render;var u=n.ref;if("ref"in r){var v={};for(var b in r)b!=="ref"&&(v[b]=r[b])}else v=r;return Er(n),r=Df(t,n,a,v,u,l),b=Uf(),t!==null&&!fn?(Nf(t,n,l),ua(t,n,l)):(ye&&b&&ql(n),n.flags|=1,gn(t,n,r,l),n.child)}function i0(t,n,a,r,l){if(t===null){var u=a.type;return typeof u=="function"&&!cf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,a0(t,n,u,r,l)):(t=kl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!nd(t,l)){var v=u.memoizedProps;if(a=a.compare,a=a!==null?a:So,a(v,r)&&t.ref===n.ref)return ua(t,n,l)}return n.flags|=1,t=aa(u,r),t.ref=n.ref,t.return=n,n.child=t}function a0(t,n,a,r,l){if(t!==null){var u=t.memoizedProps;if(So(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,nd(t,l))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ua(t,n,l)}return Zf(t,n,a,r,l)}function r0(t,n,a,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,n.child=null;return s0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,u!==null?u.cachePool:null),u!==null?lg(n,u):bf(),cg(n);else return r=n.lanes=536870912,s0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(Kl(n,u.cachePool),lg(n,u),Ba(),n.memoizedState=null):(t!==null&&Kl(n,null),bf(),Ba());return gn(t,n,l,a),n.child}function Po(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function s0(t,n,a,r,l){var u=xf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Kl(n,null),bf(),cg(n),t!==null&&Mr(t,n,r,!0),n.childLanes=l,null}function hc(t,n){return n=pc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function o0(t,n,a){return Cr(n,t.child,null,a),t=hc(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function wS(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=hc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Po(null,t);if(Rf(n),(t=Ke)?(t=L_(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return hc(n,r)}var u=t.memoizedState;if(u!==null){var v=u.dehydrated;if(Rf(n),l)if(n.flags&256)n.flags&=-257,n=o0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Mr(t,n,a,!1),l=(a&t.childLanes)!==0,fn||l){if(Pa.current===null){if(r=We,r!==null&&(v=dt(r,a),v!==0&&v!==u.retryLane))throw u.retryLane=v,vr(t,v),jn(r,t,v),Wf;Lc()}n=o0(t,n,a)}else t=u.treeContext,Ke=gi(v.nextSibling),yn=n,ye=!0,wa=null,pi=!1,t!==null&&Ym(n,t),n=hc(n,r),n.flags|=134221824;return n}return t=aa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function vs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Zf(t,n,a,r,l){return Er(n),a=Df(t,n,a,r,void 0,l),r=Uf(),t!==null&&!fn?(Nf(t,n,l),ua(t,n,l)):(ye&&r&&ql(n),n.flags|=1,gn(t,n,a,l),n.child)}function l0(t,n,a,r,l,u){return Er(n),n.updateQueue=null,a=fg(n,r,a,l),ug(t),r=Uf(),t!==null&&!fn?(Nf(t,n,u),ua(t,n,u)):(ye&&r&&ql(n),n.flags|=1,gn(t,n,a,u),n.child)}function c0(t,n,a,r,l){if(Er(n),n.stateNode===null){var u=ls,v=a.contextType;typeof v=="object"&&v!==null&&(u=Tn(v)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=jf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Sf(n),v=a.contextType,u.context=typeof v=="object"&&v!==null?Tn(v):ls,u.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(qf(n,a,v,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(v=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),v!==u.state&&jf.enqueueReplaceState(u,u.state,null),Uo(n,r,u,l),Do(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,z=Dr(a,b);u.props=z;var Q=u.context,st=a.contextType;v=ls,typeof st=="object"&&st!==null&&(v=Tn(st));var xt=a.getDerivedStateFromProps;st=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Q!==v)&&Zg(n,u,r,v),La=!1;var W=n.memoizedState;u.state=W,Uo(n,r,u,l),Do(),Q=n.memoizedState,b||W!==Q||La?(typeof xt=="function"&&(qf(n,a,xt,r),Q=n.memoizedState),(z=La||Wg(n,a,z,r,W,Q,v))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),u.props=r,u.state=Q,u.context=v,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Mf(t,n),v=n.memoizedProps,st=Dr(a,v),u.props=st,xt=n.pendingProps,W=u.context,Q=a.contextType,z=ls,typeof Q=="object"&&Q!==null&&(z=Tn(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(v!==xt||W!==z)&&Zg(n,u,r,z),La=!1,W=n.memoizedState,u.state=W,Uo(n,r,u,l),Do();var at=n.memoizedState;v!==xt||W!==at||La||t!==null&&t.dependencies!==null&&Wl(t.dependencies)?(typeof b=="function"&&(qf(n,a,b,r),at=n.memoizedState),(st=La||Wg(n,a,st,r,W,at,z)||t!==null&&t.dependencies!==null&&Wl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,at,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,at,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),u.props=r,u.state=at,u.context=z,r=st):(typeof u.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,vs(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Cr(n,t.child,null,l),n.child=Cr(n,null,a,l)):gn(t,n,a,l),n.memoizedState=u.state,t=n.child):t=ua(t,n,l),t}function u0(t,n,a,r){return yr(),n.flags|=256,gn(t,n,a,r),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(t){return{baseLanes:t,cachePool:$m()}}function Jf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function f0(t,n,a){var r=n.pendingProps,l=!1,u=(n.flags&128)!==0,v;if((v=u)||(v=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),v&&(l=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(l?Ia(n):Ba(),(t=Ke)?(t=L_(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return Qd(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Ba(),l=n.mode,u=pc({mode:"hidden",children:u},l),r=xr(r,l,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=Qf(a),r.childLanes=Jf(t,v,a),n.memoizedState=Kf,Po(null,r)):(Ia(n),$f(n,u))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return DS(t,n,u,v,r,z,b,a)}return l?(Ba(),l=r.fallback,u=n.mode,b=t.child,z=b.sibling,r=aa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,z!==null?l=aa(z,l):(l=xr(l,u,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Po(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Qf(a):(u=l.cachePool,u!==null?(b=cn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=$m(),l={baseLanes:l.baseLanes|a,cachePool:u}),r.memoizedState=l,r.childLanes=Jf(t,v,a),n.memoizedState=Kf,Po(t.child,r)):(Ia(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function $f(t,n){return n=pc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function mc(t,n,a){return Cr(n,t.child,null,a),t=$f(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function DS(t,n,a,r,l,u,v,b){if(a)return n.flags&256?(Ia(n),n.flags&=-257,mc(t,n,b)):n.memoizedState!==null?(Ba(),n.child=t.child,n.flags|=128,null):(Ba(),u=l.fallback,v=n.mode,l=pc({mode:"visible",children:l.children},v),u=xr(u,v,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Cr(n,t.child,null,b),l=n.child,l.memoizedState=Qf(b),l.childLanes=Jf(t,r,b),n.memoizedState=Kf,Po(null,l));if(Ia(n),Qd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,To({value:l,source:null,stack:null})),mc(t,n,b)}if(fn||Mr(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Pa.current!==null)return mc(t,n,b);if(r=We,r!==null&&(l=dt(r,b),l!==0&&l!==v.retryLane))throw v.retryLane=l,vr(t,l),jn(r,t,l),Wf;return Kd(u)||Lc(),mc(t,n,b)}return Kd(u)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=gi(u.nextSibling),yn=n,ye=!0,wa=null,pi=!1,t!==null&&Ym(n,t),n=$f(n,l.children),n.flags|=134221824,n)}function d0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Yl(t.return,n,a)}function h0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&nc(a)===null&&(n=t),t=t.sibling}return n}function gc(t,n,a,r,l,u){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:u}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=l,v.treeForkCount=u)}function td(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ed(t,n,a){var r=n.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var v=An.current;if(n.flags&128)return No(n,v),null;var b=(v&2)!==0;if(b?(v=v&1|2,n.flags|=128):v&=1,No(n,v),l==="backwards"&&t!==null?(td(t),gn(t,n,r,a),td(t)):gn(t,n,r,a),r=ye?Eo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&d0(t,a,n);else if(t.tag===19)d0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=h0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,td(n)),gc(n,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&nc(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gc(n,!0,a,null,u,r);break;case"together":gc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=h0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gc(n,!1,l,a,u,r)}return n.child}function p0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ua(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Mr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function nd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Wl(t)))}function US(t,n,a){switch(n.tag){case 3:N(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),yr();break;case 27:case 5:$(n);break;case 4:N(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Rf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ia(n),n.flags|=128,null;r=Mr(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?f0(t,n,a):(Ia(n),t=ua(t,n,a),t!==null?t.sibling:null)}Ia(n);break;case 19:if(n.flags&128)return ed(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Mr(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return ed(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),No(n,An.current),r)break;return null;case 22:return n.lanes=0,r0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return ua(t,n,a)}function m0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!nd(t,a)&&(n.flags&128)===0)return fn=!1,US(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,ye&&(n.flags&1048576)!==0&&jm(n,Eo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ar(n.elementType),n.type=t,typeof t=="function")cf(t)?(r=Dr(t,r),n.tag=1,n=c0(null,n,t,r,a)):(n.tag=0,n=Zf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=n0(null,n,t,r,a);break t}else if(l===mt){n.tag=14,n=i0(null,n,t,r,a);break t}else if(l===rt){n.tag=10,n.type=t,n=p0(null,n,a);break t}}throw n=Lt(t)||t,Error(s(306,n,""))}}return n;case 0:return Zf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Dr(r,n.pendingProps),c0(t,n,r,l,a);case 3:t:{if(N(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;l=u.element,Mf(t,n),Uo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ua(n,cn,r),r!==u.cache&&gf(n,[cn],a,!0),Do(),r=v.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=u0(t,n,r,a);break t}else if(r!==l){l=fi(Error(s(424)),n),To(l),n=u0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=gi(t.firstChild),yn=n,ye=!0,wa=null,pi=!0,a=rg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(yr(),r===l){n=ua(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return vs(t,n),t===null?(a=H_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=x_(n.type,n.pendingProps,ue.current,n)):n.memoizedState=H_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return $(n),t===null&&ye&&(r=n.stateNode=P_(n.type,n.pendingProps,ue.current),yn=n,pi=!0,l=Ke,ja(n.type)?(Jd=l,Ke=gi(r.firstChild)):Ke=l),gn(t,n,n.pendingProps.children,a),vs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((l=r=Ke)&&(r=bM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Ke=gi(r.firstChild),pi=!1,l=!0):l=!1),l||Da(n)),$(n),l=n.type,u=n.pendingProps,v=t!==null?t.memoizedProps:null,r=u.children,kd(l,u)?r=null:v!==null&&kd(l,v)&&(n.flags|=32),n.memoizedState!==null&&(l=Df(t,n,yS,null,null,a),Ps._currentValue=l),vs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=Ke)&&(a=AM(a,n.pendingProps,pi),a!==null?(n.stateNode=a,yn=n,Ke=null,t=!0):t=!1),t||Da(n)),null;case 13:return f0(t,n,a);case 4:return N(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Cr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return n0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,vs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return p0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Er(n),l=Tn(l),r=r(l),n.flags|=1,gn(t,n,r,a),n.child;case 14:return i0(t,n,n.type,n.pendingProps,a);case 15:return a0(t,n,n.type,n.pendingProps,a);case 19:return ed(t,n,a);case 31:return wS(t,n,a);case 22:return r0(t,n,a,n.pendingProps);case 24:return Er(n),r=Tn(cn),t===null?(l=xf(),l===null&&(l=We,u=_f(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:r,cache:l},Sf(n),Ua(n,cn,l)):((t.lanes&a)!==0&&(Mf(t,n),Uo(n,null,null,a),Do()),l=t.memoizedState,u=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ua(n,cn,r)):(r=u.cache,Ua(n,cn,r),r!==l.cache&&gf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:vs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function fa(t){t.flags|=4}function id(t,n,a,r,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?X_(n,r):X_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(K0())t.flags|=8192;else throw Rr=Jl,yf}else t.flags&=-16777217}function g0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!q_(n))if(K0())t.flags|=8192;else throw Rr=Jl,yf}function _c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?wl():536870912,t.lanes|=n,Es|=n)}function Io(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function NS(t,n,a){var r=n.pendingProps;switch(df(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),oa(cn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fs(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,pf())),Qe(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(fa(n),u!==null?(Qe(n),g0(n,u)):(Qe(n),id(n,l,null,r,a))):u?u!==t.memoizedState?(fa(n),Qe(n),g0(n,u)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&fa(n),Qe(n),id(n,l,t,r,a)),null;case 27:if(gt(n),a=ue.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Mt.current,fs(n)?Wm(n):(t=P_(l,r,a),n.stateNode=t,fa(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(u=Mt.current,fs(n))Wm(n);else{var v=Wo(ue.current);switch(u){case 1:u=v.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=v.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=v.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?v.createElement(l,{is:r.is}):v.createElement(l)}}u[Nt]=n,u[Zt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)u.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=u;t:switch(Cn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&fa(n)}}return Qe(n),n.subtreeFlags&=-33554433,id(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ue.current,fs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||m_(t.nodeValue,a)),t||Da(n,!0)}else t=Wo(t).createTextNode(r),t[Nt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=fs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=fs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),l=!1}else l=pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_c(n,n.updateQueue),Qe(n),null);case 4:return T(),t===null&&Bd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return oa(n.type),Qe(n),null;case 19:if(Cf(n),r=n.memoizedState,r===null)return Qe(n),null;if(l=(n.flags&128)!==0,u=r.rendering,u===null)if(l)Io(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=nc(t),u!==null){for(n.flags|=128,Io(r,!1),t=u.updateQueue,n.updateQueue=t,_c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)km(a,t),a=a.sibling;return No(n,An.current&1|2),ye&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&j()>wc&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304)}else{if(!l)if(t=nc(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_c(n,t),Io(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!ye)return Qe(n),null}else 2*j()-r.renderingStartTime>wc&&a!==536870912&&(n.flags|=128,l=!0,Io(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=j(),t.sibling=null,u=An.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?No(n,u):(a=u,re(bn,n),re(An,a),Nn===null&&(Nn=n)),ye&&ra(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return Jn(n),Af(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&_c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&zt(br),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function LS(t,n){switch(df(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(cn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Cf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return oa(n.type),null;case 22:case 23:return Jn(n),Af(),t!==null&&zt(br),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(cn),null;case 25:return null;default:return null}}function _0(t,n){switch(df(n),n.tag){case 3:oa(cn),T();break;case 26:case 27:case 5:gt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Cf(n);break;case 10:oa(n.type);break;case 22:case 23:Jn(n),Af(),t!==null&&zt(br);break;case 24:oa(cn)}}function Bo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var u=a.create,v=a.inst;r=u(),v.destroy=r}a=a.next}while(a!==l)}}catch(b){Ve(n,n.return,b)}}function Fa(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var v=r.inst,b=v.destroy;if(b!==void 0){v.destroy=void 0,l=n;var z=a,Q=b;try{Q()}catch(st){Ve(l,z,st)}}}r=r.next}while(r!==u)}}catch(st){Ve(n,n.return,st)}}function v0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{og(n,a)}catch(r){Ve(t,t.return,r)}}}function x0(t,n,a){a.props=Dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=na(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=A_(u)),r=l.ref;break;case 7:if(t.stateNode===null){var v=new ii(t);p(t.child,!1,EM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ve(t,n,b)}}function Rn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Ve(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ve(t,n,l)}else a.current=null}function vc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)N_(t.stateNode,n[a])}function y0(t){for(var n=t.return;n!==null&&(rd(n)&&N_(t.stateNode,n.stateNode),!ad(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(rd(n)&&TM(t.stateNode,n.stateNode),!ad(n));)n=n.return}function ad(t){return t.tag===5||t.tag===3||t.tag===27}function rd(t){return t&&t.tag===7&&t.stateNode!==null}function sd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Ve(t,t.return,l)}}function od(t,n,a){try{var r=t.stateNode;rM(r,t.type,a,n),r[Zt]=n}catch(l){Ve(t,t.return,l)}}function S0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function ld(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||S0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cd(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),vc(t,r),Le=!0;else if(l!==4&&(l===27&&(vc(t,r),r=null,ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(cd(t,n,a,r),t=t.sibling;t!==null;)cd(t,n,a,r),t=t.sibling}function xc(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),vc(t,r),Le=!0;else if(l!==4&&(l===27&&(vc(t,r),r=null,ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xc(t,n,a,r),t=t.sibling;t!==null;)xc(t,n,a,r),t=t.sibling}function M0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Cn(n,r,a),n[Nt]=t,n[Zt]=a}catch(u){Ve(t,t.return,u)}}var yc=!1,$n=null;function E0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(yc=!0)}var Hi=null;function T0(){var t=Hi;return Hi=null,t}var kn=0;function xs(t,n,a,r,l){return kn=0,b0(t.child,n,a,r,l)}function b0(t,n,a,r,l){for(var u=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var b=jd(v);r.push(b),b.view&&(u=!0)}else u||jd(v).view&&(u=!0);yc=!0,T_(v,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||b0(t.child,n,a,r,l)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?b_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function Sc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Sc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(xs(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function ud(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=na(r,a),u=ia(r.default,a.paired?r.share:r.enter);u!=="none"?xs(t,l,u,null,!1)?(Sc(t),a.paired||n||Rs(t,r.onEnter)):Gi(t.child,!1):Sc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ud(t,n),t=t.sibling;else Sc(t)}function fd(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var u=ia(a.default,a.share);if(u!=="none"&&(xs(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Rs(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}fd(t)}t=t.sibling}}}function dd(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),r=$n!==null?$n.get(a):void 0,l=ia(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(xs(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(a),Rs(t,n.onShare)):Rs(t,n.onExit):Gi(t.child,!1)),$n!==null&&fd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dd(t),t=t.sibling;else $n!==null&&fd(t)}function A0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&xs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&A0(t);t=t.sibling}}function hd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}hd(t)}t=t.sibling}}function Mc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),hd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mc(t),t=t.sibling;else hd(t)}function R0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&R0(t),t=t.sibling}function pd(t,n,a,r,l,u,v){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&kn<u.length){var Q=u[kn],st=jd(z);(Q.view||st.view)&&(b=!0);var xt;if(xt=(t.flags&4)===0)if(st.clip)xt=!0;else{xt=Q.rect;var W=st.rect;xt=xt.y!==W.y||xt.x!==W.x||xt.height!==W.height||xt.width!==W.width}xt&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&T_(z,kn===0?a:a+"_"+kn,l),b&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(z,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:pd(t,n.child,a,r,l,u,v)&&(b=!0));n=n.sibling}return b}function C0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=na(a,r),u=ia(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;kn=0,l=pd(r,b,l,l,u,v,!1),(t.flags&4)!==0&&l&&Rs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&C0(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,md=!1,w0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ki=!1,Ho=!1,Ec=!1,gd=!1;function OS(t,n,a){if(t=t.containerInfo,Gd=Is,t=Lm(t),ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var b=0,z=-1,Q=-1,st=0,xt=0,W=t,at=null;e:for(;;){for(var Pt;W!==r||u!==0&&W.nodeType!==3||(z=b+u),W!==v||l!==0&&W.nodeType!==3||(Q=b+l),W.nodeType===3&&(b+=W.nodeValue.length),(Pt=W.firstChild)!==null;)at=W,W=Pt;for(;;){if(W===t)break e;if(at===r&&++st===u&&(z=b),at===v&&++xt===l&&(Q=b),(Pt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Pt}r=z===-1||Q===-1?null:{start:z,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Vd={focusedElem:t,selectionRange:r},Is=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&dd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&E0(t),Tc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&dd(r),Tc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&E0(t),Tc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(a&&A0(t),Tc(a))}}$n=null}function Tc(t){for(;Mn!==null;){var n=Mn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var v=Dr(n.type,l);a=u.getSnapshotBeforeUpdate(v,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ve(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Zd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Zd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=na(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=ia(l.default,l.update),l!=="none"&&xs(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function D0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),r&4&&Bo(5,a);break;case 1:if(Xi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ve(a,a.return,v)}else{var l=Dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ve(a,a.return,v)}}r&64&&v0(a),r&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{og(t,n)}catch(v){Ve(a,a.return,v)}}break;case 27:n===null&&r&4&&M0(a);case 26:case 5:Xi(t,a),n===null&&r&4&&sd(a),r&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),r&4&&O0(t,a);break;case 13:Xi(t,a),r&4&&z0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=jS.bind(null,a),RM(t,a))));break;case 22:if(r=a.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,l=Fe,Sn=r,(Fe=u)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Xi(t,a),Sn=n,Fe=l}break;case 30:Xi(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:Xi(t,a)}}function _d(t,n){for(t=t.child;t!==null;)U0(t,n),t=t.sibling}function U0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,v=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(z){Ve(t,t.return,z)}vd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(z){Ve(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?E_(b,!0):E_(t.stateNode,!1)}catch(z){Ve(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&_d(t,n);break;default:_d(t,n)}}function vd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:U0(a,r);break t;case 22:a.memoizedState===null&&vd(a,r);break t;default:vd(a,r)}}t=t.sibling}}function N0(t){var n=t.alternate;n!==null&&(t.alternate=null,N0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Xn=!1;function Si(t,n,a){for(a=a.child;a!==null;)L0(t,n,a),a=a.sibling}function L0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Fe||Rn(a,n),Si(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Rn(a,n),Fo(a);var r=$e,l=Xn;ja(a.type)&&($e=a.stateNode,Xn=!1),Si(t,n,a),I_(a.stateNode,a.type,a.memoizedProps),$e=r,Xn=l;break;case 5:Fe||Rn(a,n),Fo(a);case 6:if(a.tag===6&&Fo(a),r=$e,l=Xn,$e=null,Si(t,n,a),$e=r,Xn=l,$e!==null)if(Xn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}else try{$e.removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}break;case 18:$e!==null&&(Xn?(t=$e,M_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Bs(t)):M_($e,a.stateNode));break;case 4:r=$e,l=Xn,$e=a.stateNode.containerInfo,Xn=!0,Si(t,n,a),$e=r,Xn=l;break;case 0:case 11:case 14:case 15:Fa(2,a,n),Fe||Fa(4,a,n),Si(t,n,a);break;case 1:Fe||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&x0(a,n,r)),Si(t,n,a);break;case 21:Si(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Si(t,n,a),Fe=r;break;case 30:Rn(a,n),Si(t,n,a);break;case 7:Fe||Rn(a,n),Si(t,n,a);break;default:Si(t,n,a)}}function O0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(a){Ve(n,n.return,a)}}}function z0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(a){Ve(n,n.return,a)}}function zS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new w0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new w0),n;default:throw Error(s(435,t.tag))}}function bc(t,n){var a=zS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=YS.bind(null,t,r);r.then(l,l)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],v=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(ja(z.type)){$e=z.stateNode,Xn=!1;break t}break;case 5:$e=z.stateNode,Xn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Xn=!0;break t}z=z.return}if($e===null)throw Error(s(160));L0(v,b,u),$e=null,Xn=!1,v=u.alternate,v!==null&&(v.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)P0(n,t,a),n=n.sibling}var Mi=null;function P0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var v=r[u];v.ref.impl=v.nextImpl}Fn(n,t,a),Hn(t),l&4&&(Fa(3,t,t.return),Bo(3,t),Fa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Mi,Fn(n,t,a),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=x_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ze]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,n,a),r[Nt]=t,Ne(r),n=r;break t;case"link":if(u=k_("link","href",l).get(n+(a.href||""))){for(v=0;v<u.length;v++)if(r=u[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(v,1);break e}}r=l.createElement(n),Cn(r,n,a),l.head.appendChild(r);break;case"meta":if(u=k_("meta","content",l).get(n+(a.content||""))){for(v=0;v<u.length;v++)if(r=u[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(v,1);break e}}r=l.createElement(n),Cn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nt]=t,Ne(r),n=r}t.stateNode=n}else Sn||nh(u,t.type,t.stateNode);else t.stateNode=V_(u,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):l.count--,a===null?Sn||nh(u,t.type,t.stateNode):V_(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&od(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&l&4&&od(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Fn(n,t,a),Vi=u,Hn(t),l&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{es(n,""),Le=!0}catch(st){Ve(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,od(t,n,r!==null?r.memoizedProps:n)),l&1024&&(md=!0);break;case 6:if(Fn(n,t,a),Hn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(Le=!1,Hc=null,u=Mi,Mi=Zo(n.containerInfo),Fn(n,t,a),Mi=u,Hn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Bs(n.containerInfo)}catch(st){Ve(t,t.return,st)}md&&(md=!1,I0(t)),Le=!1;break;case 4:l=Vi,Vi=Sn,r=im(),u=Mi,Mi=Zo(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Mi=u,Le&&Ho&&(Ec=!0),Le=r,Vi=l;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Cc=j()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 22:u=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var b=Sn,z=Fe,Q=Vi;Sn=b||u,Vi=Q||u,Fe=z||v,Fn(n,t,a),Fe=z,Vi=Q,Sn=b,Hn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||v||Sn||Fe||(n=v||Fe,a=Sn,r=Fe,Sn=u||Sn,Fe=n,Ha(t,2),Sn=a,Fe=r),!u&&Vi||_d(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bc(t,a))));break;case 19:Fn(n,t,a),Hn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 30:l&512&&(Fe||r===null||Rn(r,r.return)),l=im(),u=Ho,v=(a&335544064)===a,b=t.memoizedProps,Ho=v&&ia(b.default,b.update)!=="none",Fn(n,t,a),Hn(t),v&&r!==null&&Le&&(t.flags|=4),Ho=u,Le=l;break;case 21:break;case 7:l&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(S0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(rd(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(ad(l))break;l=l.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,z=ld(t);xc(t,z,b,v);break;case 5:var Q=a.stateNode;a.flags&32&&(es(Q,""),a.flags&=-33);var st=ld(t);xc(t,st,Q,v);break;case 3:case 4:var xt=a.stateNode.containerInfo,W=ld(t);cd(t,W,xt,v);break;default:throw Error(s(161))}}catch(at){Ve(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function I0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;I0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function ys(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)B0(n,t),n=n.sibling;else C0(n)}function B0(t,n){var a=t.alternate;if(a===null)ud(t,!1);else switch(t.tag){case 3:if(gd=ki=!1,T0(),ys(n,t),!ki&&!Ec){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];b_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),gd=!0}Hi=null;break;case 5:ys(n,t);break;case 4:r=ki,ki=!1,ys(n,t),ki&&(Ec=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ud(t,!1):ys(n,t));break;case 30:r=ki,l=T0(),ki=!1,ys(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,v=t.stateNode;n=na(u,v),v=na(a.memoizedProps,v);var b=ia(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=pd(t,a,n,v,b,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rs(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),ki=(t.flags&32)!==0?!0:r;break;default:ys(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)D0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Fa(4,a,a.return),Ha(a,r);break;case 1:Rn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&x0(a,a.return,l),Ha(a,r);break;case 27:(r&2)!==0&&I_(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||Fo(a),Ha(a,r);break;case 6:Fo(a);break;case 26:Rn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:Rn(a,a.return),Ha(a,r);break;case 7:Rn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,u=n,v=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(l,u,a),Bo(4,u);break;case 1:if(Ei(l,u,a),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ve(r,r.return,st)}if(r=u,l=r.updateQueue,l!==null){var z=r.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)sg(Q[l],z)}catch(st){Ve(r,r.return,st)}}b&&v&64&&v0(u),Fi(u,u.return);break;case 27:(a&2)!==0&&M0(u);case 5:u.tag!==5&&u.tag!==27||y0(u),Ei(l,u,a),b&&r===null&&v&4&&sd(u),Fi(u,u.return);break;case 6:y0(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Sn||nh(Zo(z.ownerDocument),u.type,z),Ei(l,u,a),b&&r===null&&v&4&&sd(u),Fi(u,u.return);break;case 12:Ei(l,u,a);break;case 31:Ei(l,u,a),b&&v&4&&O0(l,u);break;case 13:Ei(l,u,a),b&&v&4&&z0(l,u);break;case 22:u.memoizedState===null&&Ei(l,u,a),Fi(u,u.return);break;case 30:Ei(l,u,a),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ei(l,u,a)}n=n.sibling}}function xd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&bo(a))}function yd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&bo(t))}function mi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)F0(t,n,a,r),n=n.sibling;else l&&R0(n)}function F0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,r),u&2048&&Bo(9,n);break;case 1:mi(t,n,a,r);break;case 3:mi(t,n,a,r),l&&gd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&bo(u)));break;case 12:if(u&2048){mi(t,n,a,r),u=n.stateNode;try{var v=n.memoizedProps,b=v.id,z=v.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Ve(n,n.return,Q)}}else mi(t,n,a,r);break;case 31:mi(t,n,a,r);break;case 13:mi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Mc(b),v._visibility&2?mi(t,n,a,r):Go(t,n)):(l&&b!==null&&b.memoizedState!==null&&Mc(n),v._visibility&2?mi(t,n,a,r):(v._visibility|=2,Ss(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&xd(b,n);break;case 24:mi(t,n,a,r),u&2048&&yd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(t,n,a,r);break;default:mi(t,n,a,r)}}function Ss(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,v=n,b=a,z=r,Q=v.flags;switch(v.tag){case 0:case 11:case 15:Ss(u,v,b,z,l),Bo(8,v);break;case 23:break;case 22:var st=v.stateNode;v.memoizedState!==null?st._visibility&2?Ss(u,v,b,z,l):Go(u,v):(st._visibility|=2,Ss(u,v,b,z,l)),l&&Q&2048&&xd(v.alternate,v);break;case 24:Ss(u,v,b,z,l),l&&Q&2048&&yd(v.alternate,v);break;default:Ss(u,v,b,z,l)}n=n.sibling}}function Go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Go(a,r),l&2048&&xd(r.alternate,r);break;case 24:Go(a,r),l&2048&&yd(r.alternate,r);break;default:Go(a,r)}n=n.sibling}}var Ur=8192;function Nr(t,n,a){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)H0(t,n,a),t=t.sibling}function H0(t,n,a){switch(t.tag){case 26:Nr(t,n,a),t.flags&Ur&&(t.memoizedState!==null?GM(a,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Y_(a,t)));break;case 5:Nr(t,n,a),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&Y_(a,t));break;case 3:case 4:var r=Mi;Mi=Zo(t.stateNode.containerInfo),Nr(t,n,a),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Nr(t,n,a),Ur=r):Nr(t,n,a));break;case 30:if((t.flags&Ur)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Nr(t,n,a);break;default:Nr(t,n,a)}}function G0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,k0(r,t)}G0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)V0(t),t=t.sibling}function V0(t){switch(t.tag){case 0:case 11:case 15:Vo(t),t.flags&2048&&Fa(9,t,t.return);break;case 3:Vo(t);break;case 12:Vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ac(t)):Vo(t);break;default:Vo(t)}}function Ac(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,k0(r,t)}G0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Ac(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ac(n));break;default:Ac(n)}t=t.sibling}}function k0(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Fa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else t:for(a=t;Mn!==null;){r=Mn;var l=r.sibling,u=r.return;if(N0(r),r===a){Mn=null;break t}if(l!==null){l.return=u,Mn=l;break t}Mn=u}}}var PS={getCacheForType:function(t){var n=Tn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(cn).controller.signal}},IS=typeof WeakMap=="function"?WeakMap:Map,Ie=0,We=null,Ee=null,Ae=0,Ge=0,ti=null,Ga=!1,Ms=!1,Sd=!1,da=0,sn=0,Va=0,Lr=0,Rc=0,ei=0,Es=0,ko=null,qn=null,Md=!1,Cc=0,X0=0,wc=1/0,Dc=null,ka=null,nn=0,Ti=null,Or=null,qi=0,Ed=0,Td=null,q0=null,Ts=null,bs=null,As=null,Xo=0,Uc=null;function ni(){return(Ie&2)!==0&&Ae!==0?Ae&-Ae:St.T!==null?Od():wt()}function j0(){if(ei===0)if((Ae&536870912)===0||ye){var t=$i;$i<<=1,($i&3932160)===0&&($i=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function Rs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=A_(na(t.memoizedProps,a))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function jn(t,n,a){(t===We&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Xa(t,Ae,ei,!1)),mr(t,a),((Ie&2)===0||t!==We)&&(t===We&&((Ie&2)===0&&(Lr|=a),sn===4&&Xa(t,Ae,ei,!1)),ji(t))}function Y0(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),l=r?HS(t,n):Ad(t,n,!0),u=r;do{if(l===0){Ms&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!BS(a)){l=Ad(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var b=t;l=ko;var z=b.current.memoizedState.isDehydrated;if(z&&(Cs(b,v).flags|=256),v=Ad(b,v,!1),v!==2&&v!==6){if(Sd&&!z){b.errorRecoveryDisabledLanes|=u,Lr|=u,l=4;break t}u=qn,qn=l,u!==null&&(qn===null?qn=u:qn.push.apply(qn,u))}l=v}if(u=!1,l!==2)continue}}if(l===1){Cs(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ei,!Ga);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Cc+300-j(),10<l)){if(Xa(r,n,ei,!Ga),pr(r,0,!0)!==0)break t;qi=n,r.timeoutHandle=qd(W0.bind(null,r,a,qn,Dc,Md,n,ei,Lr,Es,Ga,u,"Throttled",-0,0),l);break t}W0(r,a,qn,Dc,Md,n,ei,Lr,Es,Ga,u,null,-0,0)}}break}while(!0);ji(t)}function W0(t,n,a,r,l,u,v,b,z,Q,st,xt,W,at){t.timeoutHandle=-1;var Pt=n.subtreeFlags,Kt=(u&335544064)===u;if(xt=null,(Kt||Pt&8192||(Pt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,H0(n,u,xt),Kt&&(Pt=xt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=Jo.bind(Pt),Kt.finished.then(Pt,Pt))),Pt=(u&62914560)===u?Cc-j():(u&4194048)===u?X0-j():0,Pt=VM(xt,Pt),Pt!==null)){qi=u,t.cancelPendingCommit=Pt(n_.bind(null,t,n,u,a,r,l,v,b,z,Q,st,xt,null,W,at)),Xa(t,u,v,!Q);return}n_(t,n,u,a,r,l,v,b,z,Q,st,xt)}function BS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],u=l.getSnapshot;l=l.value;try{if(!Qn(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=Cl(t,n),n&=~Rc,n&=~Lr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var u=31-Dn(l),v=1<<u;r[u]=-1,l&=~v}a!==0&&C(t,a,n)}function Nc(){return(Ie&6)===0?(qo(0),!1):!0}function bd(){if(Ee!==null){if(Ge===0)var t=Ee.return;else t=Ee,sa=Sr=null,Lf(t),ps=null,Co=0,t=Ee;for(;t!==null;)_0(t.alternate,t),t=t.return;Ee=null}}function Cs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,lM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,bd(),We=t,Ee=a=aa(t.current,null),Ae=n,Ge=0,ti=null,Ga=!1,Ms=Ta(t,n),Sd=!1,Es=ei=Rc=Lr=Va=sn=0,qn=ko=null,Md=!1,da=Cl(t,n),Hl(),a}function Z0(t,n){pe=null,St.H=fc,n===hs||n===Ql?(n=ng(),Ge=3):n===yf?(n=ng(),Ge=4):Ge=n===Wf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Ee===null&&(sn=1,dc(t,fi(n,t.current)))}function K0(){var t=bn.current;return t===null?!0:(Ae&4194048)===Ae?Nn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Nn:!1}function Q0(){var t=St.H;return St.H=fc,t===null?fc:t}function J0(){var t=St.A;return St.A=PS,t}function Lc(){sn=4,Ga||(Ae&4194048)!==Ae&&bn.current!==null||(Ms=!0),(Va&134217727)===0&&(Lr&134217727)===0||We===null||Xa(We,Ae,ei,!1)}function Ad(t,n,a){var r=Ie;Ie|=2;var l=Q0(),u=J0();(We!==t||Ae!==n)&&(Dc=null,Cs(t,n)),n=!1;var v=sn;t:do try{if(Ge!==0&&Ee!==null){var b=Ee,z=ti;switch(Ge){case 8:bd(),v=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var Q=Ge;if(Ge=0,ti=null,ws(t,b,z,Q),a&&Ms){v=0;break t}break;default:Q=Ge,Ge=0,ti=null,ws(t,b,z,Q)}}FS(),v=sn;break}catch(st){Z0(t,st)}while(!0);return n&&t.shellSuspendCounter++,sa=Sr=null,Ie=r,St.H=l,St.A=u,Ee===null&&(We=null,Ae=0,Hl()),v}function FS(){for(;Ee!==null;)$0(Ee)}function HS(t,n){var a=Ie;Ie|=2;var r=Q0(),l=J0();We!==t||Ae!==n?(Dc=null,wc=j()+500,Cs(t,n)):Ms=Ta(t,n);t:do try{if(Ge!==0&&Ee!==null){n=Ee;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,ws(t,n,u,1);break;case 2:case 9:if(tg(u)){Ge=0,ti=null,t_(n);break}n=function(){Ge!==2&&Ge!==9||We!==t||(Ge=7),ji(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:tg(u)?(Ge=0,ti=null,t_(n)):(Ge=0,ti=null,ws(t,n,u,7));break;case 5:var v=null;switch(Ee.tag){case 26:v=Ee.memoizedState;case 5:case 27:var b=Ee;if(v?q_(v):b.stateNode.complete){Ge=0,ti=null;var z=b.sibling;if(z!==null)Ee=z;else{var Q=b.return;Q!==null?(Ee=Q,Oc(Q)):Ee=null}break e}}Ge=0,ti=null,ws(t,n,u,5);break;case 6:Ge=0,ti=null,ws(t,n,u,6);break;case 8:bd(),sn=6;break t;default:throw Error(s(462))}}GS();break}catch(st){Z0(t,st)}while(!0);return sa=Sr=null,St.H=r,St.A=l,Ie=a,Ee!==null?0:(We=null,Ae=0,Hl(),sn)}function GS(){for(;Ee!==null&&!Bt();)$0(Ee)}function $0(t){var n=m0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Oc(t):Ee=n}function t_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=l0(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=l0(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Lf(n);var r=n;r===yn&&(ye?(jl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(jl(r),ye=!0));default:_0(a,n),n=Ee=km(n,da),n=m0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Oc(t):Ee=n}function ws(t,n,a,r){sa=Sr=null,Lf(n),ps=null,Co=0;var l=n.return;try{if(CS(t,l,n,a,Ae)){sn=1,dc(t,fi(a,t.current)),Ee=null;return}}catch(u){if(l!==null)throw Ee=l,u;sn=1,dc(t,fi(a,t.current)),Ee=null;return}n.flags&32768?(ye||r===1?t=!0:Ms||(Ae&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),e_(n,t)):Oc(n)}function Oc(t){var n=t;do{if((n.flags&32768)!==0){e_(n,Ga);return}t=n.return;var a=NS(n.alternate,n,da);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);sn===0&&(sn=5)}function e_(t,n){do{var a=LS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);sn=6,Ee=null}function n_(t,n,a,r,l,u,v,b,z,Q,st,xt){t.cancelPendingCommit=null;do zc();while(nn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,Ae=0),Or=n,Ti=t,qi=a,Td=l,q0=r,VS(t,n,a,v,b,z,xt)}}function VS(t,n,a,r,l,u,v){var b=n.lanes|n.childLanes;if(Ed=b,b|=of,Iu(t,a,b,r,l,u),bs=null,(a&335544064)===a?(As=gS(t),r=10262):(As=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,WS(Rt,function(){return Dd(),null})):(t.callbackNode=null,t.callbackPriority=0),yc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null,l=qt.p,qt.p=2,u=Ie,Ie|=4;try{OS(t,n,a)}finally{Ie=u,qt.p=l,St.T=r}}nn=1,yc?Ts=pM(v,t.containerInfo,As,Rd,Cd,XS,wd,Dd,kS):(Rd(),Cd(),wd())}function kS(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function XS(){nn===3&&(nn=0,B0(Or,Ti),nn=4)}function Rd(){if(nn===1){nn=0;var t=Ti,n=Or,a=qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null;var l=qt.p;qt.p=2;var u=Ie;Ie|=4;try{Ho=Ec=!1,P0(n,t,a),a=Vd;var v=Lm(t.containerInfo),b=a.focusedElem,z=a.selectionRange;if(v!==b&&b&&b.ownerDocument&&Nm(b.ownerDocument.documentElement,b)){if(z!==null&&ef(b)){var Q=z.start,st=z.end;if(st===void 0&&(st=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(st,b.value.length);else{var xt=b.ownerDocument||document,W=xt&&xt.defaultView||window;if(W.getSelection){var at=W.getSelection(),Pt=b.textContent.length,Kt=Math.min(z.start,Pt),me=z.end===void 0?Kt:Math.min(z.end,Pt);!at.extend&&Kt>me&&(v=me,me=Kt,Kt=v);var K=Um(b,Kt),q=Um(b,me);if(K&&q&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==q.node||at.focusOffset!==q.offset)){var et=xt.createRange();et.setStart(K.node,K.offset),at.removeAllRanges(),Kt>me?(at.addRange(et),at.extend(q.node,q.offset)):(et.setEnd(q.node,q.offset),at.addRange(et))}}}}for(xt=[],at=b;at=at.parentNode;)at.nodeType===1&&xt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<xt.length;b++){var vt=xt[b];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Is=!!Gd,Vd=Gd=null}finally{Ie=u,qt.p=l,St.T=r}}t.current=n,nn=2}}function Cd(){if(nn===2){nn=0;var t=Ti,n=Or,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var r=qt.p;qt.p=2;var l=Ie;Ie|=4;try{D0(t,n.alternate,n)}finally{Ie=l,qt.p=r,St.T=a}}nn=3}}function wd(){if(nn===4||nn===3){nn=0;var t=Ts;Ts=null,he();var n=Ti,a=Or,r=qi,l=q0,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Or=Ti=null,i_(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),tt(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=St.T,u=qt.p,qt.p=2,St.T=null;try{for(var v=n.onRecoverableError,b=0;b<l.length;b++){var z=l[b];v(z.value,{componentStack:z.stack})}}finally{St.T=a,qt.p=u}}if(l=bs,v=As,As=null,l!==null&&(bs=null,v===null&&(v=[]),t!==null))for(z=0;z<l.length;z++)a=(0,l[z])(v),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&zc(),ji(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Uc?Xo++:(Xo=0,Uc=n):(Xo=0,Uc=null),qo(0)}}function i_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,bo(n)))}function zc(){return Ts!==null&&(Ts.skipTransition(),Ts=null),Rd(),Cd(),wd(),Dd()}function Dd(){if(nn!==5)return!1;var t=Ti,n=Ed;Ed=0;var a=tt(qi),r=St.T,l=qt.p;try{qt.p=32>a?32:a,St.T=null,a=Td,Td=null;var u=Ti,v=qi;if(nn=0,Or=Ti=null,qi=0,(Ie&6)!==0)throw Error(s(331));var b=Ie;if(Ie|=4,V0(u.current),F0(u,u.current,v,a),Ie=b,qo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{qt.p=l,St.T=r,i_(t,n)}}function a_(t,n,a){n=fi(a,n),n=Yf(t.stateNode,n,2),t=za(t,n,2),t!==null&&(mr(t,2),ji(t))}function Ve(t,n,a){if(t.tag===3)a_(t,t,a);else for(;n!==null;){if(n.tag===3){a_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=t0(2),r=za(n,a,2),r!==null&&(e0(a,r,n,t),mr(r,2),ji(r));break}}n=n.return}}function Ud(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new IS;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Sd=!0,l.add(a),t=qS.bind(null,t,n,a),n.then(t,t))}function qS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>j()-Cc)&&(Ie&2)===0?Cs(t,0):Rc|=a,Es===Ae&&(Es=0)),ji(t)}function r_(t,n){n===0&&(n=wl()),t=vr(t,n),t!==null&&(mr(t,n),ji(t))}function jS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),r_(t,a)}function YS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),r_(t,a)}function WS(t,n){return oe(t,n)}var Ds=null,Us=null,Nd=!1,Pc=!1,Ld=!1,qa=0;function ji(t){t!==Us&&t.next===null&&(Us===null?Ds=Us=t:Us=Us.next=t),Pc=!0,Nd||(Nd=!0,KS())}function qo(t,n){if(!Ld&&Pc){Ld=!0;do for(var a=!1,r=Ds;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var v=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=l&~(v&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,c_(r,u))}else u=Ae,u=pr(r,r===We?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ta(r,u)||(a=!0,c_(r,u));r=r.next}while(a);Ld=!1}}function ZS(){s_()}function s_(){Pc=Nd=!1;var t=0;qa!==0&&oM()&&(t=qa);for(var n=j(),a=null,r=Ds;r!==null;){var l=r.next,u=o_(r,n);u===0?(r.next=null,a===null?Ds=l:a.next=l,l===null&&(Us=a)):(a=r,(t!==0||(u&3)!==0)&&(Pc=!0)),r=l}nn!==0&&nn!==5||qo(t),qa!==0&&(qa=0)}function o_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var v=31-Dn(u),b=1<<v,z=l[v];z===-1?((b&a)===0||(b&r)!==0)&&(l[v]=Pu(b,n)):z<=n&&(t.expiredLanes|=b),u&=~b}if(n=We,a=Ae,a=pr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&$t(r),tt(a)){case 2:case 8:a=Wt;break;case 32:a=Rt;break;case 268435456:a=Qt;break;default:a=Rt}return r=l_.bind(null,t),a=oe(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&$t(r),t.callbackPriority=2,t.callbackNode=null,2}function l_(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zc()&&t.callbackNode!==a)return null;var r=Ae;return r=pr(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Y0(t,r,n),o_(t,j()),t.callbackNode!=null&&t.callbackNode===a?l_.bind(null,t):null)}function c_(t,n){if(zc())return null;Y0(t,n,!0)}function KS(){cM(function(){(Ie&6)!==0?oe(Ot,ZS):s_()})}function Od(){if(qa===0){var t=Tr;t===0&&(t=dr,dr<<=1,(dr&261888)===0&&(dr=256)),qa=t}return qa}function u_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Nl(t)}function QS(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var u=u_((l[Zt]||null).action),v=r.submitter;v&&(n=(n=v[Zt]||null)?u_(n.formAction):v.getAttribute("formAction"),n!==null&&(u=n,v=null));var b=new Pl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(qa!==0){var z=new FormData(l,v);Vf(a,{pending:!0,data:z,method:l.method,action:u},null,z)}}else typeof u=="function"&&(b.preventDefault(),z=new FormData(l,v),Vf(a,{pending:!0,data:z,method:l.method,action:u},u,z))},currentTarget:l}]})}}for(var zd=0;zd<sf.length;zd++){var Pd=sf[zd],JS=Pd.toLowerCase(),$S=Pd[0].toUpperCase()+Pd.slice(1);yi(JS,"on"+$S)}yi(Pm,"onAnimationEnd"),yi(Im,"onAnimationIteration"),yi(Bm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(lS,"onTransitionRun"),yi(cS,"onTransitionStart"),yi(uS,"onTransitionCancel"),yi(Fm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function f_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var v=r.length-1;0<=v;v--){var b=r[v],z=b.instance,Q=b.currentTarget;if(b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Q;try{u(l)}catch(st){Fl(st)}l.currentTarget=null,u=z}else for(v=0;v<r.length;v++){if(b=r[v],z=b.instance,Q=b.currentTarget,b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Q;try{u(l)}catch(st){Fl(st)}l.currentTarget=null,u=z}}}}function Te(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var r=t+"__bubble";a.has(r)||(d_(n,t,2,!1),a.add(r))}function Id(t,n,a){var r=0;n&&(r|=4),d_(a,t,r,n)}var Ic="_reactListening"+Math.random().toString(36).slice(2);function Bd(t){if(!t[Ic]){t[Ic]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(tM.has(a)||Id(a,!1,t),Id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ic]||(n[Ic]=!0,Id("selectionchange",!1,n))}}function d_(t,n,a,r){switch(ev(n)){case 2:var l=jM;break;case 8:l=YM;break;default:l=ah}a=l.bind(null,n,a,t),l=void 0,!qu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Fd(t,n,a,r,l){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var b=r.stateNode.containerInfo;if(b===l)break;if(v===4)for(v=r.return;v!==null;){var z=v.tag;if((z===3||z===4)&&v.stateNode.containerInfo===l)return;v=v.return}for(;b!==null;){if(v=Pe(b),v===null)return;if(z=v.tag,z===5||z===6||z===26||z===27){r=u=v;continue t}b=b.parentNode}}r=r.return}dm(function(){var Q=u,st=ku(a),xt=[];t:{var W=Hm.get(t);if(W!==void 0){var at=Pl,Pt=t;switch(t){case"keypress":if(Ol(a)===0)break t;case"keydown":case"keyup":at=By;break;case"focusin":Pt="focus",at=Zu;break;case"focusout":Pt="blur",at=Zu;break;case"beforeblur":case"afterblur":at=Zu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Ay;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=ky;break;case Pm:case Im:case Bm:at=wy;break;case Fm:at=qy;break;case"scroll":case"scrollend":at=Ty;break;case"wheel":at=Yy;break;case"copy":case"cut":case"paste":at=Uy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=_m;break;case"submit":at=Gy;break;case"toggle":case"beforetoggle":at=Zy}var Kt=(n&4)!==0,me=!Kt&&(t==="scroll"||t==="scrollend"),K=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var q=Q,et;q!==null;){var vt=q;if(et=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||et===null||K===null||(vt=po(q,K),vt!=null&&Kt.push(Yo(q,vt,et))),me)break;q=q.return}0<Kt.length&&(W=new at(W,Pt,null,a,st),xt.push({event:W,listeners:Kt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&a!==Vu&&(Pt=a.relatedTarget||a.fromElement)&&(Pe(Pt)||Pt[se]))break t;(W||at)&&(Pt=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=Q,at=at?Pe(at):null,at!==null&&(me=f(at),Kt=at.tag,at!==me||Kt!==5&&Kt!==27&&Kt!==6)&&(at=null)):(W=null,at=Q),W!==at&&(Kt=mm,vt="onMouseLeave",K="onMouseEnter",q="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=_m,vt="onPointerLeave",K="onPointerEnter",q="pointer"),me=W==null?Pt:mn(W),et=at==null?Pt:mn(at),Pt=new Kt(vt,q+"leave",W,a,st),Pt.target=me,Pt.relatedTarget=et,vt=null,Pe(st)===Q&&(Kt=new Kt(K,q+"enter",at,a,st),Kt.target=et,Kt.relatedTarget=me,vt=Kt),me=vt,Kt=W&&at?P(W,at,eM):null,W!==null&&h_(xt,Pt,W,Kt,!1),at!==null&&me!==null&&h_(xt,me,at,Kt,!0)))}t:{if(W=Q?mn(Q):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var Xt=bm;else if(Em(W))if(Am)Xt=rS;else{Xt=iS;var Re=nS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&Gu(Q.elementType)&&(Xt=bm):Xt=aS;if(Xt&&(Xt=Xt(t,Q))){Tm(xt,Xt,a,st);break t}Re&&Re(t,W,Q)}switch(Re=Q?mn(Q):window,t){case"focusin":(Em(Re)||Re.contentEditable==="true")&&(rs=Re,nf=Q,Mo=null);break;case"focusout":Mo=nf=rs=null;break;case"mousedown":af=!0;break;case"contextmenu":case"mouseup":case"dragend":af=!1,Om(xt,a,st);break;case"selectionchange":if(oS)break;case"keydown":case"keyup":Om(xt,a,st)}var ne;if(Qu)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else as?Sm(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(vm&&a.locale!=="ko"&&(as||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&as&&(ne=hm()):(Aa=st,ju="value"in Aa?Aa.value:Aa.textContent,as=!0)),Re=Bc(Q,ce),0<Re.length&&(ce=new gm(ce,t,null,a,st),xt.push({event:ce,listeners:Re}),ne?ce.data=ne:(ne=Mm(a),ne!==null&&(ce.data=ne)))),(ne=Qy?Jy(t,a):$y(t,a))&&(ce=Bc(Q,"onBeforeInput"),0<ce.length&&(Re=new gm("onBeforeInput","beforeinput",null,a,st),xt.push({event:Re,listeners:ce}),Re.data=ne)),QS(xt,t,Q,a,st)}f_(xt,n)})}function Yo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Bc(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=po(t,a),l!=null&&r.unshift(Yo(t,l,u)),l=po(t,n),l!=null&&r.push(Yo(t,l,u))),t.tag===3)return r;t=t.return}return[]}function eM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function h_(t,n,a,r,l){for(var u=n._reactName,v=[];a!==null&&a!==r;){var b=a,z=b.alternate,Q=b.stateNode;if(b=b.tag,z!==null&&z===r)break;b!==5&&b!==26&&b!==27||Q===null||(z=Q,l?(Q=po(a,u),Q!=null&&v.unshift(Yo(a,Q,z))):l||(Q=po(a,u),Q!=null&&v.push(Yo(a,Q,z)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var nM=/\r\n?/g,iM=/\u0000|\uFFFD/g;function p_(t){return(typeof t=="string"?t:""+t).replace(nM,`
`).replace(iM,"")}function m_(t,n){return n=p_(n),p_(t)===n}function ke(t,n,a,r,l,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||es(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&es(t,""+r);else return;break;case"className":Ul(t,"class",r);break;case"tabIndex":Ul(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ul(t,a,r);break;case"style":um(t,r,u);return;case"data":if(n!=="object"){Ul(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",l.name,l,null),ke(t,n,"formEncType",l.formEncType,l,null),ke(t,n,"formMethod",l.formMethod,l,null),ke(t,n,"formTarget",l.formTarget,l,null)):(ke(t,n,"encType",l.encType,l,null),ke(t,n,"method",l.method,l,null),ke(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Nl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Dl(t,"popover",r);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Dl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=My.get(a)||a,Dl(t,a,r);else return}Le=!0}function Hd(t,n,a,r,l,u){switch(a){case"style":um(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")es(t,r);else if(typeof r=="number"||typeof r=="bigint")es(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,l);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Dl(t,a,r)}return}Le=!0}function Cn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var v=a[u];if(v!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,v,a,null)}}l&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=u=v=l=null,z=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":l=st;break;case"type":v=st;break;case"checked":z=st;break;case"defaultChecked":Q=st;break;case"value":u=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:ke(t,n,r,st,a,null)}}sm(t,u,b,z,Q,v,l,!1);return;case"select":Te("invalid",t),r=v=u=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":v=b;break;case"multiple":r=b;default:ke(t,n,l,b,a,null)}n=u,a=v,t.multiple=!!r,n!=null?ts(t,!!r,n,!1):a!=null&&ts(t,!!r,a,!0);return;case"textarea":Te("invalid",t),u=l=r=null;for(v in a)if(a.hasOwnProperty(v)&&(b=a[v],b!=null))switch(v){case"value":r=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,v,b,a,null)}lm(t,r,l,u);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,z,r,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<jo.length;r++)Te(jo[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Q,r,a,null)}return;default:if(Gu(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Hd(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ke(t,n,b,r,a,null))}var aM={};function rM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,v=null,b=null,z=null,Q=null,st=null;for(at in a){var xt=a[at];if(a.hasOwnProperty(at)&&xt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":z=xt;default:r.hasOwnProperty(at)||ke(t,n,at,null,r,xt)}}for(var W in r){var at=r[W];if(xt=a[W],r.hasOwnProperty(W)&&(at!=null||xt!=null))switch(W){case"type":at!==xt&&(Le=!0),u=at;break;case"name":at!==xt&&(Le=!0),l=at;break;case"checked":at!==xt&&(Le=!0),Q=at;break;case"defaultChecked":at!==xt&&(Le=!0),st=at;break;case"value":at!==xt&&(Le=!0),v=at;break;case"defaultValue":at!==xt&&(Le=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==xt&&ke(t,n,W,at,r,xt)}}Fu(t,v,b,z,Q,st,u,l);return;case"select":at=v=b=W=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":at=z;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,z)}for(l in r)if(u=r[l],z=a[l],r.hasOwnProperty(l)&&(u!=null||z!=null))switch(l){case"value":u!==z&&(Le=!0),W=u;break;case"defaultValue":u!==z&&(Le=!0),b=u;break;case"multiple":u!==z&&(Le=!0),v=u;default:u!==z&&ke(t,n,l,u,r,z)}n=b,a=v,r=at,W!=null?ts(t,!!a,W,!1):!!r!=!!a&&(n!=null?ts(t,!!a,n,!0):ts(t,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,l)}for(v in r)if(l=r[v],u=a[v],r.hasOwnProperty(v)&&(l!=null||u!=null))switch(v){case"value":l!==u&&(Le=!0),W=l;break;case"defaultValue":l!==u&&(Le=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&ke(t,n,v,l,r,u)}om(t,W,at);return;case"option":for(var Pt in a)W=a[Pt],a.hasOwnProperty(Pt)&&W!=null&&!r.hasOwnProperty(Pt)&&(Pt==="selected"?t.selected=!1:ke(t,n,Pt,null,r,W));for(z in r)W=r[z],at=a[z],r.hasOwnProperty(z)&&W!==at&&(W!=null||at!=null)&&(z==="selected"?(W!==at&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):ke(t,n,z,W,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)W=a[Kt],a.hasOwnProperty(Kt)&&W!=null&&!r.hasOwnProperty(Kt)&&ke(t,n,Kt,null,r,W);for(Q in r)if(W=r[Q],at=a[Q],r.hasOwnProperty(Q)&&W!==at&&(W!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:ke(t,n,Q,W,r,at)}return;default:if(Gu(n)){for(var me in a)W=a[me],a.hasOwnProperty(me)&&W!==void 0&&!r.hasOwnProperty(me)&&Hd(t,n,me,void 0,r,W);for(st in r)W=r[st],at=a[st],!r.hasOwnProperty(st)||W===at||W===void 0&&at===void 0||Hd(t,n,st,W,r,at);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&ke(t,n,K,null,r,W);for(xt in r)W=r[xt],at=a[xt],!r.hasOwnProperty(xt)||W===at||W==null&&at==null||ke(t,n,xt,W,r,at)}function g_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],u=l.transferSize,v=l.initiatorType,b=l.duration;if(u&&b&&g_(v)){for(v=0,b=l.responseEnd,r+=1;r<a.length;r++){var z=a[r],Q=z.startTime;if(Q>b)break;var st=z.transferSize,xt=z.initiatorType;st&&g_(xt)&&(z=z.responseEnd,v+=st*(z<b?1:(b-Q)/(z-Q)))}if(--r,n+=8*(u+v)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Gd=null,Vd=null;function Wo(t){return t.nodeType===9?t:t.ownerDocument}function __(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function v_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function x_(t,n,a,r){return a=Wo(a).createElement(t),a[Nt]=r,a[Zt]=n,Cn(a,t,n),Ne(a),a}function kd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Xd=null;function oM(){var t=window.event;return t&&t.type==="popstate"?t===Xd?!1:(Xd=t,!0):(Xd=null,!1)}var qd=typeof setTimeout=="function"?setTimeout:void 0,lM=typeof clearTimeout=="function"?clearTimeout:void 0,y_=typeof Promise=="function"?Promise:void 0,S_=typeof requestAnimationFrame=="function"?requestAnimationFrame:qd,cM=typeof queueMicrotask=="function"?queueMicrotask:typeof y_<"u"?function(t){return y_.resolve(null).then(t).catch(uM)}:qd;function uM(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function M_(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Bs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")$d(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,$d(a);for(var u=a.firstChild;u;){var v=u.nextSibling,b=u.nodeName;u[ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=v}}else a==="body"&&$d(t.ownerDocument.body);a=l}while(a);Bs(n)}function E_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function T_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function b_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function fM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function jd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return fM(n,a,t)}function dM(t){return t.documentElement.clientHeight}function hM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function pM(t,n,a,r,l,u,v,b,z){var Q=n.nodeType===9?n:n.ownerDocument;try{var st=Q.startViewTransition({update:function(){var W=Q.defaultView,at=W.navigation&&W.navigation.transition,Pt=Q.fonts.status;r();var Kt=[];if(Pt==="loaded"&&(dM(Q),Q.fonts.status==="loading"&&Kt.push(Q.fonts.ready)),Pt=Kt.length,t!==null)for(var me=t.suspenseyImages,K=0,q=0;q<me.length;q++){var et=me[q];if(!et.complete){var vt=et.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<W.innerHeight&&vt.left<W.innerWidth){if(K+=j_(et),K>Gc){Kt.length=Pt;break}et=new Promise(hM.bind(et)),Kt.push(et)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,W]):W).then(u,u);if(l(),at)return at.finished.then(u,u);u()},types:a});Q.__reactViewTransition=st;var xt=[];return st.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Pt=W[at],Kt=Pt.effect,me=Kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){xt.push(Pt),Pt=Kt.getKeyframes();for(var K=me=void 0,q=!0,et=0;et<Pt.length;et++){var vt=Pt[et],Xt=vt.width;if(me===void 0)me=Xt;else if(me!==Xt){q=!1;break}if(Xt=vt.height,K===void 0)K=Xt;else if(K!==Xt){q=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}q&&me!==void 0&&K!==void 0&&(Kt.setKeyframes(Pt),q=getComputedStyle(Kt.target,Kt.pseudoElement),q.width!==me||q.height!==K)&&(q=Pt[0],q.width=me,q.height=K,q=Pt[Pt.length-1],q.width=me,q.height=K,Kt.setKeyframes(Pt))}}v()},function(W){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&z(W)}finally{r(),l(),v()}}),st.finished.finally(function(){for(var W=0;W<xt.length;W++)xt[W].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),b()}),st}catch{return r(),l(),v(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[l])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function A_(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(C_(u,t,n,a)===-1){var v=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(l=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ns(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),p(this._fragmentFiber.child,!1,mM,t,b,r)}this._eventListeners=u}};function mM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=C_(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var u=l.cleanup;l=Ns(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,gM,t,a,l),r.splice(n,1),u!==null&&u()}};function gM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ns(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function R_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function C_(t,n,a,r){if(t.length===0)return-1;r=R_(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&R_(u.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];r.addEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],r.removeEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,w_,t,void 0,void 0)};function w_(t,n){return t.tag===6?!1:(t=M(t),CM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Yd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!w_(n[a],t);a--);};function Yd(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Wo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,_M,t,void 0,void 0))};function _M(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,vM,t,void 0,void 0)};function vM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,xM,t,void 0,void 0);for(var a=n=0;a<bi.length;a++){var r=bi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function xM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var bi=[],Wd=!1;function yM(t,n,a){bi.push({fragmentInstance:t,observer:n,instance:a}),Wd||(Wd=!0,wM(function(){Wd=!1;var r=bi;bi=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,SM,t,void 0,void 0),t};function SM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Yd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),l=M(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),z=v&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&v&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&l===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||MM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function MM(t,n,a,r,l){var u=Pe(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=P(a,u,F),n===null?n=!1:(p(n,!0,R,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=P(r,u,F),n===null?n=!1:(p(n,!0,w,u,r),u=x,L=x=null,n=u!==null)),n):!1}function D_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Yd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),D_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=M(l),D_(l,a)):M(l).scrollIntoView(t),r+=a?-1:1}};function EM(t,n){return t=M(t),U_(t,n),!1}function U_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function N_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var v=0,b=0;b<bi.length;b++){var z=bi[b];(z.fragmentInstance!==n||z.observer!==u||z.instance!==t)&&(bi[v++]=z)}bi.length=v,u.observe(t)}),U_(t,n))}function TM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?yM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Zd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zd(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function bM(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function AM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function L_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function Kd(t){return t.data==="$?"||t.data==="$~"}function Qd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function RM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Jd=null;function O_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function z_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function CM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function wM(t){S_(function(){S_(function(n){return t(n)})})}function P_(t,n,a){switch(n=Wo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function I_(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&ke(t,n,r,null,aM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),ae(t)}function $d(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ae(t)}var _i=new Map,B_=new Set;function Zo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ha=qt.d;qt.d={f:DM,r:UM,D:NM,C:LM,L:OM,m:zM,X:IM,S:PM,M:BM};function DM(){var t=ha.f(),n=Nc();return t||n}function UM(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?Hg(n):ha.r(t)}var Ls=typeof document>"u"?null:document;function F_(t,n,a){var r=Ls;if(r&&typeof n=="string"&&n){var l=ci(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),B_.has(l)||(B_.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function NM(t){ha.D(t),F_("dns-prefetch",t,null)}function LM(t,n){ha.C(t,n),F_("preconnect",t,n)}function OM(t,n,a){ha.L(t,n,a);var r=Ls;if(r&&t&&n){var l='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+ci(a.imageSizes)+'"]')):l+='[href="'+ci(t)+'"]';var u=l;switch(n){case"style":u=Os(t);break;case"script":u=zs(t)}if(!(_i.has(u)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),_i.set(u,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Ko(u))||n==="script"&&r.querySelector(Qo(u))))){var v=r.createElement("link");Cn(v,"link",t),n==="style"&&(v[Ue]=!0,v.onload=v.onerror=function(){ba(v)}),Ne(v),r.head.appendChild(v)}}}function zM(t,n){ha.m(t,n);var a=Ls;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zs(t)}if(!_i.has(u)&&(t=I({rel:"modulepreload",href:t},n),_i.set(u,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Qo(u)))return}r=a.createElement("link"),Cn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function PM(t,n,a){ha.S(t,n,a);var r=Ls;if(r&&t){var l=Zn(r).hoistableStyles,u=Os(t);n=n||"default";var v=l.get(u);if(!v){var b={loading:0,preload:null};if(v=r.querySelector(Ko(u)))b.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=_i.get(u))&&th(t,a);var z=v=r.createElement("link");Ne(z),Cn(z,"link",t),z._p=new Promise(function(Q,st){z.onload=Q,z.onerror=st}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Fc(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:b},l.set(u,v)}}}function IM(t,n){ha.X(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,l=zs(t),u=r.get(l);u||(u=a.querySelector(Qo(l)),u||(t=I({src:t,async:!0},n),(n=_i.get(l))&&eh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function BM(t,n){ha.M(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,l=zs(t),u=r.get(l);u||(u=a.querySelector(Qo(l)),u||(t=I({src:t,async:!0,type:"module"},n),(n=_i.get(l))&&eh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function H_(t,n,a,r){var l=(l=ue.current)?Zo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Os(a.href),n=Zn(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Os(a.href);var u=Zn(l).hoistableStyles,v=u.get(t);if(v||(l=l.ownerDocument||l,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,v),(u=l.querySelector(Ko(t)))?u._p||(v.instance=u,v.state.loading=5):(u=_i.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},_i.set(t,u)),FM(l,t,u,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zs(a),n=Zn(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Os(t){return'href="'+ci(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function G_(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ba.bind(null,n),Cn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zs(t){return'[src="'+ci(t)+'"]'}function Qo(t){return"script[async]"+t}function V_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var l=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",l),Fc(r,a.precedence,t),n.instance=r;case"stylesheet":l=Os(a.href);var u=t.querySelector(Ko(l));if(u)return n.state.loading|=4,n.instance=u,Ne(u),u;r=G_(a),(l=_i.get(l))&&th(r,l),u=(t.ownerDocument||t).createElement("link"),Ne(u);var v=u;return v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),Cn(u,"link",r),n.state.loading|=4,Fc(u,a.precedence,t),n.instance=u;case"script":return u=zs(a.src),(l=t.querySelector(Qo(u)))?(n.instance=l,Ne(l),l):(r=a,(l=_i.get(u))&&(r=I({},a),eh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ne(l),Cn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Fc(r,a.precedence,t));return n.instance}function Fc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,v=0;v<r.length;v++){var b=r[v];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function th(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function eh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hc=null;function k_(t,n,a){if(Hc===null){var r=new Map,l=Hc=new Map;l.set(a,r)}else l=Hc,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[ze]||u[Nt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var v=u.getAttribute(n)||"";v=t+v;var b=r.get(v);b?b.push(u):r.set(v,[u])}}return r}function nh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function HM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function X_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function q_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function j_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Y_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=j_(n),t.suspenseyImages.push(n)),t=kM.bind(t),n.decode().then(t,t))}function GM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Os(r.href),u=n.querySelector(Ko(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ne(u);return}u=n.ownerDocument||n,r=G_(r),(l=_i.get(l))&&th(r,l),u=u.createElement("link"),Ne(u);var v=u;v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),Cn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Jo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gc=0;function VM(t,n){return t.stylesheets&&t.count===0&&kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Gc===0&&(Gc=62500*sM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Gc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function W_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)kc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Jo(){this.count--,W_(this)}function kM(){this.imgCount--,W_(this)}var Vc=null;function kc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vc=new Map,n.forEach(XM,t),Vc=null,Jo.call(t))}function XM(t,n){if(!(n.state.loading&4)){var a=Vc.get(t);if(a)var r=a.get(null);else{a=new Map,Vc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var v=l[u];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}l=n.instance,v=l.getAttribute("data-precedence"),u=a.get(v)||r,u===r&&a.set(null,l),a.set(v,l),this.count++,r=Jo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ps={$$typeof:rt,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function qM(t,n,a,r,l,u,v,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Z_(t,n,a,r,l,u,v,b,z,Q,st,xt){return t=new qM(t,n,a,v,z,Q,st,xt,b),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=_f(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Sf(u),t}function K_(t){return t?(t=ls,t):ls}function Q_(t,n,a,r,l,u){l=K_(l),r.context===null?r.context=l:r.pendingContext=l,r=Oa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=za(t,r,n),a!==null&&(jn(a,t,n),wo(a,t,n))}function J_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ih(t,n){J_(t,n),(t=t.alternate)&&J_(t,n)}function $_(t){if(t.tag===13||t.tag===31){var n=vr(t,67108864);n!==null&&jn(n,t,67108864),ih(t,67108864)}}function tv(t){if(t.tag===13||t.tag===31){var n=ni();n=ht(n);var a=vr(t,n);a!==null&&jn(a,t,n),ih(t,n)}}var Is=!0;function jM(t,n,a,r){var l=St.T;St.T=null;var u=qt.p;try{qt.p=2,ah(t,n,a,r)}finally{qt.p=u,St.T=l}}function YM(t,n,a,r){var l=St.T;St.T=null;var u=qt.p;try{qt.p=8,ah(t,n,a,r)}finally{qt.p=u,St.T=l}}function ah(t,n,a,r){if(Is){var l=rh(r);if(l===null)Fd(t,n,r,Xc,a),nv(t,r);else if(ZM(l,t,n,a,r))r.stopPropagation();else if(nv(t,r),n&4&&-1<WM.indexOf(t)){for(;l!==null;){var u=xe(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var v=li(u.pendingLanes);if(v!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;v;){var z=1<<31-Dn(v);b.entanglements[1]|=z,v&=~z}ji(u),(Ie&6)===0&&(wc=j()+500,qo(0))}}break;case 31:case 13:b=vr(u,2),b!==null&&jn(b,u,2),Nc(),ih(u,2)}if(u=rh(r),u===null&&Fd(t,n,r,Xc,a),u===l)break;l=u}l!==null&&r.stopPropagation()}else Fd(t,n,r,null,a)}}function rh(t){return t=ku(t),sh(t)}var Xc=null;function sh(t){if(Xc=null,t=Pe(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xc=t,null}function ev(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case Ot:return 2;case Wt:return 8;case Rt:case yt:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var oh=!1,Ya=null,Wa=null,Za=null,$o=new Map,tl=new Map,Ka=[],WM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function nv(t,n){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":$o.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(n.pointerId)}}function el(t,n,a,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},n!==null&&(n=xe(n),n!==null&&$_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function ZM(t,n,a,r,l){switch(n){case"focusin":return Ya=el(Ya,t,n,a,r,l),!0;case"dragenter":return Wa=el(Wa,t,n,a,r,l),!0;case"mouseover":return Za=el(Za,t,n,a,r,l),!0;case"pointerover":var u=l.pointerId;return $o.set(u,el($o.get(u)||null,t,n,a,r,l)),!0;case"gotpointercapture":return u=l.pointerId,tl.set(u,el(tl.get(u)||null,t,n,a,r,l)),!0}return!1}function iv(t){var n=Pe(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){tv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){tv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=rh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Vu=r,a.target.dispatchEvent(r),Vu=null}else return n=xe(a),n!==null&&$_(n),t.blockedOn=a,!1;n.shift()}return!0}function av(t,n,a){qc(t)&&a.delete(n)}function KM(){oh=!1,Ya!==null&&qc(Ya)&&(Ya=null),Wa!==null&&qc(Wa)&&(Wa=null),Za!==null&&qc(Za)&&(Za=null),$o.forEach(av),tl.forEach(av)}function jc(t,n){t.blockedOn===n&&(t.blockedOn=null,oh||(oh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,KM)))}var Yc=null;function rv(t){Yc!==t&&(Yc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yc===t&&(Yc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(sh(r||a)===null)continue;break}var u=xe(a);u!==null&&(t.splice(n,3),n-=3,Vf(u,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Bs(t){function n(z){return jc(z,t)}Ya!==null&&jc(Ya,t),Wa!==null&&jc(Wa,t),Za!==null&&jc(Za,t),$o.forEach(n),tl.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)iv(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],u=a[r+1],v=l[Zt]||null;if(typeof u=="function")v||rv(a);else if(v){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,v=u[Zt]||null)b=v.formAction;else if(sh(l)!==null)continue}else b=v.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),rv(a)}}}function sv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(v){return l=v})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function lh(t){this._internalRoot=t}Wc.prototype.render=lh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ni();Q_(a,r,t,n,null,null)},Wc.prototype.unmount=lh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Q_(t.current,2,null,t,null,null),Nc(),n[se]=null}};function Wc(t){this._internalRoot=t}Wc.prototype.unstable_scheduleHydration=function(t){if(t){var n=wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&iv(t)}};var ov=e.version;if(ov!=="19.3.1")throw Error(s(527,ov,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var QM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zc.isDisabled&&Zc.supportsFiber)try{be=Zc.inject(QM),en=Zc}catch{}}return il.createRoot=function(t,n){if(!c(t))throw Error(s(299));var a=!1,r="",l=Kg,u=Qg,v=Jg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Z_(t,1,!1,null,null,a,r,null,l,u,v,sv),t[se]=n.current,Bd(t),new lh(n)},il.hydrateRoot=function(t,n,a){if(!c(t))throw Error(s(299));var r=!1,l="",u=Kg,v=Qg,b=Jg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Z_(t,1,!0,n,a??null,r,l,z,u,v,b,sv),n.context=K_(null),a=n.current,r=ni(),r=ht(r),l=Oa(r),l.callback=null,za(a,l,r),a=r,n.current.lanes=a,mr(n,a),ji(n),t[se]=n.current,Bd(t),new Wc(n)},il.version="19.3.1",il}var vv;function u1(){if(vv)return fh.exports;vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fh.exports=c1(),fh.exports}var f1=u1();const d1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),h1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),xv=o=>{const e=h1(o);return e.charAt(0).toUpperCase()+e.slice(1)},Tx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),p1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var m1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const g1=ee.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:d,...h},g)=>ee.createElement("svg",{ref:g,...m1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Tx("lucide",c),...!f&&!p1(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,_])=>ee.createElement(m,_)),...Array.isArray(f)?f:[f]]));const _e=(o,e)=>{const i=ee.forwardRef(({className:s,...c},f)=>ee.createElement(g1,{ref:f,iconNode:e,className:Tx(`lucide-${d1(xv(o))}`,`lucide-${o}`,s),...c}));return i.displayName=xv(o),i};const _1=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],v1=_e("arrow-down",_1);const x1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],bx=_e("arrow-right",x1);const y1=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],S1=_e("arrow-up",y1);const M1=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],E1=_e("bike",M1);const T1=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],b1=_e("bus",T1);const A1=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],R1=_e("calendar-days",A1);const C1=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],w1=_e("car-front",C1);const D1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],fl=_e("check",D1);const U1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Tu=_e("chevron-down",U1);const N1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],L1=_e("chevron-right",N1);const O1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],z1=_e("circle-question-mark",O1);const P1=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],I1=_e("clipboard-paste",P1);const B1=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],F1=_e("clock-3",B1);const H1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],G1=_e("copy",H1);const V1=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Ax=_e("download",V1);const k1=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],X1=_e("ellipsis",k1);const q1=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],j1=_e("file-text",q1);const Y1=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],W1=_e("footprints",Y1);const Z1=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],K1=_e("gauge",Z1);const Q1=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],J1=_e("grip-vertical",Q1);const $1=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],tE=_e("list",$1);const eE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],yv=_e("loader-circle",eE);const nE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Rx=_e("map-pin",nE);const iE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],aE=_e("maximize",iE);const rE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],sE=_e("minimize",rE);const oE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],lE=_e("pause",oE);const cE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],uE=_e("plane",cE);const fE=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],dE=_e("play",fE);const hE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Cx=_e("plus",hE);const pE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],mE=_e("rectangle-horizontal",pE);const gE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],_E=_e("rectangle-vertical",gE);const vE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],wx=_e("rotate-ccw",vE);const xE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],yE=_e("search",xE);const SE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ME=_e("shield-check",SE);const EE=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],TE=_e("ship",EE);const bE=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],AE=_e("sliders-horizontal",bE);const RE=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],CE=_e("sparkles",RE);const wE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],DE=_e("square",wE);const UE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],NE=_e("train-front",UE);const LE=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],OE=_e("trash-2",LE);const zE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Dx=_e("x",zE),bu=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],wu=[.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,5],PE=[5,10,15,20,25,30,35,40,45,50,55,60];function Sv(o){return Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0")}const dl=120,Du=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],IE=new Intl.DisplayNames(["en"],{type:"region"}),Xp=o=>o?IE.of(o)||o:"Custom location",Ux=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",mh=o=>o[5]||o[0];function Uu(o,e){const i=Math.PI/180,s=Math.sin((e[2]-o[2])*i/2)**2+Math.cos(o[2]*i)*Math.cos(e[2]*i)*Math.sin((e[3]-o[3])*i/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const Nx=o=>o.slice(1).reduce((e,i,s)=>e+Uu(o[s].place,i.place),0);function Lx(o,{seconds:e,summary:i}){const s=e-(i?.5:0),c=o.slice(1).map((p,y)=>{const S=Uu(o[y].place,p.place),E=wu.includes(p.speed??1)?p.speed??1:1;return(1+.48*Math.min(1,Math.sqrt(S/8800)))/E}),f=Math.max(c.length,Math.round(30*(s-Math.min(1.25,s*.13))));if(f===c.length)return{end:s,duration:f/30,frames:c.map(()=>1)};let d=f,h=c.reduce((p,y)=>p+y,0);for(const p of[...c].sort((y,S)=>y-S)){if(p*d>=h)break;d--,h-=p}let g=0,m=0;const _=c.map(p=>{g+=Math.max(1,p*d/h);const y=Math.round(g),S=y-m;return m=y,S});return{end:s,duration:f/30,frames:_}}const Kh=o=>Math.round(o).toLocaleString("en-US"),Au=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let Ox=[];const BE=[["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],FE={nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function HE(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();Ox=[...Du.map(i=>i.place),...e,...BE].map(i=>({p:i,n:Au(i[0]),detail:Au(i[6]||"")}))}function zx(o,e=!1){const i=o.match(/^(.{1,60}?)\s*@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);if(i)return Math.abs(+i[2])<=90&&Math.abs(+i[3])<=180?[[i[1].trim(),"",+i[2],+i[3]]]:[];const[s,...c]=Au(o).split(",").map(g=>g.trim());if(!s)return[];const f=s.toUpperCase(),d=[];for(const{p:g,n:m,detail:_}of Ox){const p=m===s||m===FE[s],y=g[5],S=y===f,E=y?.startsWith(f);if(!S&&!p&&(e||!m.startsWith(s)&&!E&&!(s.length>2&&(_.includes(s)||m.includes(s))))||!c.every(M=>!M||g[1].toLowerCase()===M||g[4]?.toLowerCase()===M||Au(Xp(g[1]))===M||{uk:"GB",usa:"US",uae:"AE"}[M]===g[1]))continue;let A=6;S?A=-1:p?A=y?2:m===s?0:1:E?A=3:m.startsWith(s)&&(A=y?5:4),d.push([A,g])}d.sort((g,m)=>g[0]-m[0]);const h=[];for(const[,g]of d)if(h.some(m=>g[5]?g[5]===m[5]:!m[5]&&m[0]===g[0]&&m[1]===g[1]&&Uu(m,g)<12)||h.push(g),h.length===9)break;return h}const Qh=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,Mv=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For a place outside the city index, use Name @ latitude,longitude with decimal coordinates I provide.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${wu.map(o=>o+"x").join(", ")}.

Example output:
${Qh}

My travel notes:
[Paste your notes here]`,Kc=o=>o.map(({place:e,date:i,mode:s,speed:c},f)=>[i,e[5]||(e[1]?[e[0],e[4],e[1]].filter(Boolean).join(", "):e[0]+" @ "+e[2]+","+e[3]),f?s:"Start",...f&&c&&c!==1?[c+"x"]:[]].join(" | ")).join(`
`);function GE(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(i=>i.trim()).filter(Boolean);if(e.length<2||e.length>dl)throw Error("Enter 2–"+dl+" stops, one per line or separated by arrows.");return e.map((i,s)=>{const c=i.split("|").map(S=>S.trim()),[f,d,h]=c.length===1?["",i,"Flight"]:c,g=S=>{throw Error("Stop "+(s+1)+" — "+S)};[1,3,4].includes(c.length)||g("Use date | place | mode with an optional speed.");const m=(c[3]||"1").replace(/\s*[x×]$/i,""),_=wu.find(S=>S===Number(m));(!_||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(m))&&g("Choose a supported speed from 0.25x to 5x."),!s&&_!==1&&g("Set speed on the destination, after the start."),f&&(!/^\d{4}-\d{2}-\d{2}$/.test(f)||isNaN(Date.parse(f))||new Date(f).toISOString().slice(0,10)!==f)&&g("Use YYYY-MM-DD or leave the date blank.");const p=bu.find(S=>S.toLowerCase()===h?.toLowerCase());!p&&!(s===0&&h?.toLowerCase()==="start")&&g("Use "+bu.join(", ")+".");const y=zx(d,!0)[0];return y||g("Cannot find “"+d+"”. Try a city, IATA code or Name @ lat,lon."),{place:y,date:f,mode:p||"Flight",speed:_??1}})}const qp="180",VE=0,Ev=1,kE=2,Px=1,XE=2,xa=3,ur=0,Wn=1,Wi=2,lr=0,eo=1,Tv=2,bv=3,Av=4,qE=5,qr=100,jE=101,YE=102,WE=103,ZE=104,KE=200,QE=201,JE=202,$E=203,Jh=204,$h=205,tT=206,eT=207,nT=208,iT=209,aT=210,rT=211,sT=212,oT=213,lT=214,tp=0,ep=1,np=2,io=3,ip=4,ap=5,rp=6,sp=7,Ix=0,cT=1,uT=2,cr=0,fT=1,dT=2,hT=3,pT=4,mT=5,gT=6,_T=7,Bx=300,ao=301,ro=302,op=303,lp=304,Nu=306,hl=1e3,Yr=1001,cp=1002,si=1003,vT=1004,Qc=1005,Ni=1006,gh=1007,Wr=1008,Ma=1009,Fx=1010,Hx=1011,pl=1012,jp=1013,Kr=1014,ya=1015,Ml=1016,Yp=1017,Wp=1018,ml=1020,Gx=35902,Vx=35899,kx=1021,Xx=1022,Li=1023,gl=1026,_l=1027,Zp=1028,Kp=1029,qx=1030,Qp=1031,Jp=1033,xu=33776,yu=33777,Su=33778,Mu=33779,up=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,_p=37808,vp=37809,xp=37810,yp=37811,Sp=37812,Mp=37813,Ep=37814,Tp=37815,bp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,zp=36284,Pp=36285,Ip=36286,xT=3200,yT=3201,ST=0,MT=1,rr="",xi="srgb",so="srgb-linear",Ru="linear",je="srgb",Fs=7680,Rv=519,ET=512,TT=513,bT=514,jx=515,AT=516,RT=517,CT=518,wT=519,Cv=35044,wv="300 es",Zi=2e3,Cu=2001;class lo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const c=s[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const c=s.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=Math.PI/180,Bp=180/Math.PI;function El(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function DT(o,e){return(o%e+e)%e}function vh(o,e,i){return(1-i)*o+i*e}function al(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,i=0){He.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6],this.y=c[1]*i+c[4]*s+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),c=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*c+e.x,this.y=f*c+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tl{constructor(e=0,i=0,s=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=c}static slerpFlat(e,i,s,c,f,d,h){let g=s[c+0],m=s[c+1],_=s[c+2],p=s[c+3];const y=f[d+0],S=f[d+1],E=f[d+2],A=f[d+3];if(h===0){e[i+0]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(h===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(p!==A||g!==y||m!==S||_!==E){let M=1-h;const x=g*y+m*S+_*E+p*A,L=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){const F=Math.sqrt(R),P=Math.atan2(F,x*L);M=Math.sin(M*P)/F,h=Math.sin(h*P)/F}const w=h*L;if(g=g*M+y*w,m=m*M+S*w,_=_*M+E*w,p=p*M+A*w,M===1-h){const F=1/Math.sqrt(g*g+m*m+_*_+p*p);g*=F,m*=F,_*=F,p*=F}}e[i]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,c,f,d){const h=s[c],g=s[c+1],m=s[c+2],_=s[c+3],p=f[d],y=f[d+1],S=f[d+2],E=f[d+3];return e[i]=h*E+_*p+g*S-m*y,e[i+1]=g*E+_*y+m*p-h*S,e[i+2]=m*E+_*S+h*y-g*p,e[i+3]=_*E-h*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,c){return this._x=e,this._y=i,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),_=h(c/2),p=h(f/2),y=g(s/2),S=g(c/2),E=g(f/2);switch(d){case"XYZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"YXZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"ZXY":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"ZYX":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"YZX":this._x=y*_*p+m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p-y*S*E;break;case"XZY":this._x=y*_*p-m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,c=Math.sin(s);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],c=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],_=i[6],p=i[10],y=s+h+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-g)*S,this._y=(f-m)*S,this._z=(d-c)*S}else if(s>h&&s>p){const S=2*Math.sqrt(1+s-h-p);this._w=(_-g)/S,this._x=.25*S,this._y=(c+d)/S,this._z=(f+m)/S}else if(h>p){const S=2*Math.sqrt(1+h-s-p);this._w=(f-m)/S,this._x=(c+d)/S,this._y=.25*S,this._z=(g+_)/S}else{const S=2*Math.sqrt(1+p-s-h);this._w=(d-c)/S,this._x=(f+m)/S,this._y=(g+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const c=Math.min(1,i/s);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,c=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+c*m-f*g,this._y=c*_+d*g+f*h-s*m,this._z=f*_+d*m+s*g-c*h,this._w=d*_-s*h-c*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=c,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*c+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),_=Math.atan2(m,h),p=Math.sin((1-i)*_)/m,y=Math.sin(i*_)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=c*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(e=0,i=0,s=0){ot.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Dv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Dv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*c,this.y=f[1]*i+f[4]*s+f[7]*c,this.z=f[2]*i+f[5]*s+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,c=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*c+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*c+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*c+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,c=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*c-h*s),_=2*(h*i-f*c),p=2*(f*s-d*i);return this.x=i+g*m+d*p-h*_,this.y=s+g*_+h*m-f*p,this.z=c+g*p+f*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*c,this.y=f[1]*i+f[5]*s+f[9]*c,this.z=f[2]*i+f[6]*s+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,c=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=c*g-f*h,this.y=f*d-s*g,this.z=s*h-c*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,c=this.z-e.z;return i*i+s*s+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const c=Math.sin(i)*e;return this.x=c*Math.sin(s),this.y=Math.cos(i)*e,this.z=c*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xh=new ot,Dv=new Tl;class ge{constructor(e,i,s,c,f,d,h,g,m){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,c,f,d,h,g,m)}set(e,i,s,c,f,d,h,g,m){const _=this.elements;return _[0]=e,_[1]=c,_[2]=h,_[3]=i,_[4]=f,_[5]=g,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,c=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],_=s[4],p=s[7],y=s[2],S=s[5],E=s[8],A=c[0],M=c[3],x=c[6],L=c[1],R=c[4],w=c[7],F=c[2],P=c[5],I=c[8];return f[0]=d*A+h*L+g*F,f[3]=d*M+h*R+g*P,f[6]=d*x+h*w+g*I,f[1]=m*A+_*L+p*F,f[4]=m*M+_*R+p*P,f[7]=m*x+_*w+p*I,f[2]=y*A+S*L+E*F,f[5]=y*M+S*R+E*P,f[8]=y*x+S*w+E*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8];return i*d*_-i*h*m-s*f*_+s*h*g+c*f*m-c*d*g}invert(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8],p=_*d-h*m,y=h*g-_*f,S=m*f-d*g,E=i*p+s*y+c*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=p*A,e[1]=(c*m-_*s)*A,e[2]=(h*s-c*d)*A,e[3]=y*A,e[4]=(_*i-c*g)*A,e[5]=(c*f-h*i)*A,e[6]=S*A,e[7]=(s*g-m*i)*A,e[8]=(d*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,c,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-c*m,c*g,-c*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(yh.makeScale(e,i)),this}rotate(e){return this.premultiply(yh.makeRotation(-e)),this}translate(e,i){return this.premultiply(yh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let c=0;c<9;c++)if(i[c]!==s[c])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new ge;function Yx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function vl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function UT(){const o=vl("canvas");return o.style.display="block",o}const Uv={};function xl(o){o in Uv||(Uv[o]=!0,console.warn(o))}function NT(o,e,i){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const Nv=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lv=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LT(){const o={enabled:!0,workingColorSpace:so,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(c.r=Sa(c.r),c.g=Sa(c.g),c.b=Sa(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(c.r=no(c.r),c.g=no(c.g),c.b=no(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===rr?Ru:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return xl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return xl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[so]:{primaries:e,whitePoint:s,transfer:Ru,toXYZ:Nv,fromXYZ:Lv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:je,toXYZ:Nv,fromXYZ:Lv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Oe=LT();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hs;class OT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Hs===void 0&&(Hs=vl("canvas")),Hs.width=e.width,Hs.height=e.height;const c=Hs.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),s=Hs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=vl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const c=s.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zT=0;class $p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=El(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(Sh(c[d].image)):f.push(Sh(c[d]))}else f=Sh(c);s.url=f}return i||(e.images[this.uuid]=s),s}}function Sh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?OT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let PT=0;const Mh=new ot;class zn extends lo{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Yr,c=Yr,f=Ni,d=Wr,h=Li,g=Ma,m=zn.DEFAULT_ANISOTROPY,_=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=El(),this.name="",this.source=new $p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}c&&s&&c.isVector2&&s.isVector2||c&&s&&c.isVector3&&s.isVector3||c&&s&&c.isMatrix3&&s.isMatrix3?c.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hl:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hl:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Bx;zn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,i=0,s=0,c=1){tn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,c){return this.x=e,this.y=i,this.z=s,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*c+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*c+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*c+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,c,f;const g=e.elements,m=g[0],_=g[4],p=g[8],y=g[1],S=g[5],E=g[9],A=g[2],M=g[6],x=g[10];if(Math.abs(_-y)<.01&&Math.abs(p-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+y)<.1&&Math.abs(p+A)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const R=(m+1)/2,w=(S+1)/2,F=(x+1)/2,P=(_+y)/4,I=(p+A)/4,Y=(E+M)/4;return R>w&&R>F?R<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(R),c=P/s,f=I/s):w>F?w<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(w),s=P/c,f=Y/c):F<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(F),s=I/f,c=Y/f),this.set(s,c,f,i),this}let L=Math.sqrt((M-E)*(M-E)+(p-A)*(p-A)+(y-_)*(y-_));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(p-A)/L,this.z=(y-_)/L,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class IT extends lo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i);const c={width:e,height:i,depth:s.depth},f=new zn(c);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=s,this.textures[c].isArrayTexture=this.textures[c].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new $p(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends IT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Wx extends zn{constructor(e=null,i=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:c},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BT extends zn{constructor(e=null,i=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:c},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Jc.copy(s.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),$c.subVectors(this.max,rl),Gs.subVectors(e.a,rl),Vs.subVectors(e.b,rl),ks.subVectors(e.c,rl),Ja.subVectors(Vs,Gs),$a.subVectors(ks,Vs),Pr.subVectors(Gs,ks);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Pr.z,Pr.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Pr.z,0,-Pr.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Pr.y,Pr.x,0];return!Eh(i,Gs,Vs,ks,$c)||(i=[1,0,0,0,1,0,0,0,1],!Eh(i,Gs,Vs,ks,$c))?!1:(tu.crossVectors(Ja,$a),i=[tu.x,tu.y,tu.z],Eh(i,Gs,Vs,ks,$c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ai=new ot,Jc=new bl,Gs=new ot,Vs=new ot,ks=new ot,Ja=new ot,$a=new ot,Pr=new ot,rl=new ot,$c=new ot,tu=new ot,Ir=new ot;function Eh(o,e,i,s,c){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=c.x*Math.abs(Ir.x)+c.y*Math.abs(Ir.y)+c.z*Math.abs(Ir.z),g=e.dot(Ir),m=i.dot(Ir),_=s.dot(Ir);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>h)return!1}return!0}const FT=new bl,sl=new ot,Th=new ot;class tm{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):FT.setFromPoints(e).getCenter(s);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);const i=sl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),c=(s-this.radius)*.5;this.center.addScaledVector(sl,c/s),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(Th)),this.expandByPoint(sl.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ma=new ot,bh=new ot,eu=new ot,tr=new ot,Ah=new ot,nu=new ot,Rh=new ot;class HT{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,s,c){bh.copy(e).add(i).multiplyScalar(.5),eu.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(bh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(eu),h=tr.dot(this.direction),g=-tr.dot(eu),m=tr.lengthSq(),_=Math.abs(1-d*d);let p,y,S,E;if(_>0)if(p=d*g-h,y=d*h-g,E=f*_,p>=0)if(y>=-E)if(y<=E){const A=1/_;p*=A,y*=A,S=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y<=-E?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m):y<=E?(p=0,y=Math.min(Math.max(-f,-g),f),S=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(bh).addScaledVector(eu,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),c=ma.dot(ma)-s*s,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,c,f,d,h,g;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,c=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,c=(e.min.x-y.x)*m),_>=0?(f=(e.min.y-y.y)*_,d=(e.max.y-y.y)*_):(f=(e.max.y-y.y)*_,d=(e.min.y-y.y)*_),s>d||f>c||((f>s||isNaN(s))&&(s=f),(d<c||isNaN(c))&&(c=d),p>=0?(h=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(h=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||h>c)||((h>s||s!==s)&&(s=h),(g<c||c!==c)&&(c=g),c<0)?null:this.at(s>=0?s:c,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,s,c,f){Ah.subVectors(i,e),nu.subVectors(s,e),Rh.crossVectors(Ah,nu);let d=this.direction.dot(Rh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const g=h*this.direction.dot(nu.crossVectors(tr,nu));if(g<0)return null;const m=h*this.direction.dot(Ah.cross(tr));if(m<0||g+m>d)return null;const _=-h*tr.dot(Rh);return _<0?null:this.at(_/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n{constructor(e,i,s,c,f,d,h,g,m,_,p,y,S,E,A,M){_n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,c,f,d,h,g,m,_,p,y,S,E,A,M)}set(e,i,s,c,f,d,h,g,m,_,p,y,S,E,A,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=c,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=m,x[6]=_,x[10]=p,x[14]=y,x[3]=S,x[7]=E,x[11]=A,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,c=1/Xs.setFromMatrixColumn(e,0).length(),f=1/Xs.setFromMatrixColumn(e,1).length(),d=1/Xs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*c,i[1]=s[1]*c,i[2]=s[2]*c,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,c=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(c),m=Math.sin(c),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=d*_,S=d*p,E=h*_,A=h*p;i[0]=g*_,i[4]=-g*p,i[8]=m,i[1]=S+E*m,i[5]=y-A*m,i[9]=-h*g,i[2]=A-y*m,i[6]=E+S*m,i[10]=d*g}else if(e.order==="YXZ"){const y=g*_,S=g*p,E=m*_,A=m*p;i[0]=y+A*h,i[4]=E*h-S,i[8]=d*m,i[1]=d*p,i[5]=d*_,i[9]=-h,i[2]=S*h-E,i[6]=A+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*_,S=g*p,E=m*_,A=m*p;i[0]=y-A*h,i[4]=-d*p,i[8]=E+S*h,i[1]=S+E*h,i[5]=d*_,i[9]=A-y*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*_,S=d*p,E=h*_,A=h*p;i[0]=g*_,i[4]=E*m-S,i[8]=y*m+A,i[1]=g*p,i[5]=A*m+y,i[9]=S*m-E,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,S=d*m,E=h*g,A=h*m;i[0]=g*_,i[4]=A-y*p,i[8]=E*p+S,i[1]=p,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=S*p+E,i[10]=y-A*p}else if(e.order==="XZY"){const y=d*g,S=d*m,E=h*g,A=h*m;i[0]=g*_,i[4]=-p,i[8]=m*_,i[1]=y*p+A,i[5]=d*_,i[9]=S*p-E,i[2]=E*p-S,i[6]=h*_,i[10]=A*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GT,e,VT)}lookAt(e,i,s){const c=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),er.crossVectors(s,ai),er.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),er.crossVectors(s,ai)),er.normalize(),iu.crossVectors(ai,er),c[0]=er.x,c[4]=iu.x,c[8]=ai.x,c[1]=er.y,c[5]=iu.y,c[9]=ai.y,c[2]=er.z,c[6]=iu.z,c[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,c=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],_=s[1],p=s[5],y=s[9],S=s[13],E=s[2],A=s[6],M=s[10],x=s[14],L=s[3],R=s[7],w=s[11],F=s[15],P=c[0],I=c[4],Y=c[8],U=c[12],D=c[1],G=c[5],nt=c[9],lt=c[13],ct=c[2],rt=c[6],k=c[10],ut=c[14],Z=c[3],mt=c[7],X=c[11],pt=c[15];return f[0]=d*P+h*D+g*ct+m*Z,f[4]=d*I+h*G+g*rt+m*mt,f[8]=d*Y+h*nt+g*k+m*X,f[12]=d*U+h*lt+g*ut+m*pt,f[1]=_*P+p*D+y*ct+S*Z,f[5]=_*I+p*G+y*rt+S*mt,f[9]=_*Y+p*nt+y*k+S*X,f[13]=_*U+p*lt+y*ut+S*pt,f[2]=E*P+A*D+M*ct+x*Z,f[6]=E*I+A*G+M*rt+x*mt,f[10]=E*Y+A*nt+M*k+x*X,f[14]=E*U+A*lt+M*ut+x*pt,f[3]=L*P+R*D+w*ct+F*Z,f[7]=L*I+R*G+w*rt+F*mt,f[11]=L*Y+R*nt+w*k+F*X,f[15]=L*U+R*lt+w*ut+F*pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],c=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],_=e[2],p=e[6],y=e[10],S=e[14],E=e[3],A=e[7],M=e[11],x=e[15];return E*(+f*g*p-c*m*p-f*h*y+s*m*y+c*h*S-s*g*S)+A*(+i*g*S-i*m*y+f*d*y-c*d*S+c*m*_-f*g*_)+M*(+i*m*p-i*h*S-f*d*p+s*d*S+f*h*_-s*m*_)+x*(-c*h*_-i*g*p+i*h*y+c*d*p-s*d*y+s*g*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8],p=e[9],y=e[10],S=e[11],E=e[12],A=e[13],M=e[14],x=e[15],L=p*M*m-A*y*m+A*g*S-h*M*S-p*g*x+h*y*x,R=E*y*m-_*M*m-E*g*S+d*M*S+_*g*x-d*y*x,w=_*A*m-E*p*m+E*h*S-d*A*S-_*h*x+d*p*x,F=E*p*g-_*A*g-E*h*y+d*A*y+_*h*M-d*p*M,P=i*L+s*R+c*w+f*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=L*I,e[1]=(A*y*f-p*M*f-A*c*S+s*M*S+p*c*x-s*y*x)*I,e[2]=(h*M*f-A*g*f+A*c*m-s*M*m-h*c*x+s*g*x)*I,e[3]=(p*g*f-h*y*f-p*c*m+s*y*m+h*c*S-s*g*S)*I,e[4]=R*I,e[5]=(_*M*f-E*y*f+E*c*S-i*M*S-_*c*x+i*y*x)*I,e[6]=(E*g*f-d*M*f-E*c*m+i*M*m+d*c*x-i*g*x)*I,e[7]=(d*y*f-_*g*f+_*c*m-i*y*m-d*c*S+i*g*S)*I,e[8]=w*I,e[9]=(E*p*f-_*A*f-E*s*S+i*A*S+_*s*x-i*p*x)*I,e[10]=(d*A*f-E*h*f+E*s*m-i*A*m-d*s*x+i*h*x)*I,e[11]=(_*h*f-d*p*f-_*s*m+i*p*m+d*s*S-i*h*S)*I,e[12]=F*I,e[13]=(_*A*c-E*p*c+E*s*y-i*A*y-_*s*M+i*p*M)*I,e[14]=(E*h*c-d*A*c-E*s*g+i*A*g+d*s*M-i*h*M)*I,e[15]=(d*p*c-_*h*c+_*s*g-i*p*g-d*s*y+i*h*y)*I,this}scale(e){const i=this.elements,s=e.x,c=e.y,f=e.z;return i[0]*=s,i[4]*=c,i[8]*=f,i[1]*=s,i[5]*=c,i[9]*=f,i[2]*=s,i[6]*=c,i[10]*=f,i[3]*=s,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,c))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),c=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-c*g,m*g+c*h,0,m*h+c*g,_*h+s,_*g-c*d,0,m*g-c*h,_*g+c*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,c,f,d){return this.set(1,s,f,0,e,1,d,0,i,c,1,0,0,0,0,1),this}compose(e,i,s){const c=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,_=d+d,p=h+h,y=f*m,S=f*_,E=f*p,A=d*_,M=d*p,x=h*p,L=g*m,R=g*_,w=g*p,F=s.x,P=s.y,I=s.z;return c[0]=(1-(A+x))*F,c[1]=(S+w)*F,c[2]=(E-R)*F,c[3]=0,c[4]=(S-w)*P,c[5]=(1-(y+x))*P,c[6]=(M+L)*P,c[7]=0,c[8]=(E+R)*I,c[9]=(M-L)*I,c[10]=(1-(y+A))*I,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,s){const c=this.elements;let f=Xs.set(c[0],c[1],c[2]).length();const d=Xs.set(c[4],c[5],c[6]).length(),h=Xs.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ri.copy(this);const m=1/f,_=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=_,Ri.elements[5]*=_,Ri.elements[6]*=_,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,i.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,c,f,d,h=Zi,g=!1){const m=this.elements,_=2*f/(i-e),p=2*f/(s-c),y=(i+e)/(i-e),S=(s+c)/(s-c);let E,A;if(g)E=f/(d-f),A=d*f/(d-f);else if(h===Zi)E=-(d+f)/(d-f),A=-2*d*f/(d-f);else if(h===Cu)E=-d/(d-f),A=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,c,f,d,h=Zi,g=!1){const m=this.elements,_=2/(i-e),p=2/(s-c),y=-(i+e)/(i-e),S=-(s+c)/(s-c);let E,A;if(g)E=1/(d-f),A=d/(d-f);else if(h===Zi)E=-2/(d-f),A=-(d+f)/(d-f);else if(h===Cu)E=-1/(d-f),A=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let c=0;c<16;c++)if(i[c]!==s[c])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Xs=new ot,Ri=new _n,GT=new ot(0,0,0),VT=new ot(1,1,1),er=new ot,iu=new ot,ai=new ot,Ov=new _n,zv=new Tl;class Ea{constructor(e=0,i=0,s=0,c=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,c=this._order){return this._x=e,this._y=i,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],g=c[1],m=c[5],_=c[9],p=c[2],y=c[6],S=c[10];switch(i){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Ov.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ov,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return zv.setFromEuler(this),this.setFromQuaternion(zv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class Zx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kT=0;const Pv=new ot,qs=new Tl,ga=new _n,au=new ot,ol=new ot,XT=new ot,qT=new Tl,Iv=new ot(1,0,0),Bv=new ot(0,1,0),Fv=new ot(0,0,1),Hv={type:"added"},jT={type:"removed"},js={type:"childadded",child:null},Ch={type:"childremoved",child:null};class oi extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=El(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new ot,i=new Ea,s=new Tl,c=new ot(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new _n},normalMatrix:{value:new ge}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Iv,e)}rotateY(e){return this.rotateOnAxis(Bv,e)}rotateZ(e){return this.rotateOnAxis(Fv,e)}translateOnAxis(e,i){return Pv.copy(e).applyQuaternion(this.quaternion),this.position.add(Pv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Iv,e)}translateY(e){return this.translateOnAxis(Bv,e)}translateZ(e){return this.translateOnAxis(Fv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?au.copy(e):au.set(e,i,s);const c=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(ol,au,this.up):ga.lookAt(au,ol,this.up),this.quaternion.setFromRotationMatrix(ga),c&&(ga.extractRotation(c.matrixWorld),qs.setFromRotationMatrix(ga),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hv),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(jT),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hv),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,c=this.children.length;s<c;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,XT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,qT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];c.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),_=d(e.images),p=d(e.shapes),y=d(e.skeletons),S=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=c,s;function d(h){const g=[];for(const m in h){const _=h[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const c=e.children[s];this.add(c.clone())}return this}}oi.DEFAULT_UP=new ot(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new ot,_a=new ot,wh=new ot,va=new ot,Ys=new ot,Ws=new ot,Gv=new ot,Dh=new ot,Uh=new ot,Nh=new ot,Lh=new tn,Oh=new tn,zh=new tn;class Ui{constructor(e=new ot,i=new ot,s=new ot){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,c){c.subVectors(s,i),Ci.subVectors(e,i),c.cross(Ci);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,s,c,f){Ci.subVectors(c,i),_a.subVectors(s,i),wh.subVectors(e,i);const d=Ci.dot(Ci),h=Ci.dot(_a),g=Ci.dot(wh),m=_a.dot(_a),_=_a.dot(wh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,S=(m*g-h*_)*y,E=(d*_-h*g)*y;return f.set(1-S-E,E,S)}static containsPoint(e,i,s,c){return this.getBarycoord(e,i,s,c,va)===null?!1:va.x>=0&&va.y>=0&&va.x+va.y<=1}static getInterpolation(e,i,s,c,f,d,h,g){return this.getBarycoord(e,i,s,c,va)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,va.x),g.addScaledVector(d,va.y),g.addScaledVector(h,va.z),g)}static getInterpolatedAttribute(e,i,s,c,f,d){return Lh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Lh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,s),zh.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(Lh,f.x),d.addScaledVector(Oh,f.y),d.addScaledVector(zh,f.z),d}static isFrontFacing(e,i,s,c){return Ci.subVectors(s,i),_a.subVectors(e,i),Ci.cross(_a).dot(c)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,c){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,s,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Ci.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,c,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,c,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,c=this.b,f=this.c;let d,h;Ys.subVectors(c,s),Ws.subVectors(f,s),Dh.subVectors(e,s);const g=Ys.dot(Dh),m=Ws.dot(Dh);if(g<=0&&m<=0)return i.copy(s);Uh.subVectors(e,c);const _=Ys.dot(Uh),p=Ws.dot(Uh);if(_>=0&&p<=_)return i.copy(c);const y=g*p-_*m;if(y<=0&&g>=0&&_<=0)return d=g/(g-_),i.copy(s).addScaledVector(Ys,d);Nh.subVectors(e,f);const S=Ys.dot(Nh),E=Ws.dot(Nh);if(E>=0&&S<=E)return i.copy(f);const A=S*m-g*E;if(A<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(s).addScaledVector(Ws,h);const M=_*E-S*p;if(M<=0&&p-_>=0&&S-E>=0)return Gv.subVectors(f,c),h=(p-_)/(p-_+(S-E)),i.copy(c).addScaledVector(Gv,h);const x=1/(M+A+y);return d=A*x,h=y*x,i.copy(s).addScaledVector(Ys,d).addScaledVector(Ws,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},ru={h:0,s:0,l:0};function Ph(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,c=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,c),this}setHSL(e,i,s,c=Oe.workingColorSpace){if(e=DT(e,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Ph(d,f,e+1/3),this.g=Ph(d,f,e),this.b=Ph(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,c),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=Kx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Oe.workingToColorSpace(On.copy(this),e),Math.round(Ce(On.r*255,0,255))*65536+Math.round(Ce(On.g*255,0,255))*256+Math.round(Ce(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),i);const s=On.r,c=On.g,f=On.b,d=Math.max(s,c,f),h=Math.min(s,c,f);let g,m;const _=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:g=(c-f)/p+(c<f?6:0);break;case c:g=(f-s)/p+2;break;case f:g=(s-c)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Oe.workingToColorSpace(On.copy(this),e);const i=On.r,s=On.g,c=On.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(ru);const s=vh(nr.h,ru.h,i),c=vh(nr.s,ru.s,i),f=vh(nr.l,ru.l,i);return this.setHSL(s,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*c,this.g=f[1]*i+f[4]*s+f[7]*c,this.b=f[2]*i+f[5]*s+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ye;Ye.NAMES=Kx;let YT=0;class Lu extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=El(),this.name="",this.type="Material",this.blending=eo,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=$h,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Jh&&(s.blendSrc=this.blendSrc),this.blendDst!==$h&&(s.blendDst=this.blendDst),this.blendEquation!==qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=c(e.textures),d=c(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const c=i.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qx extends Lu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=Ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ot,su=new He;let WT=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Cv,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[s+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)su.fromBufferAttribute(this,i),su.applyMatrix3(e),this.setXY(i,su.x,su.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=al(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=al(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=al(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=al(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=al(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,c){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),c=Yn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=c,this}setXYZW(e,i,s,c,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),c=Yn(c,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cv&&(e.usage=this.usage),e}}class Jx extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class $x extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Zr extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let ZT=0;const vi=new _n,Ih=new oi,Zs=new ot,ri=new bl,ll=new bl,En=new ot;class Jr extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=El(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yx(e)?$x:Jx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ge().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,i,s){return vi.makeTranslation(e,i,s),this.applyMatrix4(vi),this}scale(e,i,s){return vi.makeScale(e,i,s),this.applyMatrix4(vi),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(e.length,i.count);for(let c=0;c<s;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,c=i.length;s<c;s++){const f=i[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,ll.min),ri.expandByPoint(En),En.addVectors(ri.max,ll.max),ri.expandByPoint(En)):(ri.expandByPoint(ll.min),ri.expandByPoint(ll.max))}ri.getCenter(s);let c=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),c=Math.max(c,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)En.fromBufferAttribute(h,m),g&&(Zs.fromBufferAttribute(e,m),En.add(Zs)),c=Math.max(c,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let Y=0;Y<s.count;Y++)h[Y]=new ot,g[Y]=new ot;const m=new ot,_=new ot,p=new ot,y=new He,S=new He,E=new He,A=new ot,M=new ot;function x(Y,U,D){m.fromBufferAttribute(s,Y),_.fromBufferAttribute(s,U),p.fromBufferAttribute(s,D),y.fromBufferAttribute(f,Y),S.fromBufferAttribute(f,U),E.fromBufferAttribute(f,D),_.sub(m),p.sub(m),S.sub(y),E.sub(y);const G=1/(S.x*E.y-E.x*S.y);isFinite(G)&&(A.copy(_).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(G),M.copy(p).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(G),h[Y].add(A),h[U].add(A),h[D].add(A),g[Y].add(M),g[U].add(M),g[D].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let Y=0,U=L.length;Y<U;++Y){const D=L[Y],G=D.start,nt=D.count;for(let lt=G,ct=G+nt;lt<ct;lt+=3)x(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const R=new ot,w=new ot,F=new ot,P=new ot;function I(Y){F.fromBufferAttribute(c,Y),P.copy(F);const U=h[Y];R.copy(U),R.sub(F.multiplyScalar(F.dot(U))).normalize(),w.crossVectors(P,U);const G=w.dot(g[Y])<0?-1:1;d.setXYZW(Y,R.x,R.y,R.z,G)}for(let Y=0,U=L.length;Y<U;++Y){const D=L[Y],G=D.start,nt=D.count;for(let lt=G,ct=G+nt;lt<ct;lt+=3)I(e.getX(lt+0)),I(e.getX(lt+1)),I(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const c=new ot,f=new ot,d=new ot,h=new ot,g=new ot,m=new ot,_=new ot,p=new ot;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),A=e.getX(y+1),M=e.getX(y+2);c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),_.subVectors(d,f),p.subVectors(c,f),_.cross(p),h.fromBufferAttribute(s,E),g.fromBufferAttribute(s,A),m.fromBufferAttribute(s,M),h.add(_),g.add(_),m.add(_),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(A,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)c.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),_.subVectors(d,f),p.subVectors(c,f),_.cross(p),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,_=h.itemSize,p=h.normalized,y=new m.constructor(g.length*_);let S=0,E=0;for(let A=0,M=g.length;A<M;A++){h.isInterleavedBufferAttribute?S=g[A]*h.data.stride+h.offset:S=g[A]*_;for(let x=0;x<_;x++)y[E++]=m[S++]}return new Ki(y,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Jr,s=this.index.array,c=this.attributes;for(const h in c){const g=c[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const y=m[_],S=e(y,s);g.push(S)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const c={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];_.push(S.toJSON(e.data))}_.length>0&&(c[g]=_,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const c=e.attributes;for(const m in c){const _=c[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],p=f[m];for(let y=0,S=p.length;y<S;y++)_.push(p[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vv=new _n,Br=new HT,ou=new tm,kv=new ot,lu=new ot,cu=new ot,uu=new ot,Bh=new ot,fu=new ot,Xv=new ot,du=new ot;class Oi extends oi{constructor(e=new Jr,i=new Qx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const c=i[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){fu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const _=h[g],p=f[g];_!==0&&(Bh.fromBufferAttribute(p,e),d?fu.addScaledVector(Bh,_):fu.addScaledVector(Bh.sub(i),_))}i.add(fu)}return i}raycast(e,i){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ou.copy(s.boundingSphere),ou.applyMatrix4(f),Br.copy(e.ray).recast(e.near),!(ou.containsPoint(Br.origin)===!1&&(Br.intersectSphere(ou,kv)===null||Br.origin.distanceToSquared(kv)>(e.far-e.near)**2))&&(Vv.copy(f).invert(),Br.copy(e.ray).applyMatrix4(Vv),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Br)))}_computeIntersections(e,i,s){let c;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,y=f.groups,S=f.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=d[M.materialIndex],L=Math.max(M.start,S.start),R=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let w=L,F=R;w<F;w+=3){const P=h.getX(w),I=h.getX(w+1),Y=h.getX(w+2);c=hu(this,x,e,s,m,_,p,P,I,Y),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=M.materialIndex,i.push(c))}}else{const E=Math.max(0,S.start),A=Math.min(h.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const L=h.getX(M),R=h.getX(M+1),w=h.getX(M+2);c=hu(this,d,e,s,m,_,p,L,R,w),c&&(c.faceIndex=Math.floor(M/3),i.push(c))}}else if(g!==void 0)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=d[M.materialIndex],L=Math.max(M.start,S.start),R=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let w=L,F=R;w<F;w+=3){const P=w,I=w+1,Y=w+2;c=hu(this,x,e,s,m,_,p,P,I,Y),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=M.materialIndex,i.push(c))}}else{const E=Math.max(0,S.start),A=Math.min(g.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const L=M,R=M+1,w=M+2;c=hu(this,d,e,s,m,_,p,L,R,w),c&&(c.faceIndex=Math.floor(M/3),i.push(c))}}}}function KT(o,e,i,s,c,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,c,!0,h):g=s.intersectTriangle(c,f,d,e.side===ur,h),g===null)return null;du.copy(h),du.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(du);return m<i.near||m>i.far?null:{distance:m,point:du.clone(),object:o}}function hu(o,e,i,s,c,f,d,h,g,m){o.getVertexPosition(h,lu),o.getVertexPosition(g,cu),o.getVertexPosition(m,uu);const _=KT(o,e,i,s,lu,cu,uu,Xv);if(_){const p=new ot;Ui.getBarycoord(Xv,lu,cu,uu,p),c&&(_.uv=Ui.getInterpolatedAttribute(c,h,g,m,p,new He)),f&&(_.uv1=Ui.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(_.normal=Ui.getInterpolatedAttribute(d,h,g,m,p,new ot),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new ot,materialIndex:0};Ui.getNormal(lu,cu,uu,y.normal),_.face=y,_.barycoord=p}return _}class Al extends Jr{constructor(e=1,i=1,s=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],_=[],p=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,d,f,0),E("z","y","x",1,-1,s,i,-e,d,f,1),E("x","z","y",1,1,e,s,i,c,d,2),E("x","z","y",1,-1,e,s,-i,c,d,3),E("x","y","z",1,-1,e,i,s,c,f,4),E("x","y","z",-1,-1,e,i,-s,c,f,5),this.setIndex(g),this.setAttribute("position",new Zr(m,3)),this.setAttribute("normal",new Zr(_,3)),this.setAttribute("uv",new Zr(p,2));function E(A,M,x,L,R,w,F,P,I,Y,U){const D=w/I,G=F/Y,nt=w/2,lt=F/2,ct=P/2,rt=I+1,k=Y+1;let ut=0,Z=0;const mt=new ot;for(let X=0;X<k;X++){const pt=X*G-lt;for(let bt=0;bt<rt;bt++){const le=bt*D-nt;mt[A]=le*L,mt[M]=pt*R,mt[x]=ct,m.push(mt.x,mt.y,mt.z),mt[A]=0,mt[M]=0,mt[x]=P>0?1:-1,_.push(mt.x,mt.y,mt.z),p.push(bt/I),p.push(1-X/Y),ut+=1}}for(let X=0;X<Y;X++)for(let pt=0;pt<I;pt++){const bt=y+pt+rt*X,le=y+pt+rt*(X+1),O=y+(pt+1)+rt*(X+1),ft=y+(pt+1)+rt*X;g.push(bt,le,ft),g.push(le,O,ft),Z+=6}h.addGroup(S,Z,U),S+=Z,y+=ut}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const c=o[i][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=c.clone():Array.isArray(c)?e[i][s]=c.slice():e[i][s]=c}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=oo(o[i]);for(const c in s)e[c]=s[c]}return e}function QT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ty(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const JT={clone:oo,merge:Gn};var $T=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Lu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$T,this.fragmentShader=tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=QT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?i.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[c]={type:"m4",value:d.toArray()}:i.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Ou extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new ot,qv=new He,jv=new He;class Di extends Ou{constructor(e=50,i=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_h*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(_h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,qv,jv),i.subVectors(jv,qv)}setViewOffset(e,i,s,c,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(_h*.5*this.fov)/this.zoom,s=2*i,c=this.aspect*s,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*c/g,i-=d.offsetY*s/m,c*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Ks=-90,Qs=1;class eb extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Di(Ks,Qs,e,i);c.layers=this.layers,this.add(c);const f=new Di(Ks,Qs,e,i);f.layers=this.layers,this.add(f);const d=new Di(Ks,Qs,e,i);d.layers=this.layers,this.add(d);const h=new Di(Ks,Qs,e,i);h.layers=this.layers,this.add(h);const g=new Di(Ks,Qs,e,i);g.layers=this.layers,this.add(g);const m=new Di(Ks,Qs,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,c,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Cu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,_]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,c),e.render(i,f),e.setRenderTarget(s,1,c),e.render(i,d),e.setRenderTarget(s,2,c),e.render(i,h),e.setRenderTarget(s,3,c),e.render(i,g),e.setRenderTarget(s,4,c),e.render(i,m),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,c),e.render(i,_),e.setRenderTarget(p,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ey extends zn{constructor(e=[],i=ao,s,c,f,d,h,g,m,_){super(e,i,s,c,f,d,h,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nb extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},c=[s,s,s,s,s,s];this.texture=new ey(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new Al(5,5,5),f=new Qi({name:"CubemapFromEquirect",uniforms:oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=i;const d=new Oi(c,f),h=i.minFilter;return i.minFilter===Wr&&(i.minFilter=Ni),new eb(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,c=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,c);e.setRenderTarget(f)}}class pu extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ib={type:"move"};class Fh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let c=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),x=this._getHandJoint(m,A);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=_.position.distanceTo(p.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(c=i.getPose(e.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ib)))}return h!==null&&(h.visible=c!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new pu;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class ny extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class ab extends zn{constructor(e=null,i=1,s=1,c,f,d,h,g,m=si,_=si,p,y){super(null,d,h,g,m,_,c,f,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hh=new ot,rb=new ot,sb=new ge;class Vr{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,c){return this.normal.set(e,i,s),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const c=Hh.subVectors(s,i).cross(rb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Hh),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||sb.getNormalMatrix(e),c=this.coplanarPoint(Hh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new tm,ob=new He(.5,.5),mu=new ot;class iy{constructor(e=new Vr,i=new Vr,s=new Vr,c=new Vr,f=new Vr,d=new Vr){this.planes=[e,i,s,c,f,d]}set(e,i,s,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const c=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],_=f[4],p=f[5],y=f[6],S=f[7],E=f[8],A=f[9],M=f[10],x=f[11],L=f[12],R=f[13],w=f[14],F=f[15];if(c[0].setComponents(m-d,S-_,x-E,F-L).normalize(),c[1].setComponents(m+d,S+_,x+E,F+L).normalize(),c[2].setComponents(m+h,S+p,x+A,F+R).normalize(),c[3].setComponents(m-h,S-p,x-A,F-R).normalize(),s)c[4].setComponents(g,y,M,w).normalize(),c[5].setComponents(m-g,S-y,x-M,F-w).normalize();else if(c[4].setComponents(m-g,S-y,x-M,F-w).normalize(),i===Zi)c[5].setComponents(m+g,S+y,x+M,F+w).normalize();else if(i===Cu)c[5].setComponents(g,y,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);const i=ob.distanceTo(e.center);return Fr.radius=.7071067811865476+i,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const i=this.planes,s=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const c=i[s];if(mu.x=c.normal.x>0?e.max.x:e.min.x,mu.y=c.normal.y>0?e.max.y:e.min.y,mu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(mu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ay extends zn{constructor(e,i,s=Kr,c,f,d,h=si,g=si,m,_=gl,p=1){if(_!==gl&&_!==_l)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,c,f,d,h,g,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ry extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class co extends Jr{constructor(e=1,i=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:c};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(c),m=h+1,_=g+1,p=e/h,y=i/g,S=[],E=[],A=[],M=[];for(let x=0;x<_;x++){const L=x*y-d;for(let R=0;R<m;R++){const w=R*p-f;E.push(w,-L,0),A.push(0,0,1),M.push(R/h),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let L=0;L<h;L++){const R=L+m*x,w=L+m*(x+1),F=L+1+m*(x+1),P=L+1+m*x;S.push(R,w,P),S.push(w,F,P)}this.setIndex(S),this.setAttribute("position",new Zr(E,3)),this.setAttribute("normal",new Zr(A,3)),this.setAttribute("uv",new Zr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.widthSegments,e.heightSegments)}}class lb extends Lu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cb extends Lu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class ub{constructor(e,i,s){const c=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(_){h++,f===!1&&c.onStart!==void 0&&c.onStart(_,d,h),f=!0},this.itemEnd=function(_){d++,c.onProgress!==void 0&&c.onProgress(_,d,h),d===h&&(f=!1,c.onLoad!==void 0&&c.onLoad())},this.itemError=function(_){c.onError!==void 0&&c.onError(_)},this.resolveURL=function(_){return g?g(_):_},this.setURLModifier=function(_){return g=_,this},this.addHandler=function(_,p){return m.push(_,p),this},this.removeHandler=function(_){const p=m.indexOf(_);return p!==-1&&m.splice(p,2),this},this.getHandler=function(_){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],E=m[p+1];if(S.global&&(S.lastIndex=0),S.test(_))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fb=new ub;class em{constructor(e){this.manager=e!==void 0?e:fb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(c,f){s.load(e,c,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}em.DEFAULT_MATERIAL_NAME="__DEFAULT";const Js=new WeakMap;class db extends em{constructor(e){super(e)}load(e,i,s,c){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Gh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let p=Js.get(d);p===void 0&&(p=[],Js.set(d,p)),p.push({onLoad:i,onError:c})}return d}const h=vl("img");function g(){_(),i&&i(this);const p=Js.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}Js.delete(this),f.manager.itemEnd(e)}function m(p){_(),c&&c(p),Gh.remove(`image:${e}`);const y=Js.get(this)||[];for(let S=0;S<y.length;S++){const E=y[S];E.onError&&E.onError(p)}Js.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function _(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Gh.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class sy extends em{constructor(e){super(e)}load(e,i,s,c){const f=new zn,d=new db(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,c),f}}class hb extends Ou{constructor(e=-1,i=1,s=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=c+i,g=c-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,g=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class pb extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Yv(o,e,i,s){const c=mb(s);switch(i){case kx:return o*e;case Zp:return o*e/c.components*c.byteLength;case Kp:return o*e/c.components*c.byteLength;case qx:return o*e*2/c.components*c.byteLength;case Qp:return o*e*2/c.components*c.byteLength;case Xx:return o*e*3/c.components*c.byteLength;case Li:return o*e*4/c.components*c.byteLength;case Jp:return o*e*4/c.components*c.byteLength;case xu:case yu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Su:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case up:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function mb(o){switch(o){case Ma:case Fx:return{byteLength:1,components:1};case pl:case Hx:case Ml:return{byteLength:2,components:1};case Yp:case Wp:return{byteLength:2,components:4};case Kr:case jp:case ya:return{byteLength:4,components:1};case Gx:case Vx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);function oy(){let o=null,e=!1,i=null,s=null;function c(f,d){i(f,d),s=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function gb(o){const e=new WeakMap;function i(h,g){const m=h.array,_=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,_),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const _=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<p.length;S++){const E=p[y],A=p[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++y,p[y]=A)}p.length=y+1;for(let S=0,E=p.length;S<E;S++){const A=p[S];o.bufferSubData(m,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:c,remove:f,update:d}}var _b=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vb=`#ifdef USE_ALPHAHASH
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
#endif`,xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eb=`#ifdef USE_AOMAP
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
#endif`,Tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bb=`#ifdef USE_BATCHING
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
#endif`,Ab=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Db=`#ifdef USE_IRIDESCENCE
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
#endif`,Ub=`#ifdef USE_BUMPMAP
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hb=`#define PI 3.141592653589793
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
} // validated`,Gb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vb=`vec3 transformedNormal = objectNormal;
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
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zb=`#ifdef USE_ENVMAP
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
#endif`,Kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qb=`#ifdef USE_ENVMAP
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
#endif`,Jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,tA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aA=`#ifdef USE_GRADIENTMAP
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
}`,rA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lA=`uniform bool receiveShadow;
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
#endif`,cA=`#ifdef USE_ENVMAP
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
#endif`,uA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pA=`PhysicalMaterial material;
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
#endif`,mA=`struct PhysicalMaterial {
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
}`,gA=`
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
#endif`,_A=`#if defined( RE_IndirectDiffuse )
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
#endif`,vA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AA=`#if defined( USE_POINTS_UV )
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
#endif`,RA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,UA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NA=`#ifdef USE_MORPHTARGETS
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
#endif`,LA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,FA=`#ifdef USE_NORMALMAP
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
#endif`,HA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e2=`float getShadowMask() {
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
}`,n2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i2=`#ifdef USE_SKINNING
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
#endif`,a2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,s2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u2=`#ifdef USE_TRANSMISSION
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
#endif`,f2=`#ifdef USE_TRANSMISSION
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
#endif`,d2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_2=`uniform sampler2D t2D;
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M2=`#include <common>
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
}`,E2=`#if DEPTH_PACKING == 3200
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
}`,T2=`#define DISTANCE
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
}`,b2=`#define DISTANCE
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
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`uniform float scale;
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
}`,w2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,U2=`uniform vec3 diffuse;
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
}`,N2=`#define LAMBERT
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
}`,L2=`#define LAMBERT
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
}`,O2=`#define MATCAP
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
}`,z2=`#define MATCAP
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
}`,P2=`#define NORMAL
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
}`,I2=`#define NORMAL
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
}`,B2=`#define PHONG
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
}`,F2=`#define PHONG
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
}`,H2=`#define STANDARD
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
}`,G2=`#define STANDARD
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
}`,V2=`#define TOON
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
}`,k2=`#define TOON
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
}`,X2=`uniform float size;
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
}`,q2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,Y2=`uniform vec3 color;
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
}`,W2=`uniform float rotation;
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
}`,Z2=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:_b,alphahash_pars_fragment:vb,alphamap_fragment:xb,alphamap_pars_fragment:yb,alphatest_fragment:Sb,alphatest_pars_fragment:Mb,aomap_fragment:Eb,aomap_pars_fragment:Tb,batching_pars_vertex:bb,batching_vertex:Ab,begin_vertex:Rb,beginnormal_vertex:Cb,bsdfs:wb,iridescence_fragment:Db,bumpmap_pars_fragment:Ub,clipping_planes_fragment:Nb,clipping_planes_pars_fragment:Lb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:zb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:Bb,color_vertex:Fb,common:Hb,cube_uv_reflection_fragment:Gb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:kb,displacementmap_vertex:Xb,emissivemap_fragment:qb,emissivemap_pars_fragment:jb,colorspace_fragment:Yb,colorspace_pars_fragment:Wb,envmap_fragment:Zb,envmap_common_pars_fragment:Kb,envmap_pars_fragment:Qb,envmap_pars_vertex:Jb,envmap_physical_pars_fragment:cA,envmap_vertex:$b,fog_vertex:tA,fog_pars_vertex:eA,fog_fragment:nA,fog_pars_fragment:iA,gradientmap_pars_fragment:aA,lightmap_pars_fragment:rA,lights_lambert_fragment:sA,lights_lambert_pars_fragment:oA,lights_pars_begin:lA,lights_toon_fragment:uA,lights_toon_pars_fragment:fA,lights_phong_fragment:dA,lights_phong_pars_fragment:hA,lights_physical_fragment:pA,lights_physical_pars_fragment:mA,lights_fragment_begin:gA,lights_fragment_maps:_A,lights_fragment_end:vA,logdepthbuf_fragment:xA,logdepthbuf_pars_fragment:yA,logdepthbuf_pars_vertex:SA,logdepthbuf_vertex:MA,map_fragment:EA,map_pars_fragment:TA,map_particle_fragment:bA,map_particle_pars_fragment:AA,metalnessmap_fragment:RA,metalnessmap_pars_fragment:CA,morphinstance_vertex:wA,morphcolor_vertex:DA,morphnormal_vertex:UA,morphtarget_pars_vertex:NA,morphtarget_vertex:LA,normal_fragment_begin:OA,normal_fragment_maps:zA,normal_pars_fragment:PA,normal_pars_vertex:IA,normal_vertex:BA,normalmap_pars_fragment:FA,clearcoat_normal_fragment_begin:HA,clearcoat_normal_fragment_maps:GA,clearcoat_pars_fragment:VA,iridescence_pars_fragment:kA,opaque_fragment:XA,packing:qA,premultiplied_alpha_fragment:jA,project_vertex:YA,dithering_fragment:WA,dithering_pars_fragment:ZA,roughnessmap_fragment:KA,roughnessmap_pars_fragment:QA,shadowmap_pars_fragment:JA,shadowmap_pars_vertex:$A,shadowmap_vertex:t2,shadowmask_pars_fragment:e2,skinbase_vertex:n2,skinning_pars_vertex:i2,skinning_vertex:a2,skinnormal_vertex:r2,specularmap_fragment:s2,specularmap_pars_fragment:o2,tonemapping_fragment:l2,tonemapping_pars_fragment:c2,transmission_fragment:u2,transmission_pars_fragment:f2,uv_pars_fragment:d2,uv_pars_vertex:h2,uv_vertex:p2,worldpos_vertex:m2,background_vert:g2,background_frag:_2,backgroundCube_vert:v2,backgroundCube_frag:x2,cube_vert:y2,cube_frag:S2,depth_vert:M2,depth_frag:E2,distanceRGBA_vert:T2,distanceRGBA_frag:b2,equirect_vert:A2,equirect_frag:R2,linedashed_vert:C2,linedashed_frag:w2,meshbasic_vert:D2,meshbasic_frag:U2,meshlambert_vert:N2,meshlambert_frag:L2,meshmatcap_vert:O2,meshmatcap_frag:z2,meshnormal_vert:P2,meshnormal_frag:I2,meshphong_vert:B2,meshphong_frag:F2,meshphysical_vert:H2,meshphysical_frag:G2,meshtoon_vert:V2,meshtoon_frag:k2,points_vert:X2,points_frag:q2,shadow_vert:j2,shadow_frag:Y2,sprite_vert:W2,sprite_frag:Z2},Ht={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Gn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Gn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Gn([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Gn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Gn([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Gn([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Gn([Ht.common,Ht.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Gn([Ht.lights,Ht.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const gu={r:0,b:0,g:0},Hr=new Ea,K2=new _n;function Q2(o,e,i,s,c,f,d){const h=new Ye(0);let g=f===!0?0:1,m,_,p=null,y=0,S=null;function E(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?i:e).get(w)),w}function A(R){let w=!1;const F=E(R);F===null?x(h,g):F&&F.isColor&&(x(F,1),w=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(R,w){const F=E(w);F&&(F.isCubeTexture||F.mapping===Nu)?(_===void 0&&(_=new Oi(new Al(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:oo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(P,I,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(_)),Hr.copy(w.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(K2.makeRotationFromEuler(Hr)),_.material.toneMapped=Oe.getTransfer(F.colorSpace)!==je,(p!==F||y!==F.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,p=F,y=F.version,S=o.toneMapping),_.layers.enableAll(),R.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(m===void 0&&(m=new Oi(new co(2,2),new Qi({name:"BackgroundMaterial",uniforms:oo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(m)),m.material.uniforms.t2D.value=F,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(F.colorSpace)!==je,F.matrixAutoUpdate===!0&&F.updateMatrix(),m.material.uniforms.uvTransform.value.copy(F.matrix),(p!==F||y!==F.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=F,y=F.version,S=o.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function x(R,w){R.getRGB(gu,ty(o)),s.buffers.color.setClear(gu.r,gu.g,gu.b,w,d)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(R,w=1){h.set(R),g=w,x(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(R){g=R,x(h,g)},render:A,addToRenderList:M,dispose:L}}function J2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=y(null);let f=c,d=!1;function h(D,G,nt,lt,ct){let rt=!1;const k=p(lt,nt,G);f!==k&&(f=k,m(f.object)),rt=S(D,lt,nt,ct),rt&&E(D,lt,nt,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(rt||d)&&(d=!1,w(D,G,nt,lt),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function g(){return o.createVertexArray()}function m(D){return o.bindVertexArray(D)}function _(D){return o.deleteVertexArray(D)}function p(D,G,nt){const lt=nt.wireframe===!0;let ct=s[D.id];ct===void 0&&(ct={},s[D.id]=ct);let rt=ct[G.id];rt===void 0&&(rt={},ct[G.id]=rt);let k=rt[lt];return k===void 0&&(k=y(g()),rt[lt]=k),k}function y(D){const G=[],nt=[],lt=[];for(let ct=0;ct<i;ct++)G[ct]=0,nt[ct]=0,lt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:nt,attributeDivisors:lt,object:D,attributes:{},index:null}}function S(D,G,nt,lt){const ct=f.attributes,rt=G.attributes;let k=0;const ut=nt.getAttributes();for(const Z in ut)if(ut[Z].location>=0){const X=ct[Z];let pt=rt[Z];if(pt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor)),X===void 0||X.attribute!==pt||pt&&X.data!==pt.data)return!0;k++}return f.attributesNum!==k||f.index!==lt}function E(D,G,nt,lt){const ct={},rt=G.attributes;let k=0;const ut=nt.getAttributes();for(const Z in ut)if(ut[Z].location>=0){let X=rt[Z];X===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));const pt={};pt.attribute=X,X&&X.data&&(pt.data=X.data),ct[Z]=pt,k++}f.attributes=ct,f.attributesNum=k,f.index=lt}function A(){const D=f.newAttributes;for(let G=0,nt=D.length;G<nt;G++)D[G]=0}function M(D){x(D,0)}function x(D,G){const nt=f.newAttributes,lt=f.enabledAttributes,ct=f.attributeDivisors;nt[D]=1,lt[D]===0&&(o.enableVertexAttribArray(D),lt[D]=1),ct[D]!==G&&(o.vertexAttribDivisor(D,G),ct[D]=G)}function L(){const D=f.newAttributes,G=f.enabledAttributes;for(let nt=0,lt=G.length;nt<lt;nt++)G[nt]!==D[nt]&&(o.disableVertexAttribArray(nt),G[nt]=0)}function R(D,G,nt,lt,ct,rt,k){k===!0?o.vertexAttribIPointer(D,G,nt,ct,rt):o.vertexAttribPointer(D,G,nt,lt,ct,rt)}function w(D,G,nt,lt){A();const ct=lt.attributes,rt=nt.getAttributes(),k=G.defaultAttributeValues;for(const ut in rt){const Z=rt[ut];if(Z.location>=0){let mt=ct[ut];if(mt===void 0&&(ut==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),ut==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor)),mt!==void 0){const X=mt.normalized,pt=mt.itemSize,bt=e.get(mt);if(bt===void 0)continue;const le=bt.buffer,O=bt.type,ft=bt.bytesPerElement,V=O===o.INT||O===o.UNSIGNED_INT||mt.gpuType===jp;if(mt.isInterleavedBufferAttribute){const it=mt.data,Tt=it.stride,Lt=mt.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)x(Z.location+Ct,it.meshPerAttribute);D.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,le);for(let Ct=0;Ct<Z.locationSize;Ct++)R(Z.location+Ct,pt/Z.locationSize,O,X,Tt*ft,(Lt+pt/Z.locationSize*Ct)*ft,V)}else{if(mt.isInstancedBufferAttribute){for(let it=0;it<Z.locationSize;it++)x(Z.location+it,mt.meshPerAttribute);D.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let it=0;it<Z.locationSize;it++)M(Z.location+it);o.bindBuffer(o.ARRAY_BUFFER,le);for(let it=0;it<Z.locationSize;it++)R(Z.location+it,pt/Z.locationSize,O,X,pt*ft,pt/Z.locationSize*it*ft,V)}}else if(k!==void 0){const X=k[ut];if(X!==void 0)switch(X.length){case 2:o.vertexAttrib2fv(Z.location,X);break;case 3:o.vertexAttrib3fv(Z.location,X);break;case 4:o.vertexAttrib4fv(Z.location,X);break;default:o.vertexAttrib1fv(Z.location,X)}}}}L()}function F(){Y();for(const D in s){const G=s[D];for(const nt in G){const lt=G[nt];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete G[nt]}delete s[D]}}function P(D){if(s[D.id]===void 0)return;const G=s[D.id];for(const nt in G){const lt=G[nt];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete G[nt]}delete s[D.id]}function I(D){for(const G in s){const nt=s[G];if(nt[D.id]===void 0)continue;const lt=nt[D.id];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete nt[D.id]}}function Y(){U(),d=!0,f!==c&&(f=c,m(f.object))}function U(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:U,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:A,enableAttribute:M,disableUnusedAttributes:L}}function $2(o,e,i){let s;function c(m){s=m}function f(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),i.update(_,s,p))}function h(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let S=0;for(let E=0;E<p;E++)S+=_[E];i.update(S,s,1)}function g(m,_,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,y,0,p);let E=0;for(let A=0;A<p;A++)E+=_[A]*y[A];i.update(E,s,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function tR(o,e,i,s){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(I){return!(I!==Li&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const Y=I===Ml&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ma&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ya&&!Y)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=g(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),R=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:F,maxSamples:P}}function eR(o){const e=this;let i=null,s=0,c=!1,f=!1;const d=new Vr,h=new ge,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||c;return c=y,s=p.length,S},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=_(p,y,0)},this.setState=function(p,y,S){const E=p.clippingPlanes,A=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!c||E===null||E.length===0||f&&!M)f?_(null):m();else{const L=f?0:s,R=L*4;let w=x.clippingState||null;g.value=w,w=_(E,y,R,S);for(let F=0;F!==R;++F)w[F]=i[F];x.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(p,y,S,E){const A=p!==null?p.length:0;let M=null;if(A!==0){if(M=g.value,E!==!0||M===null){const x=S+A*4,L=y.matrixWorldInverse;h.getNormalMatrix(L),(M===null||M.length<x)&&(M=new Float32Array(x));for(let R=0,w=S;R!==A;++R,w+=4)d.copy(p[R]).applyMatrix4(L,h),d.normal.toArray(M,w),M[w+3]=d.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function nR(o){let e=new WeakMap;function i(d,h){return h===op?d.mapping=ao:h===lp&&(d.mapping=ro),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===op||h===lp)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new nb(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",c),i(m.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const to=4,Wv=[.125,.215,.35,.446,.526,.582],jr=20,Vh=new hb,Zv=new Ye;let kh=null,Xh=0,qh=0,jh=!1;const kr=(1+Math.sqrt(5))/2,$s=1/kr,Kv=[new ot(-kr,$s,0),new ot(kr,$s,0),new ot(-$s,0,kr),new ot($s,0,kr),new ot(0,kr,-$s),new ot(0,kr,$s),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],iR=new ot;class Qv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,c=100,f={}){const{size:d=256,position:h=iR}=f;kh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,c,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$v(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kh,Xh,qh),this._renderer.xr.enabled=jh,e.scissorTest=!1,_u(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Ml,format:Li,colorSpace:so,depthBuffer:!1},c=Jv(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jv(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aR(f)),this._blurMaterial=rR(f,e,i)}return c}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,Vh)}_sceneToCubeUV(e,i,s,c,f){const g=new Di(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(Zv),p.toneMapping=cr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(c),p.clearDepth(),p.setRenderTarget(null));const A=new Qx({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new Oi(new Al,A);let x=!1;const L=e.background;L?L.isColor&&(A.color.copy(L),e.background=null,x=!0):(A.color.copy(Zv),x=!0);for(let R=0;R<6;R++){const w=R%3;w===0?(g.up.set(0,m[R],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+_[R],f.y,f.z)):w===1?(g.up.set(0,0,m[R]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+_[R],f.z)):(g.up.set(0,m[R],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+_[R]));const F=this._cubeSize;_u(c,w*F,R>2?F:0,F,F),p.setRenderTarget(c),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=L}_textureToCubeUV(e,i){const s=this._renderer,c=e.mapping===ao||e.mapping===ro;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=tx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$v());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;_u(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(d,Vh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=Kv[(c-f-1)%Kv.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,c,"latitudinal",f),this._halfBlur(d,e,s,s,c,"longitudinal",f)}_halfBlur(e,i,s,c,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Oi(this._lodPlanes[c],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*jr-1),A=f/E,M=isFinite(f)?1+Math.floor(_*A):jr;M>jr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${jr}`);const x=[];let L=0;for(let I=0;I<jr;++I){const Y=I/A,U=Math.exp(-Y*Y/2);x.push(U),I===0?L+=U:I<M&&(L+=2*U)}for(let I=0;I<x.length;I++)x[I]=x[I]/L;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:R}=this;y.dTheta.value=E,y.mipInt.value=R-s;const w=this._sizeLods[c],F=3*w*(c>R-to?c-R+to:0),P=4*(this._cubeSize-w);_u(i,F,P,3*w,2*w),g.setRenderTarget(i),g.render(p,Vh)}}function aR(o){const e=[],i=[],s=[];let c=o;const f=o-to+1+Wv.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);i.push(h);let g=1/h;d>o-to?g=Wv[d-o+to-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),_=-m,p=1+m,y=[_,_,p,_,p,p,_,_,p,p,_,p],S=6,E=6,A=3,M=2,x=1,L=new Float32Array(A*E*S),R=new Float32Array(M*E*S),w=new Float32Array(x*E*S);for(let P=0;P<S;P++){const I=P%3*2/3-1,Y=P>2?0:-1,U=[I,Y,0,I+2/3,Y,0,I+2/3,Y+1,0,I,Y,0,I+2/3,Y+1,0,I,Y+1,0];L.set(U,A*E*P),R.set(y,M*E*P);const D=[P,P,P,P,P,P];w.set(D,x*E*P)}const F=new Jr;F.setAttribute("position",new Ki(L,A)),F.setAttribute("uv",new Ki(R,M)),F.setAttribute("faceIndex",new Ki(w,x)),e.push(F),c>to&&c--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Jv(o,e,i){const s=new Qr(o,e,i);return s.texture.mapping=Nu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function _u(o,e,i,s,c){o.viewport.set(e,i,s,c),o.scissor.set(e,i,s,c)}function rR(o,e,i){const s=new Float32Array(jr),c=new ot(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:nm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function $v(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nm(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function tx(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function nm(){return`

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
	`}function sR(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===op||g===lp,_=g===ao||g===ro;if(m||_){let p=e.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new Qv(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new Qv(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function c(h){let g=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function oR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return e[s]=c,c}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const c=i(s);return c===null&&xl("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function lR(o,e,i,s){const c={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",d),delete c[y.id];const S=f.get(y);S&&(e.remove(S),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(p,y){return c[y.id]===!0||(y.addEventListener("dispose",d),c[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,E=p.attributes.position;let A=0;if(S!==null){const L=S.array;A=S.version;for(let R=0,w=L.length;R<w;R+=3){const F=L[R+0],P=L[R+1],I=L[R+2];y.push(F,P,P,I,I,F)}}else if(E!==void 0){const L=E.array;A=E.version;for(let R=0,w=L.length/3-1;R<w;R+=3){const F=R+0,P=R+1,I=R+2;y.push(F,P,P,I,I,F)}}else return;const M=new(Yx(y)?$x:Jx)(y,1);M.version=A;const x=f.get(p);x&&e.remove(x),f.set(p,M)}function _(p){const y=f.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:_}}function cR(o,e,i){let s;function c(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,S){o.drawElements(s,S,f,y*d),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,y*d,E),i.update(S,s,E))}function _(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function p(y,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/d,S[x],A[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,f,y,0,A,0,E);let x=0;for(let L=0;L<E;L++)x+=S[L]*A[L];i.update(x,s,1)}}this.setMode=c,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function uR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:s}}function fR(o,e,i){const s=new WeakMap,c=new tn;function f(d,h,g){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let U=function(){I.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let R=0;S===!0&&(R=1),E===!0&&(R=2),A===!0&&(R=3);let w=h.attributes.position.count*R,F=1;w>e.maxTextureSize&&(F=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const P=new Float32Array(w*F*4*p),I=new Wx(P,w,F,p);I.type=ya,I.needsUpdate=!0;const Y=R*4;for(let D=0;D<p;D++){const G=M[D],nt=x[D],lt=L[D],ct=w*F*4*D;for(let rt=0;rt<G.count;rt++){const k=rt*Y;S===!0&&(c.fromBufferAttribute(G,rt),P[ct+k+0]=c.x,P[ct+k+1]=c.y,P[ct+k+2]=c.z,P[ct+k+3]=0),E===!0&&(c.fromBufferAttribute(nt,rt),P[ct+k+4]=c.x,P[ct+k+5]=c.y,P[ct+k+6]=c.z,P[ct+k+7]=0),A===!0&&(c.fromBufferAttribute(lt,rt),P[ct+k+8]=c.x,P[ct+k+9]=c.y,P[ct+k+10]=c.z,P[ct+k+11]=lt.itemSize===4?c.w:1)}}y={count:p,texture:I,size:new He(w,F)},s.set(h,y),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let S=0;for(let A=0;A<m.length;A++)S+=m[A];const E=h.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",E),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function dR(o,e,i,s){let c=new WeakMap;function f(g){const m=s.render.frame,_=g.geometry,p=e.get(g,_);if(c.get(p)!==m&&(e.update(p),c.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),c.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),c.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;c.get(y)!==m&&(y.update(),c.set(y,m))}return p}function d(){c=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const ly=new zn,ex=new ay(1,1),cy=new Wx,uy=new BT,fy=new ey,nx=[],ix=[],ax=new Float32Array(16),rx=new Float32Array(9),sx=new Float32Array(4);function uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const c=e*i;let f=nx[c];if(f===void 0&&(f=new Float32Array(c),nx[c]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function zu(o,e){let i=ix[e];i===void 0&&(i=new Int32Array(e),ix[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function hR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function pR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function _R(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,s))return;sx.set(s),o.uniformMatrix2fv(this.addr,!1,sx),xn(i,s)}}function vR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,s))return;rx.set(s),o.uniformMatrix3fv(this.addr,!1,rx),xn(i,s)}}function xR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(vn(i,s))return;ax.set(s),o.uniformMatrix4fv(this.addr,!1,ax),xn(i,s)}}function yR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function TR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function CR(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(ex.compareFunction=jx,f=ex):f=ly,i.setTexture2D(e||f,c)}function wR(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTexture3D(e||uy,c)}function DR(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTextureCube(e||fy,c)}function UR(o,e,i){const s=this.cache,c=i.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),i.setTexture2DArray(e||cy,c)}function NR(o){switch(o){case 5126:return hR;case 35664:return pR;case 35665:return mR;case 35666:return gR;case 35674:return _R;case 35675:return vR;case 35676:return xR;case 5124:case 35670:return yR;case 35667:case 35671:return SR;case 35668:case 35672:return MR;case 35669:case 35673:return ER;case 5125:return TR;case 36294:return bR;case 36295:return AR;case 36296:return RR;case 35678:case 36198:case 36298:case 36306:case 35682:return CR;case 35679:case 36299:case 36307:return wR;case 35680:case 36300:case 36308:case 36293:return DR;case 36289:case 36303:case 36311:case 36292:return UR}}function LR(o,e){o.uniform1fv(this.addr,e)}function OR(o,e){const i=uo(e,this.size,2);o.uniform2fv(this.addr,i)}function zR(o,e){const i=uo(e,this.size,3);o.uniform3fv(this.addr,i)}function PR(o,e){const i=uo(e,this.size,4);o.uniform4fv(this.addr,i)}function IR(o,e){const i=uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function BR(o,e){const i=uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function FR(o,e){const i=uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function HR(o,e){o.uniform1iv(this.addr,e)}function GR(o,e){o.uniform2iv(this.addr,e)}function VR(o,e){o.uniform3iv(this.addr,e)}function kR(o,e){o.uniform4iv(this.addr,e)}function XR(o,e){o.uniform1uiv(this.addr,e)}function qR(o,e){o.uniform2uiv(this.addr,e)}function jR(o,e){o.uniform3uiv(this.addr,e)}function YR(o,e){o.uniform4uiv(this.addr,e)}function WR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)i.setTexture2D(e[d]||ly,f[d])}function ZR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)i.setTexture3D(e[d]||uy,f[d])}function KR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)i.setTextureCube(e[d]||fy,f[d])}function QR(o,e,i){const s=this.cache,c=e.length,f=zu(i,c);vn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==c;++d)i.setTexture2DArray(e[d]||cy,f[d])}function JR(o){switch(o){case 5126:return LR;case 35664:return OR;case 35665:return zR;case 35666:return PR;case 35674:return IR;case 35675:return BR;case 35676:return FR;case 5124:case 35670:return HR;case 35667:case 35671:return GR;case 35668:case 35672:return VR;case 35669:case 35673:return kR;case 5125:return XR;case 36294:return qR;case 36295:return jR;case 36296:return YR;case 35678:case 36198:case 36298:case 36306:case 35682:return WR;case 35679:case 36299:case 36307:return ZR;case 35680:case 36300:case 36308:case 36293:return KR;case 36289:case 36303:case 36311:case 36292:return QR}}class $R{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=NR(i.type)}}class tC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=JR(i.type)}}class eC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,i[h.id],s)}}}const Yh=/(\w+)(\])?(\[|\.)?/g;function ox(o,e){o.seq.push(e),o.map[e.id]=e}function nC(o,e,i){const s=o.name,c=s.length;for(Yh.lastIndex=0;;){const f=Yh.exec(s),d=Yh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===c){ox(i,m===void 0?new $R(h,o,e):new tC(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new eC(h),ox(i,p)),i=p}}}class Eu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(i,c),d=e.getUniformLocation(i,f.name);nC(f,d,this)}}setValue(e,i,s,c){const f=this.map[i];f!==void 0&&f.setValue(e,s,c)}setOptional(e,i,s){const c=i[s];c!==void 0&&this.setValue(e,s,c)}static upload(e,i,s,c){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,c)}}static seqWithValue(e,i){const s=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in i&&s.push(d)}return s}}function lx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const iC=37297;let aC=0;function rC(o,e){const i=o.split(`
`),s=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=c;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const cx=new ge;function sC(o){Oe._getMatrix(cx,Oe.workingColorSpace,o);const e=`mat3( ${cx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Ru:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function ux(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+rC(o.getShaderSource(e),h)}else return f}function oC(o,e){const i=sC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function lC(o,e){let i;switch(e){case fT:i="Linear";break;case dT:i="Reinhard";break;case hT:i="Cineon";break;case pT:i="ACESFilmic";break;case gT:i="AgX";break;case _T:i="Neutral";break;case mT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const vu=new ot;function cC(){Oe.getLuminanceCoefficients(vu);const o=vu.x.toFixed(4),e=vu.y.toFixed(4),i=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function fC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function dC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function cl(o){return o!==""}function fx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(hC,mC)}const pC=new Map;function mC(o,e){let i=ve[e];if(i===void 0){const s=pC.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const gC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hx(o){return o.replace(gC,_C)}function _C(o,e,i,s){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function px(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function vC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Px?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===XE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function xC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case ro:e="ENVMAP_TYPE_CUBE";break;case Nu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===ro&&(e="ENVMAP_MODE_REFRACTION"),e}function SC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ix:e="ENVMAP_BLENDING_MULTIPLY";break;case cT:e="ENVMAP_BLENDING_MIX";break;case uT:e="ENVMAP_BLENDING_ADD";break}return e}function MC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function EC(o,e,i,s){const c=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=vC(i),m=xC(i),_=yC(i),p=SC(i),y=MC(i),S=uC(i),E=fC(f),A=c.createProgram();let M,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cl).join(`
`),x.length>0&&(x+=`
`)):(M=[px(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),x=[px(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?ve.tonemapping_pars_fragment:"",i.toneMapping!==cr?lC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,oC("linearToOutputTexel",i.outputColorSpace),cC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(cl).join(`
`)),d=Fp(d),d=fx(d,i),d=dx(d,i),h=Fp(h),h=fx(h,i),h=dx(h,i),d=hx(d),h=hx(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const R=L+M+d,w=L+x+h,F=lx(c,c.VERTEX_SHADER,R),P=lx(c,c.FRAGMENT_SHADER,w);c.attachShader(A,F),c.attachShader(A,P),i.index0AttributeName!==void 0?c.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function I(G){if(o.debug.checkShaderErrors){const nt=c.getProgramInfoLog(A)||"",lt=c.getShaderInfoLog(F)||"",ct=c.getShaderInfoLog(P)||"",rt=nt.trim(),k=lt.trim(),ut=ct.trim();let Z=!0,mt=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,F,P);else{const X=ux(c,F,"vertex"),pt=ux(c,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+rt+`
`+X+`
`+pt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(k===""||ut==="")&&(mt=!1);mt&&(G.diagnostics={runnable:Z,programLog:rt,vertexShader:{log:k,prefix:M},fragmentShader:{log:ut,prefix:x}})}c.deleteShader(F),c.deleteShader(P),Y=new Eu(c,A),U=dC(c,A)}let Y;this.getUniforms=function(){return Y===void 0&&I(this),Y};let U;this.getAttributes=function(){return U===void 0&&I(this),U};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=c.getProgramParameter(A,iC)),D},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=aC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=F,this.fragmentShader=P,this}let TC=0;class bC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new AC(e),i.set(e,s)),s}}class AC{constructor(e){this.id=TC++,this.code=e,this.usedTimes=0}}function RC(o,e,i,s,c,f,d){const h=new Zx,g=new bC,m=new Set,_=[],p=c.logarithmicDepthBuffer,y=c.vertexTextures;let S=c.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,D,G,nt,lt){const ct=nt.fog,rt=lt.geometry,k=U.isMeshStandardMaterial?nt.environment:null,ut=(U.isMeshStandardMaterial?i:e).get(U.envMap||k),Z=ut&&ut.mapping===Nu?ut.image.height:null,mt=E[U.type];U.precision!==null&&(S=c.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const X=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pt=X!==void 0?X.length:0;let bt=0;rt.morphAttributes.position!==void 0&&(bt=1),rt.morphAttributes.normal!==void 0&&(bt=2),rt.morphAttributes.color!==void 0&&(bt=3);let le,O,ft,V;if(mt){const be=Yi[mt];le=be.vertexShader,O=be.fragmentShader}else le=U.vertexShader,O=U.fragmentShader,g.update(U),ft=g.getVertexShaderID(U),V=g.getFragmentShaderID(U);const it=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Lt=lt.isInstancedMesh===!0,Ct=lt.isBatchedMesh===!0,St=!!U.map,qt=!!U.matcap,H=!!ut,De=!!U.aoMap,te=!!U.lightMap,Jt=!!U.bumpMap,zt=!!U.normalMap,re=!!U.displacementMap,Mt=!!U.emissiveMap,Gt=!!U.metalnessMap,ue=!!U.roughnessMap,Se=U.anisotropy>0,N=U.clearcoat>0,T=U.dispersion>0,$=U.iridescence>0,gt=U.sheen>0,Et=U.transmission>0,_t=Se&&!!U.anisotropyMap,jt=N&&!!U.clearcoatMap,Ut=N&&!!U.clearcoatNormalMap,kt=N&&!!U.clearcoatRoughnessMap,Yt=$&&!!U.iridescenceMap,At=$&&!!U.iridescenceThicknessMap,It=gt&&!!U.sheenColorMap,oe=gt&&!!U.sheenRoughnessMap,$t=!!U.specularMap,Bt=!!U.specularColorMap,he=!!U.specularIntensityMap,j=Et&&!!U.transmissionMap,Dt=Et&&!!U.thicknessMap,Ot=!!U.gradientMap,Wt=!!U.alphaMap,Rt=U.alphaTest>0,yt=!!U.alphaHash,Qt=!!U.extensions;let de=cr;U.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(de=o.toneMapping);const Xe={shaderID:mt,shaderType:U.type,shaderName:U.name,vertexShader:le,fragmentShader:O,defines:U.defines,customVertexShaderID:ft,customFragmentShaderID:V,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&lt._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&lt.instanceColor!==null,instancingMorph:Lt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:it===null?o.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:so,alphaToCoverage:!!U.alphaToCoverage,map:St,matcap:qt,envMap:H,envMapMode:H&&ut.mapping,envMapCubeUVHeight:Z,aoMap:De,lightMap:te,bumpMap:Jt,normalMap:zt,displacementMap:y&&re,emissiveMap:Mt,normalMapObjectSpace:zt&&U.normalMapType===MT,normalMapTangentSpace:zt&&U.normalMapType===ST,metalnessMap:Gt,roughnessMap:ue,anisotropy:Se,anisotropyMap:_t,clearcoat:N,clearcoatMap:jt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:kt,dispersion:T,iridescence:$,iridescenceMap:Yt,iridescenceThicknessMap:At,sheen:gt,sheenColorMap:It,sheenRoughnessMap:oe,specularMap:$t,specularColorMap:Bt,specularIntensityMap:he,transmission:Et,transmissionMap:j,thicknessMap:Dt,gradientMap:Ot,opaque:U.transparent===!1&&U.blending===eo&&U.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Rt,alphaHash:yt,combine:U.combine,mapUv:St&&A(U.map.channel),aoMapUv:De&&A(U.aoMap.channel),lightMapUv:te&&A(U.lightMap.channel),bumpMapUv:Jt&&A(U.bumpMap.channel),normalMapUv:zt&&A(U.normalMap.channel),displacementMapUv:re&&A(U.displacementMap.channel),emissiveMapUv:Mt&&A(U.emissiveMap.channel),metalnessMapUv:Gt&&A(U.metalnessMap.channel),roughnessMapUv:ue&&A(U.roughnessMap.channel),anisotropyMapUv:_t&&A(U.anisotropyMap.channel),clearcoatMapUv:jt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:It&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:oe&&A(U.sheenRoughnessMap.channel),specularMapUv:$t&&A(U.specularMap.channel),specularColorMapUv:Bt&&A(U.specularColorMap.channel),specularIntensityMapUv:he&&A(U.specularIntensityMap.channel),transmissionMapUv:j&&A(U.transmissionMap.channel),thicknessMapUv:Dt&&A(U.thicknessMap.channel),alphaMapUv:Wt&&A(U.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(zt||Se),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!rt.attributes.uv&&(St||Wt),fog:!!ct,useFog:U.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:lt.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:de,decodeVideoTexture:St&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===je,decodeVideoTextureEmissive:Mt&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===je,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:Qt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function x(U){const D=[];if(U.shaderID?D.push(U.shaderID):(D.push(U.customVertexShaderID),D.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)D.push(G),D.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(L(D,U),R(D,U),D.push(o.outputColorSpace)),D.push(U.customProgramCacheKey),D.join()}function L(U,D){U.push(D.precision),U.push(D.outputColorSpace),U.push(D.envMapMode),U.push(D.envMapCubeUVHeight),U.push(D.mapUv),U.push(D.alphaMapUv),U.push(D.lightMapUv),U.push(D.aoMapUv),U.push(D.bumpMapUv),U.push(D.normalMapUv),U.push(D.displacementMapUv),U.push(D.emissiveMapUv),U.push(D.metalnessMapUv),U.push(D.roughnessMapUv),U.push(D.anisotropyMapUv),U.push(D.clearcoatMapUv),U.push(D.clearcoatNormalMapUv),U.push(D.clearcoatRoughnessMapUv),U.push(D.iridescenceMapUv),U.push(D.iridescenceThicknessMapUv),U.push(D.sheenColorMapUv),U.push(D.sheenRoughnessMapUv),U.push(D.specularMapUv),U.push(D.specularColorMapUv),U.push(D.specularIntensityMapUv),U.push(D.transmissionMapUv),U.push(D.thicknessMapUv),U.push(D.combine),U.push(D.fogExp2),U.push(D.sizeAttenuation),U.push(D.morphTargetsCount),U.push(D.morphAttributeCount),U.push(D.numDirLights),U.push(D.numPointLights),U.push(D.numSpotLights),U.push(D.numSpotLightMaps),U.push(D.numHemiLights),U.push(D.numRectAreaLights),U.push(D.numDirLightShadows),U.push(D.numPointLightShadows),U.push(D.numSpotLightShadows),U.push(D.numSpotLightShadowsWithMaps),U.push(D.numLightProbes),U.push(D.shadowMapType),U.push(D.toneMapping),U.push(D.numClippingPlanes),U.push(D.numClipIntersection),U.push(D.depthPacking)}function R(U,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),D.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),U.push(h.mask)}function w(U){const D=E[U.type];let G;if(D){const nt=Yi[D];G=JT.clone(nt.uniforms)}else G=U.uniforms;return G}function F(U,D){let G;for(let nt=0,lt=_.length;nt<lt;nt++){const ct=_[nt];if(ct.cacheKey===D){G=ct,++G.usedTimes;break}}return G===void 0&&(G=new EC(o,D,U,f),_.push(G)),G}function P(U){if(--U.usedTimes===0){const D=_.indexOf(U);_[D]=_[_.length-1],_.pop(),U.destroy()}}function I(U){g.remove(U)}function Y(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:w,acquireProgram:F,releaseProgram:P,releaseShaderCache:I,programs:_,dispose:Y}}function CC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function c(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:c,dispose:f}}function wC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function mx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function gx(){const o=[];let e=0;const i=[],s=[],c=[];function f(){e=0,i.length=0,s.length=0,c.length=0}function d(p,y,S,E,A,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:E,renderOrder:p.renderOrder,z:A,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=p.renderOrder,x.z=A,x.group=M),e++,x}function h(p,y,S,E,A,M){const x=d(p,y,S,E,A,M);S.transmission>0?s.push(x):S.transparent===!0?c.push(x):i.push(x)}function g(p,y,S,E,A,M){const x=d(p,y,S,E,A,M);S.transmission>0?s.unshift(x):S.transparent===!0?c.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||wC),s.length>1&&s.sort(y||mx),c.length>1&&c.sort(y||mx)}function _(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:c,init:f,push:h,unshift:g,finish:_,sort:m}}function DC(){let o=new WeakMap;function e(s,c){const f=o.get(s);let d;return f===void 0?(d=new gx,o.set(s,[d])):c>=f.length?(d=new gx,f.push(d)):d=f[c],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function UC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ot,color:new Ye};break;case"SpotLight":i={position:new ot,direction:new ot,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function NC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let LC=0;function OC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function zC(o){const e=new UC,i=NC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ot);const c=new ot,f=new _n,d=new _n;function h(m){let _=0,p=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,E=0,A=0,M=0,x=0,L=0,R=0,w=0,F=0,P=0,I=0;m.sort(OC);for(let U=0,D=m.length;U<D;U++){const G=m[U],nt=G.color,lt=G.intensity,ct=G.distance,rt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=nt.r*lt,p+=nt.g*lt,y+=nt.b*lt;else if(G.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(G.sh.coefficients[k],lt);I++}else if(G.isDirectionalLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=rt,s.directionalShadowMatrix[S]=G.shadow.matrix,L++}s.directional[S]=k,S++}else if(G.isSpotLight){const k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(nt).multiplyScalar(lt),k.distance=ct,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,s.spot[A]=k;const ut=G.shadow;if(G.map&&(s.spotLightMap[F]=G.map,F++,ut.updateMatrices(G),G.castShadow&&P++),s.spotLightMatrix[A]=ut.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=rt,w++}A++}else if(G.isRectAreaLight){const k=e.get(G);k.color.copy(nt).multiplyScalar(lt),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=k,M++}else if(G.isPointLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){const ut=G.shadow,Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,Z.shadowCameraNear=ut.camera.near,Z.shadowCameraFar=ut.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=rt,s.pointShadowMatrix[E]=G.shadow.matrix,R++}s.point[E]=k,E++}else if(G.isHemisphereLight){const k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(lt),k.groundColor.copy(G.groundColor).multiplyScalar(lt),s.hemi[x]=k,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=y;const Y=s.hash;(Y.directionalLength!==S||Y.pointLength!==E||Y.spotLength!==A||Y.rectAreaLength!==M||Y.hemiLength!==x||Y.numDirectionalShadows!==L||Y.numPointShadows!==R||Y.numSpotShadows!==w||Y.numSpotMaps!==F||Y.numLightProbes!==I)&&(s.directional.length=S,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+F-P,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=I,Y.directionalLength=S,Y.pointLength=E,Y.spotLength=A,Y.rectAreaLength=M,Y.hemiLength=x,Y.numDirectionalShadows=L,Y.numPointShadows=R,Y.numSpotShadows=w,Y.numSpotMaps=F,Y.numLightProbes=I,s.version=LC++)}function g(m,_){let p=0,y=0,S=0,E=0,A=0;const M=_.matrixWorldInverse;for(let x=0,L=m.length;x<L;x++){const R=m[x];if(R.isDirectionalLight){const w=s.directional[p];w.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(M),p++}else if(R.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(R.matrixWorld),c.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(M),S++}else if(R.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(M),d.identity(),f.copy(R.matrixWorld),f.premultiply(M),d.extractRotation(f),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),E++}else if(R.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(M),y++}else if(R.isHemisphereLight){const w=s.hemi[A];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(M),A++}}}return{setup:h,setupView:g,state:s}}function _x(o){const e=new zC(o),i=[],s=[];function c(_){m.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function d(_){s.push(_)}function h(){e.setup(i)}function g(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function PC(o){let e=new WeakMap;function i(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new _x(o),e.set(c,[h])):f>=d.length?(h=new _x(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const IC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BC=`uniform sampler2D shadow_pass;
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
}`;function FC(o,e,i){let s=new iy;const c=new He,f=new He,d=new tn,h=new lb({depthPacking:yT}),g=new cb,m={},_=i.maxTextureSize,p={[ur]:Wn,[Wn]:ur,[Wi]:Wi},y=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:IC,fragmentShader:BC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new Jr;E.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Oi(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Px;let x=this.type;this.render=function(P,I,Y){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const U=o.getRenderTarget(),D=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(lr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const lt=x!==xa&&this.type===xa,ct=x===xa&&this.type!==xa;for(let rt=0,k=P.length;rt<k;rt++){const ut=P[rt],Z=ut.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;c.copy(Z.mapSize);const mt=Z.getFrameExtents();if(c.multiply(mt),f.copy(Z.mapSize),(c.x>_||c.y>_)&&(c.x>_&&(f.x=Math.floor(_/mt.x),c.x=f.x*mt.x,Z.mapSize.x=f.x),c.y>_&&(f.y=Math.floor(_/mt.y),c.y=f.y*mt.y,Z.mapSize.y=f.y)),Z.map===null||lt===!0||ct===!0){const pt=this.type!==xa?{minFilter:si,magFilter:si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qr(c.x,c.y,pt),Z.map.texture.name=ut.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const X=Z.getViewportCount();for(let pt=0;pt<X;pt++){const bt=Z.getViewport(pt);d.set(f.x*bt.x,f.y*bt.y,f.x*bt.z,f.y*bt.w),nt.viewport(d),Z.updateMatrices(ut,pt),s=Z.getFrustum(),w(I,Y,Z.camera,ut,this.type)}Z.isPointLightShadow!==!0&&this.type===xa&&L(Z,Y),Z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(U,D,G)};function L(P,I){const Y=e.update(A);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Qr(c.x,c.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(I,null,Y,y,A,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(I,null,Y,S,A,null)}function R(P,I,Y,U){let D=null;const G=Y.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)D=G;else if(D=Y.isPointLight===!0?g:h,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const nt=D.uuid,lt=I.uuid;let ct=m[nt];ct===void 0&&(ct={},m[nt]=ct);let rt=ct[lt];rt===void 0&&(rt=D.clone(),ct[lt]=rt,I.addEventListener("dispose",F)),D=rt}if(D.visible=I.visible,D.wireframe=I.wireframe,U===xa?D.side=I.shadowSide!==null?I.shadowSide:I.side:D.side=I.shadowSide!==null?I.shadowSide:p[I.side],D.alphaMap=I.alphaMap,D.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,D.map=I.map,D.clipShadows=I.clipShadows,D.clippingPlanes=I.clippingPlanes,D.clipIntersection=I.clipIntersection,D.displacementMap=I.displacementMap,D.displacementScale=I.displacementScale,D.displacementBias=I.displacementBias,D.wireframeLinewidth=I.wireframeLinewidth,D.linewidth=I.linewidth,Y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const nt=o.properties.get(D);nt.light=Y}return D}function w(P,I,Y,U,D){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&D===xa)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld);const lt=e.update(P),ct=P.material;if(Array.isArray(ct)){const rt=lt.groups;for(let k=0,ut=rt.length;k<ut;k++){const Z=rt[k],mt=ct[Z.materialIndex];if(mt&&mt.visible){const X=R(P,mt,U,D);P.onBeforeShadow(o,P,I,Y,lt,X,Z),o.renderBufferDirect(Y,null,lt,X,P,Z),P.onAfterShadow(o,P,I,Y,lt,X,Z)}}}else if(ct.visible){const rt=R(P,ct,U,D);P.onBeforeShadow(o,P,I,Y,lt,rt,null),o.renderBufferDirect(Y,null,lt,rt,P,null),P.onAfterShadow(o,P,I,Y,lt,rt,null)}}const nt=P.children;for(let lt=0,ct=nt.length;lt<ct;lt++)w(nt[lt],I,Y,U,D)}function F(P){P.target.removeEventListener("dispose",F);for(const Y in m){const U=m[Y],D=P.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}const HC={[tp]:ep,[np]:rp,[ip]:sp,[io]:ap,[ep]:tp,[rp]:np,[sp]:ip,[ap]:io};function GC(o,e){function i(){let j=!1;const Dt=new tn;let Ot=null;const Wt=new tn(0,0,0,0);return{setMask:function(Rt){Ot!==Rt&&!j&&(o.colorMask(Rt,Rt,Rt,Rt),Ot=Rt)},setLocked:function(Rt){j=Rt},setClear:function(Rt,yt,Qt,de,Xe){Xe===!0&&(Rt*=de,yt*=de,Qt*=de),Dt.set(Rt,yt,Qt,de),Wt.equals(Dt)===!1&&(o.clearColor(Rt,yt,Qt,de),Wt.copy(Dt))},reset:function(){j=!1,Ot=null,Wt.set(-1,0,0,0)}}}function s(){let j=!1,Dt=!1,Ot=null,Wt=null,Rt=null;return{setReversed:function(yt){if(Dt!==yt){const Qt=e.get("EXT_clip_control");yt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Dt=yt;const de=Rt;Rt=null,this.setClear(de)}},getReversed:function(){return Dt},setTest:function(yt){yt?it(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(yt){Ot!==yt&&!j&&(o.depthMask(yt),Ot=yt)},setFunc:function(yt){if(Dt&&(yt=HC[yt]),Wt!==yt){switch(yt){case tp:o.depthFunc(o.NEVER);break;case ep:o.depthFunc(o.ALWAYS);break;case np:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case ip:o.depthFunc(o.EQUAL);break;case ap:o.depthFunc(o.GEQUAL);break;case rp:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Wt=yt}},setLocked:function(yt){j=yt},setClear:function(yt){Rt!==yt&&(Dt&&(yt=1-yt),o.clearDepth(yt),Rt=yt)},reset:function(){j=!1,Ot=null,Wt=null,Rt=null,Dt=!1}}}function c(){let j=!1,Dt=null,Ot=null,Wt=null,Rt=null,yt=null,Qt=null,de=null,Xe=null;return{setTest:function(be){j||(be?it(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(be){Dt!==be&&!j&&(o.stencilMask(be),Dt=be)},setFunc:function(be,en,pn){(Ot!==be||Wt!==en||Rt!==pn)&&(o.stencilFunc(be,en,pn),Ot=be,Wt=en,Rt=pn)},setOp:function(be,en,pn){(yt!==be||Qt!==en||de!==pn)&&(o.stencilOp(be,en,pn),yt=be,Qt=en,de=pn)},setLocked:function(be){j=be},setClear:function(be){Xe!==be&&(o.clearStencil(be),Xe=be)},reset:function(){j=!1,Dt=null,Ot=null,Wt=null,Rt=null,yt=null,Qt=null,de=null,Xe=null}}}const f=new i,d=new s,h=new c,g=new WeakMap,m=new WeakMap;let _={},p={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,L=null,R=null,w=null,F=null,P=null,I=new Ye(0,0,0),Y=0,U=!1,D=null,G=null,nt=null,lt=null,ct=null;const rt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ut=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=ut>=1):Z.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=ut>=2);let mt=null,X={};const pt=o.getParameter(o.SCISSOR_BOX),bt=o.getParameter(o.VIEWPORT),le=new tn().fromArray(pt),O=new tn().fromArray(bt);function ft(j,Dt,Ot,Wt){const Rt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(j,yt),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<Ot;Qt++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Dt,0,o.RGBA,1,1,Wt,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(Dt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return yt}const V={};V[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),V[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),V[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),it(o.DEPTH_TEST),d.setFunc(io),Jt(!1),zt(Ev),it(o.CULL_FACE),De(lr);function it(j){_[j]!==!0&&(o.enable(j),_[j]=!0)}function Tt(j){_[j]!==!1&&(o.disable(j),_[j]=!1)}function Lt(j,Dt){return p[j]!==Dt?(o.bindFramebuffer(j,Dt),p[j]=Dt,j===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Dt),j===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Ct(j,Dt){let Ot=S,Wt=!1;if(j){Ot=y.get(Dt),Ot===void 0&&(Ot=[],y.set(Dt,Ot));const Rt=j.textures;if(Ot.length!==Rt.length||Ot[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Qt=Rt.length;yt<Qt;yt++)Ot[yt]=o.COLOR_ATTACHMENT0+yt;Ot.length=Rt.length,Wt=!0}}else Ot[0]!==o.BACK&&(Ot[0]=o.BACK,Wt=!0);Wt&&o.drawBuffers(Ot)}function St(j){return E!==j?(o.useProgram(j),E=j,!0):!1}const qt={[qr]:o.FUNC_ADD,[jE]:o.FUNC_SUBTRACT,[YE]:o.FUNC_REVERSE_SUBTRACT};qt[WE]=o.MIN,qt[ZE]=o.MAX;const H={[KE]:o.ZERO,[QE]:o.ONE,[JE]:o.SRC_COLOR,[Jh]:o.SRC_ALPHA,[aT]:o.SRC_ALPHA_SATURATE,[nT]:o.DST_COLOR,[tT]:o.DST_ALPHA,[$E]:o.ONE_MINUS_SRC_COLOR,[$h]:o.ONE_MINUS_SRC_ALPHA,[iT]:o.ONE_MINUS_DST_COLOR,[eT]:o.ONE_MINUS_DST_ALPHA,[rT]:o.CONSTANT_COLOR,[sT]:o.ONE_MINUS_CONSTANT_COLOR,[oT]:o.CONSTANT_ALPHA,[lT]:o.ONE_MINUS_CONSTANT_ALPHA};function De(j,Dt,Ot,Wt,Rt,yt,Qt,de,Xe,be){if(j===lr){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(it(o.BLEND),A=!0),j!==qE){if(j!==M||be!==U){if((x!==qr||w!==qr)&&(o.blendEquation(o.FUNC_ADD),x=qr,w=qr),be)switch(j){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tv:o.blendFunc(o.ONE,o.ONE);break;case bv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Av:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case bv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Av:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,R=null,F=null,P=null,I.set(0,0,0),Y=0,M=j,U=be}return}Rt=Rt||Dt,yt=yt||Ot,Qt=Qt||Wt,(Dt!==x||Rt!==w)&&(o.blendEquationSeparate(qt[Dt],qt[Rt]),x=Dt,w=Rt),(Ot!==L||Wt!==R||yt!==F||Qt!==P)&&(o.blendFuncSeparate(H[Ot],H[Wt],H[yt],H[Qt]),L=Ot,R=Wt,F=yt,P=Qt),(de.equals(I)===!1||Xe!==Y)&&(o.blendColor(de.r,de.g,de.b,Xe),I.copy(de),Y=Xe),M=j,U=!1}function te(j,Dt){j.side===Wi?Tt(o.CULL_FACE):it(o.CULL_FACE);let Ot=j.side===Wn;Dt&&(Ot=!Ot),Jt(Ot),j.blending===eo&&j.transparent===!1?De(lr):De(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),f.setMask(j.colorWrite);const Wt=j.stencilWrite;h.setTest(Wt),Wt&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Mt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?it(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(j){D!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),D=j)}function zt(j){j!==VE?(it(o.CULL_FACE),j!==G&&(j===Ev?o.cullFace(o.BACK):j===kE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),G=j}function re(j){j!==nt&&(k&&o.lineWidth(j),nt=j)}function Mt(j,Dt,Ot){j?(it(o.POLYGON_OFFSET_FILL),(lt!==Dt||ct!==Ot)&&(o.polygonOffset(Dt,Ot),lt=Dt,ct=Ot)):Tt(o.POLYGON_OFFSET_FILL)}function Gt(j){j?it(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function ue(j){j===void 0&&(j=o.TEXTURE0+rt-1),mt!==j&&(o.activeTexture(j),mt=j)}function Se(j,Dt,Ot){Ot===void 0&&(mt===null?Ot=o.TEXTURE0+rt-1:Ot=mt);let Wt=X[Ot];Wt===void 0&&(Wt={type:void 0,texture:void 0},X[Ot]=Wt),(Wt.type!==j||Wt.texture!==Dt)&&(mt!==Ot&&(o.activeTexture(Ot),mt=Ot),o.bindTexture(j,Dt||V[j]),Wt.type=j,Wt.texture=Dt)}function N(){const j=X[mt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $(){try{o.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{o.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{o.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{o.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{o.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{o.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Yt(){try{o.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{o.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(j){le.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),le.copy(j))}function oe(j){O.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),O.copy(j))}function $t(j,Dt){let Ot=m.get(Dt);Ot===void 0&&(Ot=new WeakMap,m.set(Dt,Ot));let Wt=Ot.get(j);Wt===void 0&&(Wt=o.getUniformBlockIndex(Dt,j.name),Ot.set(j,Wt))}function Bt(j,Dt){const Wt=m.get(Dt).get(j);g.get(Dt)!==Wt&&(o.uniformBlockBinding(Dt,Wt,j.__bindingPointIndex),g.set(Dt,Wt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},mt=null,X={},p={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,L=null,R=null,w=null,F=null,P=null,I=new Ye(0,0,0),Y=0,U=!1,D=null,G=null,nt=null,lt=null,ct=null,le.set(0,0,o.canvas.width,o.canvas.height),O.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:it,disable:Tt,bindFramebuffer:Lt,drawBuffers:Ct,useProgram:St,setBlending:De,setMaterial:te,setFlipSided:Jt,setCullFace:zt,setLineWidth:re,setPolygonOffset:Mt,setScissorTest:Gt,activeTexture:ue,bindTexture:Se,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:Yt,texImage3D:At,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:Ut,texStorage3D:kt,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:_t,compressedTexSubImage3D:jt,scissor:It,viewport:oe,reset:he}}function VC(o,e,i,s,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,_=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return S?new OffscreenCanvas(N,T):vl("canvas")}function A(N,T,$){let gt=1;const Et=Se(N);if((Et.width>$||Et.height>$)&&(gt=$/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const _t=Math.floor(gt*Et.width),jt=Math.floor(gt*Et.height);p===void 0&&(p=E(_t,jt));const Ut=T?E(_t,jt):p;return Ut.width=_t,Ut.height=jt,Ut.getContext("2d").drawImage(N,0,0,_t,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+_t+"x"+jt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),N;return N}function M(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function R(N,T,$,gt,Et=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=T;if(T===o.RED&&($===o.FLOAT&&(_t=o.R32F),$===o.HALF_FLOAT&&(_t=o.R16F),$===o.UNSIGNED_BYTE&&(_t=o.R8)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(_t=o.R8UI),$===o.UNSIGNED_SHORT&&(_t=o.R16UI),$===o.UNSIGNED_INT&&(_t=o.R32UI),$===o.BYTE&&(_t=o.R8I),$===o.SHORT&&(_t=o.R16I),$===o.INT&&(_t=o.R32I)),T===o.RG&&($===o.FLOAT&&(_t=o.RG32F),$===o.HALF_FLOAT&&(_t=o.RG16F),$===o.UNSIGNED_BYTE&&(_t=o.RG8)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(_t=o.RG8UI),$===o.UNSIGNED_SHORT&&(_t=o.RG16UI),$===o.UNSIGNED_INT&&(_t=o.RG32UI),$===o.BYTE&&(_t=o.RG8I),$===o.SHORT&&(_t=o.RG16I),$===o.INT&&(_t=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),$===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),$===o.UNSIGNED_INT&&(_t=o.RGB32UI),$===o.BYTE&&(_t=o.RGB8I),$===o.SHORT&&(_t=o.RGB16I),$===o.INT&&(_t=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),$===o.UNSIGNED_INT&&(_t=o.RGBA32UI),$===o.BYTE&&(_t=o.RGBA8I),$===o.SHORT&&(_t=o.RGBA16I),$===o.INT&&(_t=o.RGBA32I)),T===o.RGB&&($===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(_t=o.R11F_G11F_B10F)),T===o.RGBA){const jt=Et?Ru:Oe.getTransfer(gt);$===o.FLOAT&&(_t=o.RGBA32F),$===o.HALF_FLOAT&&(_t=o.RGBA16F),$===o.UNSIGNED_BYTE&&(_t=jt===je?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function w(N,T){let $;return N?T===null||T===Kr||T===ml?$=o.DEPTH24_STENCIL8:T===ya?$=o.DEPTH32F_STENCIL8:T===pl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kr||T===ml?$=o.DEPTH_COMPONENT24:T===ya?$=o.DEPTH_COMPONENT32F:T===pl&&($=o.DEPTH_COMPONENT16),$}function F(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==Ni?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function P(N){const T=N.target;T.removeEventListener("dispose",P),Y(T),T.isVideoTexture&&_.delete(T)}function I(N){const T=N.target;T.removeEventListener("dispose",I),D(T)}function Y(N){const T=s.get(N);if(T.__webglInit===void 0)return;const $=N.source,gt=y.get($);if(gt){const Et=gt[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&U(N),Object.keys(gt).length===0&&y.delete($)}s.remove(N)}function U(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const $=N.source,gt=y.get($);delete gt[T.__cacheKey],d.memory.textures--}function D(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Et=0;Et<T.__webglFramebuffer[gt].length;Et++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Et]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=N.textures;for(let gt=0,Et=$.length;gt<Et;gt++){const _t=s.get($[gt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),d.memory.textures--),s.remove($[gt])}s.remove(N)}let G=0;function nt(){G=0}function lt(){const N=G;return N>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+c.maxTextures),G+=1,N}function ct(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function rt(N,T){const $=s.get(N);if(N.isVideoTexture&&Gt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V($,N,T);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function k(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){V($,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function ut(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){V($,N,T);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const $=s.get(N);if(N.version>0&&$.__version!==N.version){it($,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const mt={[hl]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},X={[si]:o.NEAREST,[vT]:o.NEAREST_MIPMAP_NEAREST,[Qc]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[gh]:o.LINEAR_MIPMAP_NEAREST,[Wr]:o.LINEAR_MIPMAP_LINEAR},pt={[ET]:o.NEVER,[wT]:o.ALWAYS,[TT]:o.LESS,[jx]:o.LEQUAL,[bT]:o.EQUAL,[CT]:o.GEQUAL,[AT]:o.GREATER,[RT]:o.NOTEQUAL};function bt(N,T){if(T.type===ya&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ni||T.magFilter===gh||T.magFilter===Qc||T.magFilter===Wr||T.minFilter===Ni||T.minFilter===gh||T.minFilter===Qc||T.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,mt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,mt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,mt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,X[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==Qc&&T.minFilter!==Wr||T.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,c.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function le(N,T){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",P));const gt=T.source;let Et=y.get(gt);Et===void 0&&(Et={},y.set(gt,Et));const _t=ct(T);if(_t!==N.__cacheKey){Et[_t]===void 0&&(Et[_t]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Et[_t].usedTimes++;const jt=Et[N.__cacheKey];jt!==void 0&&(Et[N.__cacheKey].usedTimes--,jt.usedTimes===0&&U(T)),N.__cacheKey=_t,N.__webglTexture=Et[_t].texture}return $}function O(N,T,$){return Math.floor(Math.floor(N/$)/T)}function ft(N,T,$,gt){const _t=N.updateRanges;if(_t.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,$,gt,T.data);else{_t.sort((At,It)=>At.start-It.start);let jt=0;for(let At=1;At<_t.length;At++){const It=_t[jt],oe=_t[At],$t=It.start+It.count,Bt=O(oe.start,T.width,4),he=O(It.start,T.width,4);oe.start<=$t+1&&Bt===he&&O(oe.start+oe.count-1,T.width,4)===Bt?It.count=Math.max(It.count,oe.start+oe.count-It.start):(++jt,_t[jt]=oe)}_t.length=jt+1;const Ut=o.getParameter(o.UNPACK_ROW_LENGTH),kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Yt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let At=0,It=_t.length;At<It;At++){const oe=_t[At],$t=Math.floor(oe.start/4),Bt=Math.ceil(oe.count/4),he=$t%T.width,j=Math.floor($t/T.width),Dt=Bt,Ot=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,j),i.texSubImage2D(o.TEXTURE_2D,0,he,j,Dt,Ot,$,gt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Yt)}}function V(N,T,$){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const Et=le(N,T),_t=T.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+$);const jt=s.get(_t);if(_t.version!==jt.__version||Et===!0){i.activeTexture(o.TEXTURE0+$);const Ut=Oe.getPrimaries(Oe.workingColorSpace),kt=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),Yt=T.colorSpace===rr||Ut===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let At=A(T.image,!1,c.maxTextureSize);At=ue(T,At);const It=f.convert(T.format,T.colorSpace),oe=f.convert(T.type);let $t=R(T.internalFormat,It,oe,T.colorSpace,T.isVideoTexture);bt(gt,T);let Bt;const he=T.mipmaps,j=T.isVideoTexture!==!0,Dt=jt.__version===void 0||Et===!0,Ot=_t.dataReady,Wt=F(T,At);if(T.isDepthTexture)$t=w(T.format===_l,T.type),Dt&&(j?i.texStorage2D(o.TEXTURE_2D,1,$t,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,$t,At.width,At.height,0,It,oe,null));else if(T.isDataTexture)if(he.length>0){j&&Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,$t,he[0].width,he[0].height);for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],j?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,oe,Bt.data):i.texImage2D(o.TEXTURE_2D,Rt,$t,Bt.width,Bt.height,0,It,oe,Bt.data);T.generateMipmaps=!1}else j?(Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,$t,At.width,At.height),Ot&&ft(T,At,It,oe)):i.texImage2D(o.TEXTURE_2D,0,$t,At.width,At.height,0,It,oe,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,$t,he[0].width,he[0].height,At.depth);for(let Rt=0,yt=he.length;Rt<yt;Rt++)if(Bt=he[Rt],T.format!==Li)if(It!==null)if(j){if(Ot)if(T.layerUpdates.size>0){const Qt=Yv(Bt.width,Bt.height,T.format,T.type);for(const de of T.layerUpdates){const Xe=Bt.data.subarray(de*Qt/Bt.data.BYTES_PER_ELEMENT,(de+1)*Qt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,de,Bt.width,Bt.height,1,It,Xe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Bt.width,Bt.height,At.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,$t,Bt.width,Bt.height,At.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ot&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Bt.width,Bt.height,At.depth,It,oe,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,$t,Bt.width,Bt.height,At.depth,0,It,oe,Bt.data)}else{j&&Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,$t,he[0].width,he[0].height);for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],T.format!==Li?It!==null?j?Ot&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,$t,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,oe,Bt.data):i.texImage2D(o.TEXTURE_2D,Rt,$t,Bt.width,Bt.height,0,It,oe,Bt.data)}else if(T.isDataArrayTexture)if(j){if(Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,$t,At.width,At.height,At.depth),Ot)if(T.layerUpdates.size>0){const Rt=Yv(At.width,At.height,T.format,T.type);for(const yt of T.layerUpdates){const Qt=At.data.subarray(yt*Rt/At.data.BYTES_PER_ELEMENT,(yt+1)*Rt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,It,oe,Qt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,It,oe,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,At.width,At.height,At.depth,0,It,oe,At.data);else if(T.isData3DTexture)j?(Dt&&i.texStorage3D(o.TEXTURE_3D,Wt,$t,At.width,At.height,At.depth),Ot&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,It,oe,At.data)):i.texImage3D(o.TEXTURE_3D,0,$t,At.width,At.height,At.depth,0,It,oe,At.data);else if(T.isFramebufferTexture){if(Dt)if(j)i.texStorage2D(o.TEXTURE_2D,Wt,$t,At.width,At.height);else{let Rt=At.width,yt=At.height;for(let Qt=0;Qt<Wt;Qt++)i.texImage2D(o.TEXTURE_2D,Qt,$t,Rt,yt,0,It,oe,null),Rt>>=1,yt>>=1}}else if(he.length>0){if(j&&Dt){const Rt=Se(he[0]);i.texStorage2D(o.TEXTURE_2D,Wt,$t,Rt.width,Rt.height)}for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],j?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,It,oe,Bt):i.texImage2D(o.TEXTURE_2D,Rt,$t,It,oe,Bt);T.generateMipmaps=!1}else if(j){if(Dt){const Rt=Se(At);i.texStorage2D(o.TEXTURE_2D,Wt,$t,Rt.width,Rt.height)}Ot&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,oe,At)}else i.texImage2D(o.TEXTURE_2D,0,$t,It,oe,At);M(T)&&x(gt),jt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function it(N,T,$){if(T.image.length!==6)return;const gt=le(N,T),Et=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+$);const _t=s.get(Et);if(Et.version!==_t.__version||gt===!0){i.activeTexture(o.TEXTURE0+$);const jt=Oe.getPrimaries(Oe.workingColorSpace),Ut=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),kt=T.colorSpace===rr||jt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!Yt&&!At?It[yt]=A(T.image[yt],!0,c.maxCubemapSize):It[yt]=At?T.image[yt].image:T.image[yt],It[yt]=ue(T,It[yt]);const oe=It[0],$t=f.convert(T.format,T.colorSpace),Bt=f.convert(T.type),he=R(T.internalFormat,$t,Bt,T.colorSpace),j=T.isVideoTexture!==!0,Dt=_t.__version===void 0||gt===!0,Ot=Et.dataReady;let Wt=F(T,oe);bt(o.TEXTURE_CUBE_MAP,T);let Rt;if(Yt){j&&Dt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,he,oe.width,oe.height);for(let yt=0;yt<6;yt++){Rt=It[yt].mipmaps;for(let Qt=0;Qt<Rt.length;Qt++){const de=Rt[Qt];T.format!==Li?$t!==null?j?Ot&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,de.width,de.height,$t,de.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,he,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,de.width,de.height,$t,Bt,de.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,he,de.width,de.height,0,$t,Bt,de.data)}}}else{if(Rt=T.mipmaps,j&&Dt){Rt.length>0&&Wt++;const yt=Se(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,he,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){j?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,$t,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,It[yt].width,It[yt].height,0,$t,Bt,It[yt].data);for(let Qt=0;Qt<Rt.length;Qt++){const Xe=Rt[Qt].image[yt].image;j?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,Xe.width,Xe.height,$t,Bt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,he,Xe.width,Xe.height,0,$t,Bt,Xe.data)}}else{j?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$t,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,$t,Bt,It[yt]);for(let Qt=0;Qt<Rt.length;Qt++){const de=Rt[Qt];j?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,$t,Bt,de.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,he,$t,Bt,de.image[yt])}}}M(T)&&x(o.TEXTURE_CUBE_MAP),_t.__version=Et.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Tt(N,T,$,gt,Et,_t){const jt=f.convert($.format,$.colorSpace),Ut=f.convert($.type),kt=R($.internalFormat,jt,Ut,$.colorSpace),Yt=s.get(T),At=s.get($);if(At.__renderTarget=T,!Yt.__hasExternalTextures){const It=Math.max(1,T.width>>_t),oe=Math.max(1,T.height>>_t);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,_t,kt,It,oe,T.depth,0,jt,Ut,null):i.texImage2D(Et,_t,kt,It,oe,0,jt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Et,At.__webglTexture,0,re(T)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Et,At.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(N,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const gt=T.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,_t=w(T.stencilBuffer,Et),jt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=re(T);Mt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,_t,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,_t,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,_t,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,N)}else{const gt=T.textures;for(let Et=0;Et<gt.length;Et++){const _t=gt[Et],jt=f.convert(_t.format,_t.colorSpace),Ut=f.convert(_t.type),kt=R(_t.internalFormat,jt,Ut,_t.colorSpace),Yt=re(T);$&&Mt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,kt,T.width,T.height):Mt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,kt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,kt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),rt(T.depthTexture,0);const Et=gt.__webglTexture,_t=re(T);if(T.depthTexture.format===gl)Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(T.depthTexture.format===_l)Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function St(N){const T=s.get(N),$=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=gt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const gt=N.texture.mipmaps;gt&&gt.length>0?Ct(T.__webglFramebuffer[0],N):Ct(T.__webglFramebuffer,N)}else if($){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),Lt(T.__webglDepthbuffer[gt],N,!1);else{const Et=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,_t)}}else{const gt=N.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const Et=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,_t)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(N,T,$){const gt=s.get(N);T!==void 0&&Tt(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&St(N)}function H(N){const T=N.texture,$=s.get(N),gt=s.get(T);N.addEventListener("dispose",I);const Et=N.textures,_t=N.isWebGLCubeRenderTarget===!0,jt=Et.length>1;if(jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),_t){$.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ut]=[];for(let kt=0;kt<T.mipmaps.length;kt++)$.__webglFramebuffer[Ut][kt]=o.createFramebuffer()}else $.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)$.__webglFramebuffer[Ut]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Ut=0,kt=Et.length;Ut<kt;Ut++){const Yt=s.get(Et[Ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Mt(N)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Et.length;Ut++){const kt=Et[Ut];$.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Ut]);const Yt=f.convert(kt.format,kt.colorSpace),At=f.convert(kt.type),It=R(kt.internalFormat,Yt,At,kt.colorSpace,N.isXRRenderTarget===!0),oe=re(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,oe,It,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,$.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt($.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),bt(o.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Tt($.__webglFramebuffer[Ut][kt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,kt);else Tt($.__webglFramebuffer[Ut],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(T)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Ut=0,kt=Et.length;Ut<kt;Ut++){const Yt=Et[Ut],At=s.get(Yt);let It=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,At.__webglTexture),bt(It,Yt),Tt($.__webglFramebuffer,N,Yt,o.COLOR_ATTACHMENT0+Ut,It,0),M(Yt)&&x(It)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,gt.__webglTexture),bt(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Tt($.__webglFramebuffer[kt],N,T,o.COLOR_ATTACHMENT0,Ut,kt);else Tt($.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Ut,0);M(T)&&x(Ut),i.unbindTexture()}N.depthBuffer&&St(N)}function De(N){const T=N.textures;for(let $=0,gt=T.length;$<gt;$++){const Et=T[$];if(M(Et)){const _t=L(N),jt=s.get(Et).__webglTexture;i.bindTexture(_t,jt),x(_t),i.unbindTexture()}}}const te=[],Jt=[];function zt(N){if(N.samples>0){if(Mt(N)===!1){const T=N.textures,$=N.width,gt=N.height;let Et=o.COLOR_BUFFER_BIT;const _t=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(N),Ut=T.length>1;if(Ut)for(let Yt=0;Yt<T.length;Yt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const kt=N.texture.mipmaps;kt&&kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Yt]);const At=s.get(T[Yt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,$,gt,0,0,$,gt,Et,o.NEAREST),g===!0&&(te.length=0,Jt.length=0,te.push(o.COLOR_ATTACHMENT0+Yt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(te.push(_t),Jt.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,te))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let Yt=0;Yt<T.length;Yt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Yt]);const At=s.get(T[Yt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function re(N){return Math.min(c.maxSamples,N.samples)}function Mt(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(N){const T=d.render.frame;_.get(N)!==T&&(_.set(N,T),N.update())}function ue(N,T){const $=N.colorSpace,gt=N.format,Et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==so&&$!==rr&&(Oe.getTransfer($)===je?(gt!==Li||Et!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=nt,this.setTexture2D=rt,this.setTexture2DArray=k,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=qt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Mt}function kC(o,e){function i(s,c=rr){let f;const d=Oe.getTransfer(c);if(s===Ma)return o.UNSIGNED_BYTE;if(s===Yp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Wp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Gx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Vx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Fx)return o.BYTE;if(s===Hx)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===jp)return o.INT;if(s===Kr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Ml)return o.HALF_FLOAT;if(s===kx)return o.ALPHA;if(s===Xx)return o.RGB;if(s===Li)return o.RGBA;if(s===gl)return o.DEPTH_COMPONENT;if(s===_l)return o.DEPTH_STENCIL;if(s===Zp)return o.RED;if(s===Kp)return o.RED_INTEGER;if(s===qx)return o.RG;if(s===Qp)return o.RG_INTEGER;if(s===Jp)return o.RGBA_INTEGER;if(s===xu||s===yu||s===Su||s===Mu)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===xu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===yu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Su)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===xu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===yu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Su)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===up||s===fp||s===dp||s===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===pp||s===mp||s===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===pp||s===mp)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===_p||s===vp||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===_p)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===vp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===bp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===wp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Up||s===Np||s===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Up)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Op||s===zp||s===Pp||s===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(s===zp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Pp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const XC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qC=`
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

}`;class jC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new ry(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Qi({vertexShader:XC,fragmentShader:qC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new co(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YC extends lo{constructor(e,i){super();const s=this;let c=null,f=1,d=null,h="local-floor",g=1,m=null,_=null,p=null,y=null,S=null,E=null;const A=typeof XRWebGLBinding<"u",M=new jC,x={},L=i.getContextAttributes();let R=null,w=null;const F=[],P=[],I=new He;let Y=null;const U=new Di;U.viewport=new tn;const D=new Di;D.viewport=new tn;const G=[U,D],nt=new pb;let lt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let it=F[V];return it===void 0&&(it=new Fh,F[V]=it),it.getTargetRaySpace()},this.getControllerGrip=function(V){let it=F[V];return it===void 0&&(it=new Fh,F[V]=it),it.getGripSpace()},this.getHand=function(V){let it=F[V];return it===void 0&&(it=new Fh,F[V]=it),it.getHandSpace()};function rt(V){const it=P.indexOf(V.inputSource);if(it===-1)return;const Tt=F[it];Tt!==void 0&&(Tt.update(V.inputSource,V.frame,m||d),Tt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){c.removeEventListener("select",rt),c.removeEventListener("selectstart",rt),c.removeEventListener("selectend",rt),c.removeEventListener("squeeze",rt),c.removeEventListener("squeezestart",rt),c.removeEventListener("squeezeend",rt),c.removeEventListener("end",k),c.removeEventListener("inputsourceschange",ut);for(let V=0;V<F.length;V++){const it=P[V];it!==null&&(P[V]=null,F[V].disconnect(it))}lt=null,ct=null,M.reset();for(const V in x)delete x[V];e.setRenderTarget(R),S=null,y=null,p=null,c=null,w=null,ft.stop(),s.isPresenting=!1,e.setPixelRatio(Y),e.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){f=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){h=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(V){m=V},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(c,i)),p},this.getFrame=function(){return E},this.getSession=function(){return c},this.setSession=async function(V){if(c=V,c!==null){if(R=e.getRenderTarget(),c.addEventListener("select",rt),c.addEventListener("selectstart",rt),c.addEventListener("selectend",rt),c.addEventListener("squeeze",rt),c.addEventListener("squeezestart",rt),c.addEventListener("squeezeend",rt),c.addEventListener("end",k),c.addEventListener("inputsourceschange",ut),L.xrCompatible!==!0&&await i.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(I),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,Ct=null;L.depth&&(Ct=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=L.stencil?_l:gl,Lt=L.stencil?ml:Kr);const St={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(St),c.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),w=new Qr(y.textureWidth,y.textureHeight,{format:Li,type:Ma,depthTexture:new ay(y.textureWidth,y.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Tt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(c,i,Tt),c.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),w=new Qr(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await c.requestReferenceSpace(h),ft.setContext(c),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ut(V){for(let it=0;it<V.removed.length;it++){const Tt=V.removed[it],Lt=P.indexOf(Tt);Lt>=0&&(P[Lt]=null,F[Lt].disconnect(Tt))}for(let it=0;it<V.added.length;it++){const Tt=V.added[it];let Lt=P.indexOf(Tt);if(Lt===-1){for(let St=0;St<F.length;St++)if(St>=P.length){P.push(Tt),Lt=St;break}else if(P[St]===null){P[St]=Tt,Lt=St;break}if(Lt===-1)break}const Ct=F[Lt];Ct&&Ct.connect(Tt)}}const Z=new ot,mt=new ot;function X(V,it,Tt){Z.setFromMatrixPosition(it.matrixWorld),mt.setFromMatrixPosition(Tt.matrixWorld);const Lt=Z.distanceTo(mt),Ct=it.projectionMatrix.elements,St=Tt.projectionMatrix.elements,qt=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),De=(Ct[9]+1)/Ct[5],te=(Ct[9]-1)/Ct[5],Jt=(Ct[8]-1)/Ct[0],zt=(St[8]+1)/St[0],re=qt*Jt,Mt=qt*zt,Gt=Lt/(-Jt+zt),ue=Gt*-Jt;if(it.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ue),V.translateZ(Gt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ct[10]===-1)V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Se=qt+Gt,N=H+Gt,T=re-ue,$=Mt+(Lt-ue),gt=De*H/N*Se,Et=te*H/N*Se;V.projectionMatrix.makePerspective(T,$,gt,Et,Se,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function pt(V,it){it===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(it.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(c===null)return;let it=V.near,Tt=V.far;M.texture!==null&&(M.depthNear>0&&(it=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),nt.near=D.near=U.near=it,nt.far=D.far=U.far=Tt,(lt!==nt.near||ct!==nt.far)&&(c.updateRenderState({depthNear:nt.near,depthFar:nt.far}),lt=nt.near,ct=nt.far),nt.layers.mask=V.layers.mask|6,U.layers.mask=nt.layers.mask&3,D.layers.mask=nt.layers.mask&5;const Lt=V.parent,Ct=nt.cameras;pt(nt,Lt);for(let St=0;St<Ct.length;St++)pt(Ct[St],Lt);Ct.length===2?X(nt,U,D):nt.projectionMatrix.copy(U.projectionMatrix),bt(V,nt,Lt)};function bt(V,it,Tt){Tt===null?V.matrix.copy(it.matrixWorld):(V.matrix.copy(Tt.matrixWorld),V.matrix.invert(),V.matrix.multiply(it.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bp*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(V){g=V,y!==null&&(y.fixedFoveation=V),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=V)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(nt)},this.getCameraTexture=function(V){return x[V]};let le=null;function O(V,it){if(_=it.getViewerPose(m||d),E=it,_!==null){const Tt=_.views;S!==null&&(e.setRenderTargetFramebuffer(w,S.framebuffer),e.setRenderTarget(w));let Lt=!1;Tt.length!==nt.cameras.length&&(nt.cameras.length=0,Lt=!0);for(let H=0;H<Tt.length;H++){const De=Tt[H];let te=null;if(S!==null)te=S.getViewport(De);else{const zt=p.getViewSubImage(y,De);te=zt.viewport,H===0&&(e.setRenderTargetTextures(w,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(w))}let Jt=G[H];Jt===void 0&&(Jt=new Di,Jt.layers.enable(H),Jt.viewport=new tn,G[H]=Jt),Jt.matrix.fromArray(De.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(De.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(te.x,te.y,te.width,te.height),H===0&&(nt.matrix.copy(Jt.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Lt===!0&&nt.cameras.push(Jt)}const Ct=c.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&A){p=s.getBinding();const H=p.getDepthInformation(Tt[0]);H&&H.isValid&&H.texture&&M.init(H,c.renderState)}if(Ct&&Ct.includes("camera-access")&&A){e.state.unbindTexture(),p=s.getBinding();for(let H=0;H<Tt.length;H++){const De=Tt[H].camera;if(De){let te=x[De];te||(te=new ry,x[De]=te);const Jt=p.getCameraImage(De);te.sourceTexture=Jt}}}}for(let Tt=0;Tt<F.length;Tt++){const Lt=P[Tt],Ct=F[Tt];Lt!==null&&Ct!==void 0&&Ct.update(Lt,it,m||d)}le&&le(V,it),it.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:it}),E=null}const ft=new oy;ft.setAnimationLoop(O),this.setAnimationLoop=function(V){le=V},this.dispose=function(){}}}const Gr=new Ea,WC=new _n;function ZC(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,ty(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function c(M,x,L,R,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(M,x):x.isMeshToonMaterial?(f(M,x),p(M,x)):x.isMeshPhongMaterial?(f(M,x),_(M,x)):x.isMeshStandardMaterial?(f(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,w)):x.isMeshMatcapMaterial?(f(M,x),E(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),A(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?g(M,x,L,R):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Wn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Wn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const L=e.get(x),R=L.envMap,w=L.envMapRotation;R&&(M.envMap.value=R,Gr.copy(w),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),M.envMapRotation.value.setFromMatrix4(WC.makeRotationFromEuler(Gr)),M.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,L,R){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*L,M.scale.value=R*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,L){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function A(M,x){const L=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function KC(o,e,i,s){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,R){const w=R.program;s.uniformBlockBinding(L,w)}function m(L,R){let w=c[L.id];w===void 0&&(E(L),w=_(L),c[L.id]=w,L.addEventListener("dispose",M));const F=R.program;s.updateUBOMapping(L,F);const P=e.render.frame;f[L.id]!==P&&(y(L),f[L.id]=P)}function _(L){const R=p();L.__bindingPointIndex=R;const w=o.createBuffer(),F=L.__size,P=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,F,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,w),w}function p(){for(let L=0;L<h;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const R=c[L.id],w=L.uniforms,F=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let P=0,I=w.length;P<I;P++){const Y=Array.isArray(w[P])?w[P]:[w[P]];for(let U=0,D=Y.length;U<D;U++){const G=Y[U];if(S(G,P,U,F)===!0){const nt=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value];let ct=0;for(let rt=0;rt<lt.length;rt++){const k=lt[rt],ut=A(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,nt+ct,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,ct),ct+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,R,w,F){const P=L.value,I=R+"_"+w;if(F[I]===void 0)return typeof P=="number"||typeof P=="boolean"?F[I]=P:F[I]=P.clone(),!0;{const Y=F[I];if(typeof P=="number"||typeof P=="boolean"){if(Y!==P)return F[I]=P,!0}else if(Y.equals(P)===!1)return Y.copy(P),!0}return!1}function E(L){const R=L.uniforms;let w=0;const F=16;for(let I=0,Y=R.length;I<Y;I++){const U=Array.isArray(R[I])?R[I]:[R[I]];for(let D=0,G=U.length;D<G;D++){const nt=U[D],lt=Array.isArray(nt.value)?nt.value:[nt.value];for(let ct=0,rt=lt.length;ct<rt;ct++){const k=lt[ct],ut=A(k),Z=w%F,mt=Z%ut.boundary,X=Z+mt;w+=mt,X!==0&&F-X<ut.storage&&(w+=F-X),nt.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=w,w+=ut.storage}}}const P=w%F;return P>0&&(w+=F-P),L.__size=w,L.__cache={},this}function A(L){const R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function M(L){const R=L.target;R.removeEventListener("dispose",M);const w=d.indexOf(R.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(c[R.id]),delete c[R.id],delete f[R.id]}function x(){for(const L in c)o.deleteBuffer(c[L]);d=[],c={},f={}}return{bind:g,update:m,dispose:x}}class QC{constructor(e={}){const{canvas:i=UT(),context:s=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,x=null;const L=[],R=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let F=!1;this._outputColorSpace=xi;let P=0,I=0,Y=null,U=-1,D=null;const G=new tn,nt=new tn;let lt=null;const ct=new Ye(0);let rt=0,k=i.width,ut=i.height,Z=1,mt=null,X=null;const pt=new tn(0,0,k,ut),bt=new tn(0,0,k,ut);let le=!1;const O=new iy;let ft=!1,V=!1;const it=new _n,Tt=new ot,Lt=new tn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function qt(){return Y===null?Z:1}let H=s;function De(C,J){return i.getContext(C,J)}try{const C={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",Ot,!1),i.addEventListener("webglcontextrestored",Wt,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),H===null){const J="webgl2";if(H=De(J,C),H===null)throw De(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let te,Jt,zt,re,Mt,Gt,ue,Se,N,T,$,gt,Et,_t,jt,Ut,kt,Yt,At,It,oe,$t,Bt,he;function j(){te=new oR(H),te.init(),$t=new kC(H,te),Jt=new tR(H,te,e,$t),zt=new GC(H,te),Jt.reversedDepthBuffer&&y&&zt.buffers.depth.setReversed(!0),re=new uR(H),Mt=new CC,Gt=new VC(H,te,zt,Mt,Jt,$t,re),ue=new nR(w),Se=new sR(w),N=new gb(H),Bt=new J2(H,N),T=new lR(H,N,re,Bt),$=new dR(H,T,N,re),At=new fR(H,Jt,Gt),Ut=new eR(Mt),gt=new RC(w,ue,Se,te,Jt,Bt,Ut),Et=new ZC(w,Mt),_t=new DC,jt=new PC(te),Yt=new Q2(w,ue,Se,zt,$,S,g),kt=new FC(w,$,Jt),he=new KC(H,re,Jt,zt),It=new $2(H,te,re),oe=new cR(H,te,re),re.programs=gt.programs,w.capabilities=Jt,w.extensions=te,w.properties=Mt,w.renderLists=_t,w.shadowMap=kt,w.state=zt,w.info=re}j();const Dt=new YC(w,H);this.xr=Dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(k,ut,!1))},this.getSize=function(C){return C.set(k,ut)},this.setSize=function(C,J,dt=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,ut=J,i.width=Math.floor(C*Z),i.height=Math.floor(J*Z),dt===!0&&(i.style.width=C+"px",i.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(k*Z,ut*Z).floor()},this.setDrawingBufferSize=function(C,J,dt){k=C,ut=J,Z=dt,i.width=Math.floor(C*dt),i.height=Math.floor(J*dt),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,J,dt,ht){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,J,dt,ht),zt.viewport(G.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,J,dt,ht){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,J,dt,ht),zt.scissor(nt.copy(bt).multiplyScalar(Z).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){zt.setScissorTest(le=C)},this.setOpaqueSort=function(C){mt=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,dt=!0){let ht=0;if(C){let tt=!1;if(Y!==null){const wt=Y.texture.format;tt=wt===Jp||wt===Qp||wt===Kp}if(tt){const wt=Y.texture.type,Ft=wt===Ma||wt===Kr||wt===pl||wt===ml||wt===Yp||wt===Wp,Vt=Yt.getClearColor(),Nt=Yt.getClearAlpha(),Zt=Vt.r,se=Vt.g,ie=Vt.b;Ft?(E[0]=Zt,E[1]=se,E[2]=ie,E[3]=Nt,H.clearBufferuiv(H.COLOR,0,E)):(A[0]=Zt,A[1]=se,A[2]=ie,A[3]=Nt,H.clearBufferiv(H.COLOR,0,A))}else ht|=H.COLOR_BUFFER_BIT}J&&(ht|=H.DEPTH_BUFFER_BIT),dt&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ot,!1),i.removeEventListener("webglcontextrestored",Wt,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),Yt.dispose(),_t.dispose(),jt.dispose(),Mt.dispose(),ue.dispose(),Se.dispose(),$.dispose(),Bt.dispose(),he.dispose(),gt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",pn),Dt.removeEventListener("sessionend",Dn),Ji.stop()};function Ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const C=re.autoReset,J=kt.enabled,dt=kt.autoUpdate,ht=kt.needsUpdate,tt=kt.type;j(),re.autoReset=C,kt.enabled=J,kt.autoUpdate=dt,kt.needsUpdate=ht,kt.type=tt}function Rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yt(C){const J=C.target;J.removeEventListener("dispose",yt),Qt(J)}function Qt(C){de(C),Mt.remove(C)}function de(C){const J=Mt.get(C).programs;J!==void 0&&(J.forEach(function(dt){gt.releaseProgram(dt)}),C.isShaderMaterial&&gt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,dt,ht,tt,wt){J===null&&(J=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=Cl(C,J,dt,ht,tt);zt.setMaterial(ht,Ft);let Nt=dt.index,Zt=1;if(ht.wireframe===!0){if(Nt=T.getWireframeAttribute(dt),Nt===void 0)return;Zt=2}const se=dt.drawRange,ie=dt.attributes.position;let Me=se.start*Zt,Be=(se.start+se.count)*Zt;wt!==null&&(Me=Math.max(Me,wt.start*Zt),Be=Math.min(Be,(wt.start+wt.count)*Zt)),Nt!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Nt.count)):ie!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,ie.count));const Je=Be-Me;if(Je<0||Je===1/0)return;Bt.setup(tt,ht,Vt,dt,Nt);let ze,Ue=It;if(Nt!==null&&(ze=N.get(Nt),Ue=oe,Ue.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(zt.setLineWidth(ht.wireframeLinewidth*qt()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(tt.isLine){let ae=ht.linewidth;ae===void 0&&(ae=1),zt.setLineWidth(ae*qt()),tt.isLineSegments?Ue.setMode(H.LINES):tt.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else tt.isPoints?Ue.setMode(H.POINTS):tt.isSprite&&Ue.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)xl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ae=tt._multiDrawStarts,Pe=tt._multiDrawCounts,xe=tt._multiDrawCount,mn=Nt?N.get(Nt).bytesPerElement:1,Zn=Mt.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<xe;Ne++)Zn.setValue(H,"_gl_DrawID",Ne),Ue.render(ae[Ne]/mn,Pe[Ne])}else if(tt.isInstancedMesh)Ue.renderInstances(Me,Je,tt.count);else if(dt.isInstancedBufferGeometry){const ae=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Pe=Math.min(dt.instanceCount,ae);Ue.renderInstances(Me,Je,Pe)}else Ue.render(Me,Je)};function Xe(C,J,dt){C.transparent===!0&&C.side===Wi&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,li(C,J,dt),C.side=ur,C.needsUpdate=!0,li(C,J,dt),C.side=Wi):li(C,J,dt)}this.compile=function(C,J,dt=null){dt===null&&(dt=C),x=jt.get(dt),x.init(J),R.push(x),dt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),C!==dt&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ht=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const wt=tt.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){const Vt=wt[Ft];Xe(Vt,dt,tt),ht.add(Vt)}else Xe(wt,dt,tt),ht.add(wt)}),x=R.pop(),ht},this.compileAsync=function(C,J,dt=null){const ht=this.compile(C,J,dt);return new Promise(tt=>{function wt(){if(ht.forEach(function(Ft){Mt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(C);return}setTimeout(wt,10)}te.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let be=null;function en(C){be&&be(C)}function pn(){Ji.stop()}function Dn(){Ji.start()}const Ji=new oy;Ji.setAnimationLoop(en),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(C){be=C,Dt.setAnimationLoop(C),C===null?Ji.stop():Ji.start()},Dt.addEventListener("sessionstart",pn),Dt.addEventListener("sessionend",Dn),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(J),J=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,J,Y),x=jt.get(C,R.length),x.init(J),R.push(x),it.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O.setFromProjectionMatrix(it,Zi,J.reversedDepth),V=this.localClippingEnabled,ft=Ut.init(this.clippingPlanes,V),M=_t.get(C,L.length),M.init(),L.push(M),Dt.enabled===!0&&Dt.isPresenting===!0){const wt=w.xr.getDepthSensingMesh();wt!==null&&fo(wt,J,-1/0,w.sortObjects)}fo(C,J,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(mt,X),St=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,St&&Yt.addToRenderList(M,C),this.info.render.frame++,ft===!0&&Ut.beginShadows();const dt=x.state.shadowsArray;kt.render(dt,C,J),ft===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(x.setupLights(),J.isArrayCamera){const wt=J.cameras;if(tt.length>0)for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Nt=wt[Ft];dr(ht,tt,C,Nt)}St&&Yt.render(C);for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Nt=wt[Ft];Rl(M,C,Nt,Nt.viewport)}}else tt.length>0&&dr(ht,tt,C,J),St&&Yt.render(C),Rl(M,C,J);Y!==null&&I===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),C.isScene===!0&&C.onAfterRender(w,C,J),Bt.resetDefaultState(),U=-1,D=null,R.pop(),R.length>0?(x=R[R.length-1],ft===!0&&Ut.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function fo(C,J,dt,ht){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)dt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||O.intersectsSprite(C)){ht&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);const Ft=$.update(C),Vt=C.material;Vt.visible&&M.push(C,Ft,Vt,dt,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||O.intersectsObject(C))){const Ft=$.update(C),Vt=C.material;if(ht&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Lt.copy(Ft.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Vt)){const Nt=Ft.groups;for(let Zt=0,se=Nt.length;Zt<se;Zt++){const ie=Nt[Zt],Me=Vt[ie.materialIndex];Me&&Me.visible&&M.push(C,Ft,Me,dt,Lt.z,ie)}}else Vt.visible&&M.push(C,Ft,Vt,dt,Lt.z,null)}}const wt=C.children;for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++)fo(wt[Ft],J,dt,ht)}function Rl(C,J,dt,ht){const tt=C.opaque,wt=C.transmissive,Ft=C.transparent;x.setupLightsView(dt),ft===!0&&Ut.setGlobalState(w.clippingPlanes,dt),ht&&zt.viewport(G.copy(ht)),tt.length>0&&$i(tt,J,dt),wt.length>0&&$i(wt,J,dt),Ft.length>0&&$i(Ft,J,dt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function dr(C,J,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ht.id]===void 0&&(x.state.transmissionRenderTarget[ht.id]=new Qr(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ml:Ma,minFilter:Wr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const wt=x.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||G;wt.setSize(Ft.z*w.transmissionResolutionScale,Ft.w*w.transmissionResolutionScale);const Vt=w.getRenderTarget(),Nt=w.getActiveCubeFace(),Zt=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(ct),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),St&&Yt.render(dt);const se=w.toneMapping;w.toneMapping=cr;const ie=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),x.setupLightsView(ht),ft===!0&&Ut.setGlobalState(w.clippingPlanes,ht),$i(C,dt,ht),Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,Je=J.length;Be<Je;Be++){const ze=J[Be],Ue=ze.object,ae=ze.geometry,Pe=ze.material,xe=ze.group;if(Pe.side===Wi&&Ue.layers.test(ht.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,hr(Ue,dt,ht,ae,Pe,xe),Pe.side=mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt))}w.setRenderTarget(Vt,Nt,Zt),w.setClearColor(ct,rt),ie!==void 0&&(ht.viewport=ie),w.toneMapping=se}function $i(C,J,dt){const ht=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,wt=C.length;tt<wt;tt++){const Ft=C[tt],Vt=Ft.object,Nt=Ft.geometry,Zt=Ft.group;let se=Ft.material;se.allowOverride===!0&&ht!==null&&(se=ht),Vt.layers.test(dt.layers)&&hr(Vt,J,dt,Nt,se,Zt)}}function hr(C,J,dt,ht,tt,wt){C.onBeforeRender(w,J,dt,ht,tt,wt),C.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(w,J,dt,ht,C,wt),tt.transparent===!0&&tt.side===Wi&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,w.renderBufferDirect(dt,J,ht,tt,C,wt),tt.side=ur,tt.needsUpdate=!0,w.renderBufferDirect(dt,J,ht,tt,C,wt),tt.side=Wi):w.renderBufferDirect(dt,J,ht,tt,C,wt),C.onAfterRender(w,J,dt,ht,tt,wt)}function li(C,J,dt){J.isScene!==!0&&(J=Ct);const ht=Mt.get(C),tt=x.state.lights,wt=x.state.shadowsArray,Ft=tt.state.version,Vt=gt.getParameters(C,tt.state,wt,J,dt),Nt=gt.getProgramCacheKey(Vt);let Zt=ht.programs;ht.environment=C.isMeshStandardMaterial?J.environment:null,ht.fog=J.fog,ht.envMap=(C.isMeshStandardMaterial?Se:ue).get(C.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",yt),Zt=new Map,ht.programs=Zt);let se=Zt.get(Nt);if(se!==void 0){if(ht.currentProgram===se&&ht.lightsStateVersion===Ft)return Ta(C,Vt),se}else Vt.uniforms=gt.getUniforms(C),C.onBeforeCompile(Vt,w),se=gt.acquireProgram(Vt,Nt),Zt.set(Nt,se),ht.uniforms=Vt.uniforms;const ie=ht.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ie.clippingPlanes=Ut.uniform),Ta(C,Vt),ht.needsLights=wl(C),ht.lightsStateVersion=Ft,ht.needsLights&&(ie.ambientLightColor.value=tt.state.ambient,ie.lightProbe.value=tt.state.probe,ie.directionalLights.value=tt.state.directional,ie.directionalLightShadows.value=tt.state.directionalShadow,ie.spotLights.value=tt.state.spot,ie.spotLightShadows.value=tt.state.spotShadow,ie.rectAreaLights.value=tt.state.rectArea,ie.ltc_1.value=tt.state.rectAreaLTC1,ie.ltc_2.value=tt.state.rectAreaLTC2,ie.pointLights.value=tt.state.point,ie.pointLightShadows.value=tt.state.pointShadow,ie.hemisphereLights.value=tt.state.hemi,ie.directionalShadowMap.value=tt.state.directionalShadowMap,ie.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ie.spotShadowMap.value=tt.state.spotShadowMap,ie.spotLightMatrix.value=tt.state.spotLightMatrix,ie.spotLightMap.value=tt.state.spotLightMap,ie.pointShadowMap.value=tt.state.pointShadowMap,ie.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=se,ht.uniformsList=null,se}function pr(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=Eu.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Ta(C,J){const dt=Mt.get(C);dt.outputColorSpace=J.outputColorSpace,dt.batching=J.batching,dt.batchingColor=J.batchingColor,dt.instancing=J.instancing,dt.instancingColor=J.instancingColor,dt.instancingMorph=J.instancingMorph,dt.skinning=J.skinning,dt.morphTargets=J.morphTargets,dt.morphNormals=J.morphNormals,dt.morphColors=J.morphColors,dt.morphTargetsCount=J.morphTargetsCount,dt.numClippingPlanes=J.numClippingPlanes,dt.numIntersection=J.numClipIntersection,dt.vertexAlphas=J.vertexAlphas,dt.vertexTangents=J.vertexTangents,dt.toneMapping=J.toneMapping}function Cl(C,J,dt,ht,tt){J.isScene!==!0&&(J=Ct),Gt.resetTextureUnits();const wt=J.fog,Ft=ht.isMeshStandardMaterial?J.environment:null,Vt=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:so,Nt=(ht.isMeshStandardMaterial?Se:ue).get(ht.envMap||Ft),Zt=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,se=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ie=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Be=!!dt.morphAttributes.color;let Je=cr;ht.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Je=w.toneMapping);const ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,ae=Mt.get(ht),Pe=x.state.lights;if(ft===!0&&(V===!0||C!==D)){const an=C===D&&ht.id===U;Ut.setState(ht,C,an)}let xe=!1;ht.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Pe.state.version||ae.outputColorSpace!==Vt||tt.isBatchedMesh&&ae.batching===!1||!tt.isBatchedMesh&&ae.batching===!0||tt.isBatchedMesh&&ae.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ae.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ae.instancing===!1||!tt.isInstancedMesh&&ae.instancing===!0||tt.isSkinnedMesh&&ae.skinning===!1||!tt.isSkinnedMesh&&ae.skinning===!0||tt.isInstancedMesh&&ae.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ae.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ae.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ae.instancingMorph===!1&&tt.morphTexture!==null||ae.envMap!==Nt||ht.fog===!0&&ae.fog!==wt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Ut.numPlanes||ae.numIntersection!==Ut.numIntersection)||ae.vertexAlphas!==Zt||ae.vertexTangents!==se||ae.morphTargets!==ie||ae.morphNormals!==Me||ae.morphColors!==Be||ae.toneMapping!==Je||ae.morphTargetsCount!==Ue)&&(xe=!0):(xe=!0,ae.__version=ht.version);let mn=ae.currentProgram;xe===!0&&(mn=li(ht,J,tt));let Zn=!1,Ne=!1,ba=!1;const Ze=mn.getUniforms(),Pn=ae.uniforms;if(zt.useProgram(mn.program)&&(Zn=!0,Ne=!0,ba=!0),ht.id!==U&&(U=ht.id,Ne=!0),Zn||D!==C){zt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",C.projectionMatrix),Ze.setValue(H,"viewMatrix",C.matrixWorldInverse);const Un=Ze.map.cameraPosition;Un!==void 0&&Un.setValue(H,Tt.setFromMatrixPosition(C.matrixWorld)),Jt.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,Ne=!0,ba=!0)}if(tt.isSkinnedMesh){Ze.setOptional(H,tt,"bindMatrix"),Ze.setOptional(H,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(H,"boneTexture",an.boneTexture,Gt))}tt.isBatchedMesh&&(Ze.setOptional(H,tt,"batchingTexture"),Ze.setValue(H,"batchingTexture",tt._matricesTexture,Gt),Ze.setOptional(H,tt,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",tt._indirectTexture,Gt),Ze.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",tt._colorsTexture,Gt));const ln=dt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&At.update(tt,dt,mn),(Ne||ae.receiveShadow!==tt.receiveShadow)&&(ae.receiveShadow=tt.receiveShadow,Ze.setValue(H,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Pn.envMap.value=Nt,Pn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&J.environment!==null&&(Pn.envMapIntensity.value=J.environmentIntensity),Ne&&(Ze.setValue(H,"toneMappingExposure",w.toneMappingExposure),ae.needsLights&&Pu(Pn,ba),wt&&ht.fog===!0&&Et.refreshFogUniforms(Pn,wt),Et.refreshMaterialUniforms(Pn,ht,Z,ut,x.state.transmissionRenderTarget[C.id]),Eu.upload(H,pr(ae),Pn,Gt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Eu.upload(H,pr(ae),Pn,Gt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ze.setValue(H,"center",tt.center),Ze.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Ze.setValue(H,"normalMatrix",tt.normalMatrix),Ze.setValue(H,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const an=ht.uniformsGroups;for(let Un=0,$r=an.length;Un<$r;Un++){const zi=an[Un];he.update(zi,mn),he.bind(zi,mn)}}return mn}function Pu(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function wl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,J,dt){const ht=Mt.get(C);ht.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Mt.get(C.texture).__webglTexture=J,Mt.get(C.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const dt=Mt.get(C);dt.__webglFramebuffer=J,dt.__useDefaultFramebuffer=J===void 0};const ho=H.createFramebuffer();this.setRenderTarget=function(C,J=0,dt=0){Y=C,P=J,I=dt;let ht=!0,tt=null,wt=!1,Ft=!1;if(C){const Nt=Mt.get(C);if(Nt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Nt.__webglFramebuffer===void 0)Gt.setupRenderTarget(C);else if(Nt.__hasExternalTextures)Gt.rebindTextures(C,Mt.get(C.texture).__webglTexture,Mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ie=C.depthTexture;if(Nt.__boundDepthTexture!==ie){if(ie!==null&&Mt.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(C)}}const Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);const se=Mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(se[J])?tt=se[J][dt]:tt=se[J],wt=!0):C.samples>0&&Gt.useMultisampledRTT(C)===!1?tt=Mt.get(C).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[dt]:tt=se,G.copy(C.viewport),nt.copy(C.scissor),lt=C.scissorTest}else G.copy(pt).multiplyScalar(Z).floor(),nt.copy(bt).multiplyScalar(Z).floor(),lt=le;if(dt!==0&&(tt=ho),zt.bindFramebuffer(H.FRAMEBUFFER,tt)&&ht&&zt.drawBuffers(C,tt),zt.viewport(G),zt.scissor(nt),zt.setScissorTest(lt),wt){const Nt=Mt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Nt.__webglTexture,dt)}else if(Ft){const Nt=J;for(let Zt=0;Zt<C.textures.length;Zt++){const se=Mt.get(C.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,se.__webglTexture,dt,Nt)}}else if(C!==null&&dt!==0){const Nt=Mt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,dt)}U=-1},this.readRenderTargetPixels=function(C,J,dt,ht,tt,wt,Ft,Vt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt){zt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const Zt=C.textures[Vt],se=Zt.format,ie=Zt.type;if(!Jt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-ht&&dt>=0&&dt<=C.height-tt&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(J,dt,ht,tt,$t.convert(se),$t.convert(ie),wt))}finally{const Zt=Y!==null?Mt.get(Y).__webglFramebuffer:null;zt.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,J,dt,ht,tt,wt,Ft,Vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt)if(J>=0&&J<=C.width-ht&&dt>=0&&dt<=C.height-tt){zt.bindFramebuffer(H.FRAMEBUFFER,Nt);const Zt=C.textures[Vt],se=Zt.format,ie=Zt.type;if(!Jt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(J,dt,ht,tt,$t.convert(se),$t.convert(ie),0);const Be=Y!==null?Mt.get(Y).__webglFramebuffer:null;zt.bindFramebuffer(H.FRAMEBUFFER,Be);const Je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await NT(H,Je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.deleteBuffer(Me),H.deleteSync(Je),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,dt=0){const ht=Math.pow(2,-dt),tt=Math.floor(C.image.width*ht),wt=Math.floor(C.image.height*ht),Ft=J!==null?J.x:0,Vt=J!==null?J.y:0;Gt.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,dt,0,0,Ft,Vt,tt,wt),zt.unbindTexture()};const mr=H.createFramebuffer(),Iu=H.createFramebuffer();this.copyTextureToTexture=function(C,J,dt=null,ht=null,tt=0,wt=null){wt===null&&(tt!==0?(xl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=tt,tt=0):wt=0);let Ft,Vt,Nt,Zt,se,ie,Me,Be,Je;const ze=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(dt!==null)Ft=dt.max.x-dt.min.x,Vt=dt.max.y-dt.min.y,Nt=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,se=dt.min.y,ie=dt.isBox3?dt.min.z:0;else{const ln=Math.pow(2,-tt);Ft=Math.floor(ze.width*ln),Vt=Math.floor(ze.height*ln),C.isDataArrayTexture?Nt=ze.depth:C.isData3DTexture?Nt=Math.floor(ze.depth*ln):Nt=1,Zt=0,se=0,ie=0}ht!==null?(Me=ht.x,Be=ht.y,Je=ht.z):(Me=0,Be=0,Je=0);const Ue=$t.convert(J.format),ae=$t.convert(J.type);let Pe;J.isData3DTexture?(Gt.setTexture3D(J,0),Pe=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Gt.setTexture2DArray(J,0),Pe=H.TEXTURE_2D_ARRAY):(Gt.setTexture2D(J,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);const xe=H.getParameter(H.UNPACK_ROW_LENGTH),mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),ba=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,se),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);const Ze=C.isDataArrayTexture||C.isData3DTexture,Pn=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const ln=Mt.get(C),an=Mt.get(J),Un=Mt.get(ln.__renderTarget),$r=Mt.get(an.__renderTarget);zt.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let zi=0;zi<Nt;zi++)Ze&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get(C).__webglTexture,tt,ie+zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get(J).__webglTexture,wt,Je+zi)),H.blitFramebuffer(Zt,se,Ft,Vt,Me,Be,Ft,Vt,H.DEPTH_BUFFER_BIT,H.NEAREST);zt.bindFramebuffer(H.READ_FRAMEBUFFER,null),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||Mt.has(C)){const ln=Mt.get(C),an=Mt.get(J);zt.bindFramebuffer(H.READ_FRAMEBUFFER,mr),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Iu);for(let Un=0;Un<Nt;Un++)Ze?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,tt,ie+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,tt),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,wt,Je+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,wt),tt!==0?H.blitFramebuffer(Zt,se,Ft,Vt,Me,Be,Ft,Vt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(Pe,wt,Me,Be,Je+Un,Zt,se,Ft,Vt):H.copyTexSubImage2D(Pe,wt,Me,Be,Zt,se,Ft,Vt);zt.bindFramebuffer(H.READ_FRAMEBUFFER,null),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ae,ze.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ze.data):H.texSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ae,ze):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Ft,Vt,Ue,ae,ze.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,Me,Be,ze.width,ze.height,Ue,ze.data):H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Ft,Vt,Ue,ae,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,xe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ba),wt===0&&J.generateMipmaps&&H.generateMipmap(Pe),zt.unbindTexture()},this.initRenderTarget=function(C){Mt.get(C).__webglFramebuffer===void 0&&Gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Gt.setTextureCube(C,0):C.isData3DTexture?Gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Gt.setTexture2DArray(C,0):Gt.setTexture2D(C,0),zt.unbindTexture()},this.resetState=function(){P=0,I=0,Y=null,zt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Hp=6371.0088;function yl(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function JC(o,e=1){const i=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(i)+(Math.log(s)-Math.log(i))*yl((2400-o)/1750))}const wi=120,$C=3.55;function vx(o,e){const i=Math.ceil(wi*e),s=Array.from({length:2*i+1},(d,h)=>(1-((h-i)/i)**2)**3),c=s.reduce((d,h)=>d+h),f=o.length-1;return o.map((d,h)=>{let g=0;for(let m=0;m<s.length;m++)g+=s[m]*o[Math.max(0,Math.min(f,h+m-i))];return g/c})}const dy=o=>Math.min(1,o*.22);function t3(o,e,i,s,c){if(!o.length)return()=>e;const f=Math.ceil(c*wi),d=Math.log(e),h=new Float64Array(f+1),g=new Float64Array(f+1).fill(1/0),m=s/o.reduce((x,L)=>x+L.weight,0);let _=0;for(const x of o){const L=_;_+=x.weight*m;const R=Math.log(JC(x.length,i));for(let w=Math.round(L*wi);w<Math.round(_*wi);w++){h[w]=R;const F=(w/wi-L)/(_-L);g[w]=R+.45+1.1*(2*F-1)**2}}h.fill(h[Math.round(s*wi)-1],Math.round(s*wi));const p=vx(h,.49),y=dy(s);for(let x=0;x<=f;x++){const L=x/wi,R=yl(L/y),w=yl((c-L)/(c-s));p[x]=Math.min(p[x],g[x]),p[x]=d+(p[x]-d)*R*w}const S=.34,E=Math.ceil(S*wi);p.fill(d,0,E+1),p.fill(d,f-E);const A=$C/wi;for(let x=E;x<=f-E;x++){const L=A*Math.min(x-E,f-E-x);p[x]=Math.max(p[x],d-L)}for(let x=1;x<=f;x++)p[x]=Math.min(p[x],p[x-1]+A);for(let x=f-1;x>=0;x--)p[x]=Math.min(p[x],p[x+1]+A);const M=vx(p,S);return x=>{if(x<=0||x>=c)return e;const L=x*wi,R=Math.floor(L);return Math.exp(M[R]+(L-R)*(M[R+1]-M[R]))}}function xx(o,e){const i=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+i)}const hy=[{key:"kii",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",left:120.11,top:23.99,width:.94,height:1.35}];function yx(o,e,i=.6){return hy.find(s=>e>=s.left-i&&e<=s.left+s.width+i&&o<=s.top+i&&o>=s.top-s.height-i)}const Wh=180/Math.PI,Sx="./terrain/";async function e3(o){const e=["kii","alishan"].includes(o),i=new Image;i.src=Sx+o+".png",await i.decode();const s=i.naturalWidth,c=i.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=c;const d=f.getContext("2d");d.drawImage(i,0,0);const h=d.getImageData(0,0,s,c).data,g=new Uint8Array(s*c);for(let y=0;y<g.length;y++)g[y]=h[4*y];f.width=f.height=1;const m=new ab(g,s,c,Zp);m.magFilter=m.minFilter=Ni,o==="world"&&(m.wrapS=hl),m.needsUpdate=!0;const _=new tn(-180,90,360,180);!e&&o!=="world"&&_.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;return e&&(p=await new sy().loadAsync(Sx+o+".jpg"),p.flipY=!1),{samples:g,width:s,height:c,map:m,bounds:_,photo:p}}function Zh(o,e,i,s=0){const{width:c,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-i)/d.w,_=d.z===360?1:yl(Math.min(g,1-g,m,1-m)*12);if(!_)return s;const p=g*c-.5,y=Math.max(0,Math.min(f-1,m*f-.5)),S=Math.floor(p),E=Math.floor(y),A=(S+c)%c,M=(S+1)%c,x=E*c,L=Math.min(E+1,f-1)*c,R=p-S,w=y-E,F=(h[x+A]*(1-R)+h[x+M]*R)*(1-w)+(h[L+A]*(1-R)+h[L+M]*R)*w;return s+(F*F/7290-s)*_}const py=`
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
`,n3=py+`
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
}`,i3=py+`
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
}`;function a3(o){const e=new Map,i=new Map,s=new ny,c=new Ou,f=new co(2,2,320,320),d={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},detail:{value:o},tileBox:{value:new tn},regionBox:{value:new tn},east:{value:new ot},north:{value:new ot},front:{value:new ot},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},h=new Qi({uniforms:d,vertexShader:n3,fragmentShader:i3,side:Wi}),g=new Oi(f,h);g.frustumCulled=!1,s.add(g);let m=!1;function _(E){E.map.dispose(),E.photo?.dispose()}function p(E){if(!e.has(E)){if(!i.has(E)){const A=e3(E).then(M=>{if(m){_(M);return}if(E==="kii"||E==="alishan"){const x=hy.find(L=>L.key===E);M.bounds.set(x.left,x.top,x.width,x.height)}if(e.set(E,M),e.size>11){const x=[...e.keys()].find(L=>/^\d+$/.test(L));_(e.get(x)),e.delete(x)}}).catch(()=>{console.warn("Terrain layer unavailable",E)}).finally(()=>i.delete(E));i.set(E,A)}return i.get(E)}}async function y(E,A){const M=new Set,x=new Set;for(let R=0;R<A.length;R++)if(!(A[R]>900))for(const{place:[,,w,F]}of E.slice(R,R+2)){const P=yx(w,F);P&&x.add(P.key),M.size<8&&M.add(xx(w,F))}if(!M.size)return;const L=["world",...x,...M];for(let R=0;R<L.length;R+=2)await Promise.all(L.slice(R,R+2).map(p))}function S(E,A,M,x,L,R,w,F){const P=e.get("world"),I=Math.min(L.x,L.y),Y=Math.max(L.x,L.y),U=I*2*Hp;if(!P||U>=1650)return null;const D=e.get(xx(R,w))||P,G=e.get(yx(R,w,Math.max(.6,Y*Wh*2.7))?.key||"")||P,nt=(O,ft)=>{let V=Zh(P,O,ft);return D!==P&&(V=Zh(D,O,ft,V)),G!==P&&(V=Zh(G,O,ft,V)),V},lt=yl(Math.log(1650/U)/Math.log(1650/145)),ct=F?lt*.74:0,rt=F?lt*Math.min(7,1.26+U*.027)/Hp:0,k=U/1300,ut=(2*nt(w,R)+nt(w+k,R)+nt(w-k,R)+nt(w,R+k)+nt(w,R-k))/6,Z=F?lt/(Y*5.5):0,mt=d;mt.east.value.copy(M),mt.north.value.copy(x),mt.front.value.copy(A),mt.extent.value.copy(L),mt.worldDEM.value=P.map,mt.tileDEM.value=D.map,mt.regionDEM.value=G.map,mt.tileBox.value.copy(D.bounds),mt.regionBox.value.copy(G.bounds),mt.detail.value=G.photo||o,mt.strength.value=rt,mt.tilt.value=ct,mt.datum.value=ut,mt.perspective.value=Z,mt.depthScale.value=5*Y,mt.blend.value=lt,E.render(s,c);const X=Math.cos(ct),pt=Math.sin(ct),bt=O=>nt(Math.atan2(O.x,O.z)*Wh,Math.asin(Math.max(-1,Math.min(1,O.y/O.length())))*Wh);return{height:bt,project:(O,ft,V,it)=>{const Tt=O.length(),Ct=((it??bt(O))-ut)*rt+Math.max(0,Tt-1)*lt,St=1/Math.max(.35,1-(-V*pt+Ct*X)*Z);return{x:ft*St,y:(V*X+Ct*pt)*St}}}}return{prepare:y,render:S,dispose(){m=!0,e.forEach(_),e.clear(),f.dispose(),h.dispose()}}}const my={ratio:"9:16",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},r3=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,Xr={lon:0,lat:0,zoom:1},sr=Math.PI/180,fr=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function Gp(o){return o=fr(o),o*o*(3-2*o)}function Sl(o,e){const i=Math.cos(o*sr);return new ot(i*Math.sin(e*sr),Math.sin(o*sr),i*Math.cos(e*sr))}const s3=o=>Sl(o[2],o[3]);function or(o,e,i){const s=new ot().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new ot(1,0,0):new ot(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*fr(i))}function o3(o,e){const i=Lx(o,e),s=o.map(m=>s3(m.place));let c=s.reduce((m,_)=>m.add(_),new ot).normalize();c.length()<.5&&(c=s[0]||Sl(24,-22)),s.length>1&&c.dot(s[0])<.18&&(c=or(s[0],s[1],.5));const f=Math.max(0,...s.map(m=>c.angleTo(m))),d=s.length>1&&f<.22&&f>0,h=d?Math.min(1450,.51/f):1;if(s.length>1&&!d){const m=or(s[0],s[1],.5),_=or(c,m,.51),p=Sl(Math.asin(fr(_.y,-1,1))/sr*.61,Math.atan2(_.x,_.z)/sr);p.dot(s[0])>.2&&p.dot(s[1])>.2&&(c=p)}return{legs:o.slice(1).map((m,_)=>{const p=s[_],y=s[_+1],S=Uu(o[_].place,m.place),E=m.mode==="Flight"?Math.min(.2,S/36e3):0,A=x=>or(p,y,x).multiplyScalar(1+E*Math.sin(Math.PI*x)),M=Array.from({length:97},(x,L)=>A(L/96));return{a:p,b:y,length:S,path:A,samples:M,dest:m,weight:i.frames[_]}}),points:s,center:c,overviewZoom:h,stops:o,total:Nx(o),timing:i}}function Vp(o,e,i){let s=fr(e,0,i)*30+1e-8,c=0;for(;c<o.legs.length-1&&s>=o.legs[c].weight;)s-=o.legs[c++].weight;const f=o.legs[c],d=f?fr(s/f.weight):0;return{index:c,leg:f,t:Gp(d)*.7+d*.3}}function l3(o,e,i,s){const{center:c,legs:f,overviewZoom:d}=o,h=t3(f,d,e,i,s),g=dy(i);return m=>{if(!f.length||m<=0||m>=s)return{aim:c,zoom:d};const _=h(m),p=new ot;for(let R=-8;R<=8;R++){const w=fr(m+R*.034,0,i),{leg:F,t:P}=Vp(o,w,i),I=(1-(R/9)**2)**3;p.addScaledVector(or(F.a,F.b,P),I)}p.normalize();const{leg:y,t:S}=Vp(o,m,i),E=or(y.a,y.b,S),A=E.angleTo(p)*_/.52,M=or(E,p,A<1e-6?1:Math.tanh(A)/A),L=(1-Gp(m/g)*Gp((s-m)/(s-i)))*Math.min(1,d/_);return{aim:or(M,c,L),zoom:_}}}const c3={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`};function u3(o,e,i,s,c){o.save(),o.translate(e,i),o.rotate(s),o.scale(c/60,c/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ar(o,e,i,s,c,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+c+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=c*.36,o.shadowOffsetY=c*.08,o.fillText(e,i,s,f),o.restore()}function f3(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const d3=f3();async function h3(){const o=new QC({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=S=>new sy().loadAsync("./"+S),[i,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);i.wrapS=s.wrapS=hl,i.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const c=a3(i),f={earth:{value:i},cloud:{value:s},east:{value:new ot},north:{value:new ot},front:{value:new ot},extent:{value:new He}},d=new ny,h=new Ou,g=new co(2,2),m=new Qi({...c3,uniforms:f}),_=new Oi(g,m);_.frustumCulled=!1,d.add(_);let p;function y(S,E,A,M,x=!1,L=Xr){const R=S.getContext("2d",{alpha:!1}),w=S.width,F=S.height,P=w/2,I=F/2,{stops:Y,legs:U,points:D}=E,{end:G,duration:nt}=E.timing,lt=Vp(E,M,nt),{index:ct,leg:rt}=lt,k=x?.46:lt.t;(!p||p.route!==E||p.detail!==A.detail||p.end!==G)&&(p={route:E,detail:A.detail,end:G,sample:l3(E,A.detail,nt,G)});const{aim:ut,zoom:Z}=p.sample(x?0:M),mt=Math.atan2(ut.x,ut.z)/sr+L.lon,X=fr(Math.asin(fr(ut.y,-1,1))/sr+L.lat,-89.98,89.98),pt=f.front.value.copy(Sl(X,mt)),bt=f.east.value.copy(Sl(0,mt+90)),le=f.north.value.crossVectors(pt,bt).normalize(),ft=x&&A.ratio==="16:9"?Math.min(w*.89,F*.835):Math.min(w,F),V=ft/600,it=ft*(w<F?.434:.459)*Z*L.zoom;if(f.extent.value.set(P/it,I/it),(o.domElement.width!==w||o.domElement.height!==F)&&o.setSize(w,F,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");S.dataset.zoom=String(Z);const Tt=c.render(o,pt,bt,le,f.extent.value,X,mt,A.terrain);Tt||o.render(d,h);const Lt=(Mt,Gt)=>{const ue=Mt.dot(bt),Se=Mt.dot(le),N=Mt.dot(pt);if(Tt&&N>0&&Math.abs(ue)<4*f.extent.value.x&&Math.abs(Se)<4*f.extent.value.y){const T=Tt.project(Mt,ue,Se,Gt);return{x:P+it*T.x,y:I-it*T.y,z:N}}return{x:P+it*ue,y:I-it*Se,z:N}};if(R.drawImage(o.domElement,0,0,w,F),R.save(),Z<3)for(const[Mt,Gt,ue,Se]of d3){const N=Mt*w,T=Gt*F;if((N-P)**2+(T-I)**2<it*it*1.01)continue;R.fillStyle=Se>.6?"#d4ecff":"#a0c9ff",R.globalAlpha=.16+Se*.62;const $=V*(.35+ue*1.2);R.fillRect(N,T,$,$)}R.restore();const Ct=M>=G&&A.summary&&!x,St=x||M>=nt,qt=A.color,H=Tt?D.map(Tt.height):[],De=(Mt,Gt,ue)=>Lt(Mt,Tt&&U[Gt].dest.mode==="Flight"?H[Gt]*(1-ue)+H[Gt+1]*ue:void 0),te=rt?De(rt.path(k),ct,k):null;R.lineJoin="round",R.lineCap="round";for(let Mt=0;Mt<U.length;Mt++){const Gt=U[Mt];if(!St&&Mt>ct)break;R.save(),R.globalAlpha=St||Mt===ct?1:.74,R.beginPath();let ue=!1;const Se=!St&&Mt===ct?Math.floor(k*96):96;if(Z>10&&Math.min(pt.angleTo(Gt.a),pt.angleTo(Gt.b))>Gt.length/Hp+5*Math.max(f.extent.value.x,f.extent.value.y)){R.restore();continue}for(let N=0;N<=Se;N++){const T=De(Gt.samples[N],Mt,N/96);if(T.z<0){ue=!1;continue}ue?R.lineTo(T.x,T.y):R.moveTo(T.x,T.y),ue=!0}Se<96&&te&&ue&&te.z>0&&R.lineTo(te.x,te.y),Gt.dest.mode==="Hike"&&R.setLineDash([3*V,5*V]),R.strokeStyle="rgba(6,10,25,.6)",R.lineWidth=4.8*V,R.stroke(),R.strokeStyle=qt,R.shadowColor=qt,R.shadowBlur=6*V,R.lineWidth=3.1*V,R.stroke(),R.restore()}const Jt=D.map(Mt=>Lt(Mt)),zt=[],re=Array.from(D.keys()).reverse();St||re.sort((Mt,Gt)=>Math.abs(Mt-ct-1)-Math.abs(Gt-ct-1));for(const Mt of re){const{x:Gt,y:ue,z:Se}=Jt[Mt];if(Se<0||!St&&Mt>ct+1||Gt<0||ue<0||Gt>w||ue>F||(R.save(),R.shadowBlur=6*V,R.shadowColor="#04112c",R.beginPath(),R.arc(Gt,ue,6*V,0,Math.PI*2),R.fillStyle=qt,R.fill(),R.lineWidth=2.6*V,R.strokeStyle="#fff",R.stroke(),R.restore(),!A.labels||Ct||!St&&Mt<ct||zt.length>=10))continue;const N=mh(Y[Mt].place),T=(w<F?23:18)*V;R.font="700 "+T+"px Inter, sans-serif";const $=Math.min(R.measureText(N).width/2,w*.18)+9*V,gt=T*.87,Et=Gt<P?-1:1,_t=[[Et*($+7*V),0],[0,-gt-12*V],[0,gt+12*V],[-Et*($+7*V),0]];for(const[jt,Ut]of _t){const kt=Gt+jt,Yt=ue+Ut;if(!(kt<$+V*5||kt>w-$-V*5||Yt<gt||Yt>F-gt)&&!zt.some(At=>Math.abs(kt-At.x)<$+At.dx&&Math.abs(Yt-At.y)<gt+At.dy)&&!Jt.some(At=>At.z>=0&&Math.abs(kt-At.x)<$+4*V&&Math.abs(Yt-At.y)<gt)){zt.push({x:kt,y:Yt,dx:$,dy:gt}),R.save(),R.fillStyle="rgba(6,16,35,.84)",R.beginPath(),R.roundRect(kt-$,Yt-gt,2*$,2*gt,8*V),R.fill(),R.restore(),ar(R,N,kt,Yt,T,2*$-14*V);break}}}if(te&&rt&&te.z>0&&(!St||x)){const Mt=De(rt.path(Math.min(1,k+.005)),ct,Math.min(1,k+.005)),Gt=De(rt.path(Math.max(0,k-.005)),ct,Math.max(0,k-.005)),ue=Math.atan2(Mt.y-Gt.y,Mt.x-Gt.x);rt.dest.mode==="Flight"?u3(R,te.x,te.y,ue,V*53):ar(R,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[rt.dest.mode],te.x,te.y,V*40,V*60)}if(rt&&!x&&A.caption&&!St){const Mt=R.createLinearGradient(0,0,0,F);Mt.addColorStop(0,"#0108197d"),Mt.addColorStop(.19,"#01081900"),Mt.addColorStop(.7,"#01081900"),Mt.addColorStop(1,"#010819a6"),R.fillStyle=Mt,R.fillRect(0,0,w,F);const Gt=Ux(rt.dest.date,!0);Gt&&ar(R,Gt.toUpperCase(),P,F*.072,V*16,w*.8),ar(R,mh(Y[ct].place)+"  →  "+mh(rt.dest.place),P,F*.86,V*26,w*.9),ar(R,rt.dest.mode+"   ·   "+Kh(rt.length*k)+" km",P,F*.916,V*17,w*.86)}Ct&&(R.fillStyle="rgba(4,12,29,.50)",R.fillRect(0,0,w,F),ar(R,A.title||"My journey",P,I-45*V,V*47,w*.86),ar(R,Kh(E.total)+" km",P,I+17*V,V*31,w*.85),ar(R,Y.length+" stops    ·    "+U.length+" legs",P,I+62*V,V*20,w*.8))}return{draw:y,prepare(S){return c.prepare(S.stops,S.legs.map(E=>E.length))},dispose(){c.dispose(),g.dispose(),m.dispose(),i.dispose(),s.dispose(),o.dispose()}}}function p3({stops:o,config:e,setConfig:i,onReady:s,blocked:c}){const f=ee.useRef(null),d=ee.useRef(null),[h,g]=ee.useState(),[m,_]=ee.useState(""),[[p,y],S]=ee.useState([0,0]),[E,A]=ee.useState(!1),[M,x]=ee.useState(!1),[L,R]=ee.useState(0),[w,F]=ee.useState(!0),[P,I]=ee.useState(Xr),[Y,U]=ee.useState(""),[D,G]=ee.useState(),nt=ee.useRef(null),lt=ee.useMemo(()=>o3(o,{seconds:e.seconds,summary:e.summary}),[o,e.seconds,e.summary]),ct=r3(e),{seconds:rt}=e,k=!!h&&o.length>=2&&!c&&D===lt;ee.useEffect(()=>{if(!h)return;let X=!0;return h.prepare(lt).then(()=>{X&&G(lt)}),()=>{X=!1}},[h,lt]),ee.useEffect(()=>{let X=!0,pt;return h3().then(bt=>{X?(g(bt),s(bt),pt=bt):bt.dispose()}).catch(()=>_("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{X=!1,pt?.dispose()}},[]),ee.useEffect(()=>{const X=d.current,pt=new ResizeObserver(()=>{const{width:bt,height:le}=X.getBoundingClientRect(),O=bt<620?96:126,ft=Math.min(bt-16,(le-O)*ct),V=Math.max(80,Math.round(ft));S(w&&ct>1?[Math.round(bt),Math.round(le)]:[V,Math.round(V/ct)])});return pt.observe(X),()=>pt.disconnect()},[ct,w]),ee.useEffect(()=>{x(!1),F(!0),I(Xr),R(0)},[lt,rt]),ee.useEffect(()=>{c&&(x(!1),U(""))},[c]),ee.useEffect(()=>{if(!h||!f.current||!p||c)return;const X=f.current,pt=Math.min(2,devicePixelRatio,1920/p,1920/y),bt=Math.round(p*pt),le=Math.round(y*pt);(X.width!==bt||X.height!==le)&&(X.width=bt,X.height=le);try{h.draw(X,lt,e,L,w,P)}catch(O){_(O.message)}},[h,lt,p,y,e,L,w,P,c,D]),ee.useEffect(()=>{if(!M)return;let X=0;const pt=performance.now()-L*1e3,bt=le=>{const O=Math.min(rt,(le-pt)/1e3);R(O),O>=rt?x(!1):X=requestAnimationFrame(bt)};return X=requestAnimationFrame(bt),()=>cancelAnimationFrame(X)},[M,rt]);function ut(){k&&(M||(L>=rt&&R(0),F(!1),I(Xr)),x(!M))}ee.useEffect(()=>{function X(bt){bt.key==="Escape"&&(Y?U(""):A(!1)),bt.code==="Space"&&bt.target===document.body&&k&&!document.querySelector("dialog[open]")&&(bt.preventDefault(),ut())}const pt=bt=>{bt.target.closest(".tools")||U("")};return document.addEventListener("keydown",X),document.addEventListener("pointerdown",pt),()=>{document.removeEventListener("keydown",X),document.removeEventListener("pointerdown",pt)}});function Z(X){U(Y===X?"":X)}function mt(X){i({...e,...X}),U("")}return B.jsxs("section",{ref:d,className:"stage "+(ct<1?"vertical ":"")+(E?"expanded":""),"aria-label":"Video preview",children:[B.jsxs("div",{className:"tools",children:[B.jsxs("div",{className:"pop",children:[B.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":Y==="ratio",onClick:()=>Z("ratio"),children:[ct===1?B.jsx(DE,{}):ct>1?B.jsx(mE,{}):B.jsx(_E,{}),e.ratio,B.jsx(Tu,{})]}),Y==="ratio"&&B.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((X,pt)=>B.jsxs("button",{onClick:()=>mt({ratio:X}),children:[["Landscape","Portrait","Square"][pt]," ",X," ",e.ratio===X&&B.jsx(fl,{})]},X))})]}),B.jsxs("div",{className:"pop",children:[B.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":Y==="duration",onClick:()=>Z("duration"),children:[B.jsx(F1,{}),rt===60?"1 min":rt+"s",B.jsx(Tu,{})]}),Y==="duration"&&B.jsx("div",{className:"dropdown durations",children:PE.map(X=>B.jsxs("button",{"aria-label":X+" seconds","aria-pressed":rt===X,onClick:()=>mt({seconds:X}),children:[X===60?"1 min":X+"s"," ",rt===X&&B.jsx(fl,{})]},X))})]}),B.jsxs("div",{className:"pop last",children:[B.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":Y==="style",onClick:()=>Z("style"),children:[B.jsx(AE,{}),B.jsx("span",{children:"Customize"})]}),Y==="style"&&B.jsxs("div",{className:"dropdown right settings",children:[B.jsx("b",{children:"Route color"}),B.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((X,pt)=>B.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][pt],onClick:()=>i({...e,color:X}),style:{background:X},children:X===e.color&&B.jsx(fl,{})},X))}),B.jsxs("label",{children:["Local zoom",B.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:X=>i({...e,detail:Number(X.target.value)}),children:[B.jsx("option",{value:"0.65",children:"Wide"}),B.jsx("option",{value:"1",children:"Close"}),B.jsx("option",{value:"1.35",children:"Extra close"})]})]}),B.jsxs("label",{children:["3D terrain",B.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>i({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((X,pt)=>B.jsxs("label",{children:[["Place labels","Travel details","End card"][pt],B.jsx("input",{type:"checkbox",checked:e[X],onChange:()=>i({...e,[X]:!e[X]})})]},X)),e.summary&&B.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:X=>i({...e,title:X.target.value})}),B.jsx("button",{className:"done",onClick:()=>U(""),children:"Done"})]})]})]}),B.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:ct<1?"portrait":w&&ct>1?"poster":"",style:{width:p,height:y},onPointerDown:X=>{!k&&o.length>0||(x(!1),nt.current=[X.clientX,X.clientY],X.currentTarget.setPointerCapture(X.pointerId))},onLostPointerCapture:()=>nt.current=null,onPointerMove:X=>{if(!nt.current)return;const[pt,bt]=nt.current;nt.current=[X.clientX,X.clientY];const le=140/Math.min(p,y)/Number(X.currentTarget.dataset.zoom||1);I(O=>({...O,lon:O.lon-(X.clientX-pt)*le,lat:Math.min(145,Math.max(-145,O.lat+(X.clientY-bt)*le))}))}}),h&&D!==lt&&!c&&B.jsxs("div",{className:"terrain-status",children:[B.jsx(yv,{className:"spin"}),"Loading terrain"]}),(!h||m)&&B.jsx("div",{className:"loading",children:m||B.jsxs(B.Fragment,{children:[B.jsx(yv,{className:"spin"}),"Loading globe"]})}),(P!==Xr||!w&&!M)&&B.jsxs("button",{className:"glass reset",onClick:()=>{I(Xr),F(!0),x(!1),R(0)},children:[B.jsx(wx,{}),"Reset view"]}),B.jsxs("div",{className:"player",children:[B.jsx("button",{className:"play",onClick:ut,"aria-label":M?"Pause":"Play",disabled:!k,children:M?B.jsx(lE,{fill:"currentColor"}):B.jsx(dE,{fill:"currentColor"})}),B.jsxs("div",{className:"timer",children:[Sv(L)," ",B.jsx("span",{children:"/"})," ",B.jsx("span",{children:Sv(rt)})]}),B.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:rt,step:1/30,value:L,disabled:!k,style:{background:"linear-gradient(90deg,white "+L/rt*100+"%,#ffffff40 0)"},onChange:X=>{x(!1),I(Xr),F(!1),R(+X.target.value)}}),B.jsx("button",{className:"icon","aria-label":E?"Exit full screen":"Full screen",onClick:()=>A(!E),children:E?B.jsx(sE,{}):B.jsx(aE,{})})]})]})}const Mx=[uE,NE,w1,W1,TE,b1,E1],gy="wayfare.editor.1";function m3(){try{const o=JSON.parse(localStorage.getItem(gy)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=dl)return o}catch{}return{stops:Du,config:my}}const Ex=m3();function _y({p:o}){const[e,i]=ee.useState(!1);return o[1]&&!e?B.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>i(!0)}):B.jsx(Rx,{className:"pin"})}function ul({title:o,children:e,close:i}){const s=ee.useRef(null);return ee.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),B.jsx("dialog",{ref:s,onCancel:c=>{c.preventDefault(),i()},onClick:c=>{c.target===s.current&&i()},"aria-label":o,children:B.jsxs("div",{className:"modal",children:[B.jsxs("div",{className:"between",children:[B.jsx("h2",{children:o}),B.jsx("button",{className:"icon","aria-label":"Close",onClick:i,children:B.jsx(Dx,{})})]}),e]})})}function g3({stop:o,choose:e,ready:i}){const[s,c]=ee.useState(""),[f,d]=ee.useState(o?.date||""),[h,g]=ee.useState(0),m=s?zx(s):[...o?[o.place]:[],...Du.map(p=>p.place).filter(p=>p[0]!==o?.place[0])],_=p=>e({place:p,date:f,mode:o?.mode||"Flight",speed:o?.speed??1});return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"search",children:[B.jsx(yE,{}),B.jsx("input",{"data-focus":!0,placeholder:"City or airport code",autoComplete:"off",value:s,"aria-label":"Search places",onChange:p=>{c(p.target.value),g(0)},onKeyDown:p=>{if(p.key==="Enter"&&m[h]&&_(m[h]),p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();const y=Math.max(0,Math.min(m.length-1,h+(p.key==="ArrowDown"?1:-1)));g(y),document.getElementById("hit"+y)?.scrollIntoView({block:"nearest"})}}})]}),B.jsxs("label",{className:"datefield",children:["Arrival date (optional)",B.jsx("input",{type:"date",value:f,onChange:p=>d(p.target.value)})]}),B.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),B.jsxs("div",{className:"results",children:[m.map((p,y)=>B.jsxs("button",{id:"hit"+y,className:h===y?"picked":"",onClick:()=>_(p),children:[B.jsx(_y,{p},p[1]),B.jsxs("div",{children:[B.jsxs("strong",{children:[p[0]," ",p[5]&&" · "+p[5]]}),B.jsxs("span",{children:[p[6]?p[6]+", ":p[4]?p[4]+", ":"",Xp(p[1])]})]}),B.jsx(Cx,{})]},y+p[0])),!m.length&&B.jsx("p",{children:i==="loading"?"Loading cities…":i==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Try another spelling, or enter coordinates below."})]}),B.jsxs("p",{className:"hint",children:["For any other location, type its name and coordinates, for example ",B.jsx("b",{children:"Mt Fuji @ 35.36,138.73"}),"."]})]})}function _3({renderer:o,stops:e,config:i,close:s}){const[c,f]=ee.useState(1080),[d,h]=ee.useState(-1),[g,m]=ee.useState(""),[_,p]=ee.useState(),y=ee.useRef(null),S=ee.useRef("");ee.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(S.current)},[]);async function E(){m(""),h(0);const x=new AbortController;y.current=x;try{await document.fonts.ready;const{renderMovie:L}=await e1(async()=>{const{renderMovie:F}=await import("./export-Da5xIcMd.js");return{renderMovie:F}},[],import.meta.url),{blob:R,type:w}=await L(o,e,i,c,x.signal,h);if(x.signal.aborted)return;S.current=URL.createObjectURL(R),p({url:S.current,type:w,size:R.size})}catch(L){x.signal.aborted||(m(L.message||"Export failed. Try 720p."),h(-1))}}const A=i.ratio==="16:9",M=c===1080?1920:1280;return B.jsxs(ul,{title:_?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[B.jsxs("p",{children:[A?M:c," × ",i.ratio==="9:16"?M:c,"  ·  ",i.seconds," ","seconds  ·  30 fps"]}),_?B.jsxs(B.Fragment,{children:[B.jsx("video",{controls:!0,playsInline:!0,src:_.url}),B.jsxs("a",{className:"primary wide",download:"wayfare-"+c+"p."+_.type,href:_.url,children:[B.jsx(Ax,{})," Download ",_.type.toUpperCase()," · ",(_.size/1e6).toFixed(1)," MB"]})]}):d<0?B.jsxs(B.Fragment,{children:[B.jsx("div",{className:"choice",children:[1080,720].map(x=>B.jsxs("button",{onClick:()=>f(x),className:c===x?"on":"",children:[x,"p ",x===1080?"Full HD":"HD"]},x))}),B.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&B.jsx("p",{className:"error",role:"alert",children:g}),B.jsxs("button",{className:"primary wide",onClick:E,children:["Create video ",B.jsx(bx,{})]})]}):B.jsxs(B.Fragment,{children:[B.jsx("progress",{value:d,max:"1"}),B.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),B.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function v3(){const[o,e]=ee.useState(Ex.stops),[i,s]=ee.useState({...my,...Ex.config}),c=ee.useMemo(()=>Lx(o,i),[o,i.seconds,i.summary]),[f,d]=ee.useState(),[h,g]=ee.useState("loading"),[m,_]=ee.useState(""),[p,y]=ee.useState(""),[S,E]=ee.useState(0),[A,M]=ee.useState(!1),[x,L]=ee.useState(""),[R,w]=ee.useState(""),[F,P]=ee.useState(""),I=ee.useRef(-1),Y=ee.useRef(null),[U,D]=ee.useState(!0);ee.useEffect(()=>{HE().then(()=>g("ok")).catch(()=>g("failed"))},[]),ee.useEffect(()=>{try{localStorage.setItem(gy,JSON.stringify({stops:o,config:i}))}catch{D(!1)}},[o,i]),ee.useEffect(()=>{function X(bt){bt.target.closest("[data-popup]")||y("")}const pt=bt=>{bt.key==="Escape"&&y("")};return document.addEventListener("pointerdown",X),document.addEventListener("keydown",pt),()=>{document.removeEventListener("pointerdown",X),document.removeEventListener("keydown",pt)}},[]);function G(X=""){y(""),P(""),_(X)}function nt(X){y(p===X?"":X)}function lt(X){e(X),y(""),M(!1),w(""),L(""),G()}function ct(X){E(X),G("search")}function rt(X,pt){const bt=o.slice();bt[X]=pt,e(bt),y("")}function k(X,pt){if(X<0||pt<0||pt>=o.length||X===pt)return;const bt=[...o];bt.splice(pt,0,...bt.splice(X,1)),e(bt),y("")}async function ut(X){try{await navigator.clipboard.writeText(X),P("Copied"),setTimeout(()=>P(""),2200)}catch{document.querySelector("dialog textarea")?.select(),P("Selected — use Copy")}}const Z=B.jsxs("button",{className:"ai",onClick:()=>G("ai"),children:[B.jsx("span",{className:"magic",children:B.jsx(CE,{})}),B.jsxs("span",{children:[B.jsx("strong",{children:"Get AI prompt"}),B.jsx("small",{children:"Turn travel notes into an itinerary"})]}),B.jsx(L1,{})]}),mt=()=>G();return B.jsxs(B.Fragment,{children:[B.jsxs("header",{children:[B.jsxs("div",{className:"brand",children:[B.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),B.jsxs("div",{className:"actions",children:[B.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>G("help"),children:[B.jsx(z1,{}),B.jsx("span",{children:"How it works"})]}),B.jsxs("button",{className:"primary export",disabled:!f||o.length<2,onClick:()=>G("export"),children:[B.jsx(Ax,{}),"Export video"]})]})]}),B.jsxs("main",{children:[B.jsxs("aside",{children:[B.jsxs("div",{className:"head",children:[B.jsxs("div",{className:"between",children:[B.jsx("h1",{children:"Your itinerary"}),B.jsxs("div",{className:"pop","data-popup":!0,children:[B.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>nt("options"),children:B.jsx(X1,{})}),p==="options"&&B.jsxs("div",{className:"dropdown right",children:[B.jsxs("button",{onClick:()=>G("text"),disabled:!o.length,children:[B.jsx(j1,{}),"View as text"]}),B.jsxs("button",{onClick:()=>G("reset"),children:[B.jsx(wx,{}),"Restore example"]}),B.jsxs("button",{onClick:()=>G("clear"),disabled:!o.length,children:[B.jsx(OE,{}),"Clear itinerary"]})]})]})]}),B.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",B.jsx("i",{}),Kh(Nx(o))," km"]}),B.jsxs("div",{className:"choice",children:[B.jsxs("button",{className:A?"":"on",onClick:()=>M(!1),children:[B.jsx(tE,{}),"Manual"]}),B.jsxs("button",{className:A?"on":"",onClick:()=>M(!0),children:[B.jsx(I1,{}),"Paste itinerary"]})]})]}),B.jsx("div",{className:"scroll",ref:Y,children:A?B.jsxs("div",{className:"paste",children:[B.jsx("h3",{children:"Paste your route"}),B.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",B.jsx("button",{className:"inline",onClick:()=>G("ai"),children:"AI prompt"}),"."]}),B.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+Qh,value:x,onChange:X=>{L(X.target.value),w("")}}),B.jsxs("div",{className:"between",children:[B.jsx("button",{className:"link",onClick:()=>{L(Qh),w("")},children:"Use example"}),B.jsx("button",{className:"link",onClick:()=>{L(Kc(o)),w("")},children:"Use current stops"})]}),R&&B.jsx("p",{className:"error",role:"alert",children:R}),B.jsxs("button",{className:"primary wide",disabled:!x.trim()||h==="loading",onClick:()=>{try{lt(GE(x))}catch(X){w(X.message)}},children:["Replace itinerary ",B.jsx(bx,{})]}),B.jsx("p",{className:"hint",children:"Check the matched places after import. Add a country code to distinguish cities with the same name."})]}):B.jsxs(B.Fragment,{children:[!o.length&&B.jsxs("div",{className:"empty",children:[B.jsx(Rx,{}),B.jsx("h3",{children:"Where are you starting?"}),B.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),B.jsx("div",{className:"route",children:o.map((X,pt)=>{const bt=X.place,le=Mx[bu.indexOf(X.mode)];return B.jsxs("div",{className:"stop",onDragOver:O=>O.preventDefault(),onDrop:O=>{O.preventDefault(),k(I.current,pt),I.current=-1},children:[pt>0&&B.jsxs("div",{className:"leg",children:[B.jsxs("div",{className:"pop","data-popup":!0,children:[B.jsxs("button",{className:"travel","aria-label":"Travel to "+bt[0],onClick:()=>nt("leg"+pt),children:[B.jsx(le,{}),X.mode,B.jsx(Tu,{})]}),p==="leg"+pt&&B.jsx("div",{className:"dropdown methods "+(pt>=3?"up":""),children:bu.map((O,ft)=>{const V=Mx[ft];return B.jsxs("button",{onClick:()=>rt(pt,{...X,mode:O}),children:[B.jsx(V,{}),O,O===X.mode&&B.jsx(fl,{})]},O)})})]}),B.jsx("span",{className:"leg-divider"}),B.jsxs("label",{className:"speed "+((X.speed??1)!==1?"adjusted":""),title:"Speed relative to other legs. The total video length stays fixed.",children:[B.jsx(K1,{}),X.speed??1,"×",B.jsx(Tu,{}),B.jsx("select",{"aria-label":"Speed to "+bt[0]+" (leg "+pt+")",value:X.speed??1,onChange:O=>rt(pt,{...X,speed:Number(O.target.value)}),children:wu.map(O=>B.jsxs("option",{value:O,children:[O,"×"]},O))})]}),B.jsx("span",{className:"leg-time",title:c.frames[pt-1]+" frames at 30 fps",children:c.frames[pt-1]<3?c.frames[pt-1]+"f":(c.frames[pt-1]/30).toFixed(1)+"s"})]}),B.jsxs("div",{className:"entry",children:[B.jsxs("div",{className:"pop handle","data-popup":!0,children:[B.jsx("button",{draggable:!0,"aria-label":"Move "+bt[0],title:"Drag or move stop",onClick:()=>nt("move"+pt),onDragStart:O=>{I.current=pt,O.dataTransfer.setData("text/plain",String(pt))},onDragEnd:()=>I.current=-1,children:B.jsx(J1,{})}),p==="move"+pt&&B.jsxs("div",{className:"dropdown "+(pt>=3?"up":""),children:[B.jsxs("button",{disabled:!pt,onClick:()=>k(pt,pt-1),children:[B.jsx(S1,{}),"Move up"]}),B.jsxs("button",{disabled:pt===o.length-1,onClick:()=>k(pt,pt+1),children:[B.jsx(v1,{}),"Move down"]})]})]}),B.jsxs("button",{className:"place",onClick:()=>ct(pt),children:[B.jsx(_y,{p:bt},bt[1]),B.jsxs("div",{children:[B.jsxs("strong",{children:[bt[0],bt[5]?" · "+bt[5]:""]}),B.jsx("span",{children:Xp(bt[1])})]})]}),B.jsxs("label",{className:"date",title:"Edit arrival date",children:[B.jsx(R1,{}),Ux(X.date)||"Date",B.jsx("input",{type:"date",value:X.date,"aria-label":bt[0]+" date",onClick:O=>{try{O.currentTarget.showPicker()}catch{}},onChange:O=>rt(pt,{...X,date:O.target.value})})]}),B.jsx("button",{className:"icon remove","aria-label":"Remove "+bt[0],onClick:()=>e(o.filter((O,ft)=>pt!==ft)),children:B.jsx(Dx,{})})]})]},pt)})}),B.jsxs("button",{className:"add",disabled:o.length>=dl,onClick:()=>ct(o.length),children:[B.jsx(Cx,{}),o.length>=dl?"120 stop limit":"Add stop"]})]})}),B.jsxs("div",{className:"foot",children:[Z,!U&&B.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),B.jsx(p3,{stops:o,config:i,setConfig:s,onReady:d,blocked:m==="export"})]}),m==="search"&&B.jsx(ul,{title:S===o.length?"Add stop":"Edit stop",close:mt,children:B.jsx(g3,{ready:h,stop:o[S],choose:X=>{const pt=S===o.length;rt(S,X),mt(),pt&&requestAnimationFrame(()=>Y.current?.scrollTo({top:Y.current.scrollHeight,behavior:"smooth"}))}})}),(m==="ai"||m==="text")&&B.jsxs(ul,{title:m==="ai"?"Get AI prompt":"Your itinerary as text",close:mt,children:[B.jsx("p",{children:m==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),B.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:X=>X.currentTarget.select(),value:m==="ai"?Mv:Kc(o)}),B.jsxs("div",{className:"buttons",children:[B.jsx("button",{className:"secondary",onClick:()=>{m==="text"&&L(Kc(o)),M(!0),mt(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),B.jsxs("button",{className:"primary",onClick:()=>ut(m==="ai"?Mv:Kc(o)),children:[F?B.jsx(fl,{}):B.jsx(G1,{}),F||(m==="ai"?"Copy prompt":"Copy text")]})]})]}),m==="help"&&B.jsxs(ul,{title:"How it works",close:mt,children:[B.jsx("h3",{children:"1. Build your route"}),B.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them. A slower speed gives that leg more time within the selected duration. Changing every speed by the same factor leaves the timing unchanged."}),B.jsx("h3",{children:"2. Preview your journey"}),B.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),B.jsx("h3",{children:"3. Download your video"}),B.jsx("p",{children:"New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),B.jsxs("p",{className:"privacy",children:[B.jsx(ME,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),B.jsxs("small",{children:["Imagery by NASA Earth Observatory and modified Copernicus Sentinel data (2026). Terrain from NOAA ETOPO and Mapzen."," ",B.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",B.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",B.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),B.jsx("button",{className:"primary wide",onClick:mt,children:"Got it"})]}),(m==="clear"||m==="reset")&&B.jsxs(ul,{title:m==="clear"?"Clear itinerary?":"Restore example?",close:mt,children:[B.jsx("p",{children:"This will replace all stops and any text you have pasted."}),B.jsxs("div",{className:"buttons",children:[B.jsx("button",{className:"secondary",onClick:mt,children:"Cancel"}),B.jsx("button",{className:"primary",onClick:()=>lt(m==="clear"?[]:Du),children:m==="clear"?"Clear itinerary":"Restore example"})]})]}),m==="export"&&f&&B.jsx(_3,{renderer:f,config:i,stops:o,close:mt})]})}f1.createRoot(document.getElementById("root")).render(B.jsx(v3,{}));export{r3 as a,o3 as i};
