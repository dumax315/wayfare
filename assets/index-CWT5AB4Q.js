(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();const s1="modulepreload",o1=function(o,e){return new URL(o,e).href},h_={},l1=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(_){return Promise.all(_.map(p=>Promise.resolve(p).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=h?.nonce||h?.getAttribute("nonce");l=m(i.map(_=>{if(_=o1(_,s),_ in h_)return;h_[_]=!0;const p=_.endsWith(".css"),y=p?'[rel="stylesheet"]':"";if(s)for(let E=d.length-1;E>=0;E--){const R=d[E];if(R.href===_&&(!p||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${y}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":s1,p||(S.as="script"),S.crossOrigin="",S.href=_,g&&S.setAttribute("nonce",g),document.head.appendChild(S),p)return new Promise((E,R)=>{S.addEventListener("load",E),S.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${_}`)))})}))}function f(d){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=d,window.dispatchEvent(h),!h.defaultPrevented)throw d}return l.then(d=>{for(const h of d||[])h.status==="rejected"&&f(h.reason);return e().catch(f)})};var hh={exports:{}},nl={};var p_;function c1(){if(p_)return nl;p_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return nl.Fragment=e,nl.jsx=i,nl.jsxs=i,nl}var m_;function u1(){return m_||(m_=1,hh.exports=c1()),hh.exports}var z=u1(),ph={exports:{}},fe={};var g_;function f1(){if(g_)return fe;g_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=S&&O[S]||O["@@iterator"],typeof O=="function"?O:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,v={};function L(O,ft,V){this.props=O,this.context=ft,this.refs=v,this.updater=V||R}L.prototype.isReactComponent={},L.prototype.setState=function(O,ft){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ft,"setState")},L.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function C(){}C.prototype=L.prototype;function A(O,ft,V){this.props=O,this.context=ft,this.refs=v,this.updater=V||R}var I=A.prototype=new C;I.constructor=A,M(I,L.prototype),I.isPureReactComponent=!0;var B=Array.isArray;function F(){}var Y={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function D(O,ft,V){var it=V.ref;return{$$typeof:o,type:O,key:ft,ref:it!==void 0?it:null,props:V}}function G(O,ft){return D(O.type,ft,O.props)}function nt(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function lt(O){var ft={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(V){return ft[V]})}var ct=/\/+/g;function rt(O,ft){return typeof O=="object"&&O!==null&&O.key!=null?lt(""+O.key):ft.toString(36)}function k(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(F,F):(O.status="pending",O.then(function(ft){O.status==="pending"&&(O.status="fulfilled",O.value=ft)},function(ft){O.status==="pending"&&(O.status="rejected",O.reason=ft)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function ut(O,ft,V,it,Tt){var Lt=typeof O;(Lt==="undefined"||Lt==="boolean")&&(O=null);var Ct=!1;if(O===null)Ct=!0;else switch(Lt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(O.$$typeof){case o:case e:Ct=!0;break;case _:return Ct=O._init,ut(Ct(O._payload),ft,V,it,Tt)}}if(Ct)return Tt=Tt(O),Ct=it===""?"."+rt(O,0):it,B(Tt)?(V="",Ct!=null&&(V=Ct.replace(ct,"$&/")+"/"),ut(Tt,ft,V,"",function(H){return H})):Tt!=null&&(nt(Tt)&&(Tt=G(Tt,V+(Tt.key==null||O&&O.key===Tt.key?"":(""+Tt.key).replace(ct,"$&/")+"/")+Ct)),ft.push(Tt)),1;Ct=0;var St=it===""?".":it+":";if(B(O))for(var jt=0;jt<O.length;jt++)it=O[jt],Lt=St+rt(it,jt),Ct+=ut(it,ft,V,Lt,Tt);else if(jt=E(O),typeof jt=="function")for(O=jt.call(O),jt=0;!(it=O.next()).done;)it=it.value,Lt=St+rt(it,jt++),Ct+=ut(it,ft,V,Lt,Tt);else if(Lt==="object"){if(typeof O.then=="function")return ut(k(O),ft,V,it,Tt);throw ft=String(O),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(O,ft,V){if(O==null)return O;var it=[],Tt=0;return ut(O,it,"","",function(Lt){return ft.call(V,Lt,Tt++)}),it}function mt(O){if(O._status===-1){var ft=O._result,V=ft();V.then(function(it){(O._status===0||O._status===-1)&&(O._status=1,O._result=it,V.status===void 0&&(V.status="fulfilled",V.value=it))},function(it){(O._status===0||O._status===-1)&&(O._status=2,O._result=it,V.status===void 0&&(V.status="rejected",V.reason=it))}),O._status===-1&&(O._status=0,O._result=V)}if(O._status===1)return O._result.default;throw O._result}var X=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function pt(O){var ft=Y.T,V={};V.types=ft!==null?ft.types:null,Y.T=V;try{var it=O(),Tt=Y.S;Tt!==null&&Tt(V,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(F,X)}catch(Lt){X(Lt)}finally{ft!==null&&V.types!==null&&(ft.types=V.types),Y.T=ft}}function bt(O){var ft=Y.T;if(ft!==null){var V=ft.types;V===null?ft.types=[O]:V.indexOf(O)===-1&&V.push(O)}else pt(bt.bind(null,O))}var le={map:Z,forEach:function(O,ft,V){Z(O,function(){ft.apply(this,arguments)},V)},count:function(O){var ft=0;return Z(O,function(){ft++}),ft},toArray:function(O){return Z(O,function(ft){return ft})||[]},only:function(O){if(!nt(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return fe.Activity=p,fe.Children=le,fe.Component=L,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=A,fe.StrictMode=s,fe.Suspense=g,fe.ViewTransition=y,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,fe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return Y.H.useMemoCache(O)}},fe.addTransitionType=bt,fe.cache=function(O){return function(){return O.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(O,ft,V){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var it=M({},O.props),Tt=O.key;if(ft!=null)for(Lt in ft.key!==void 0&&(Tt=""+ft.key),ft)!U.call(ft,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&ft.ref===void 0||(it[Lt]=ft[Lt]);var Lt=arguments.length-2;if(Lt===1)it.children=V;else if(1<Lt){for(var Ct=Array(Lt),St=0;St<Lt;St++)Ct[St]=arguments[St+2];it.children=Ct}return D(O.type,Tt,it)},fe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:f,_context:O},O},fe.createElement=function(O,ft,V){var it,Tt={},Lt=null;if(ft!=null)for(it in ft.key!==void 0&&(Lt=""+ft.key),ft)U.call(ft,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(Tt[it]=ft[it]);var Ct=arguments.length-2;if(Ct===1)Tt.children=V;else if(1<Ct){for(var St=Array(Ct),jt=0;jt<Ct;jt++)St[jt]=arguments[jt+2];Tt.children=St}if(O&&O.defaultProps)for(it in Ct=O.defaultProps,Ct)Tt[it]===void 0&&(Tt[it]=Ct[it]);return D(O,Lt,Tt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(O){return{$$typeof:h,render:O}},fe.isValidElement=nt,fe.lazy=function(O){return{$$typeof:_,_payload:{_status:-1,_result:O},_init:mt}},fe.memo=function(O,ft){return{$$typeof:m,type:O,compare:ft===void 0?null:ft}},fe.startTransition=pt,fe.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},fe.use=function(O){return Y.H.use(O)},fe.useActionState=function(O,ft,V){return Y.H.useActionState(O,ft,V)},fe.useCallback=function(O,ft){return Y.H.useCallback(O,ft)},fe.useContext=function(O){return Y.H.useContext(O)},fe.useDebugValue=function(){},fe.useDeferredValue=function(O,ft){return Y.H.useDeferredValue(O,ft)},fe.useEffect=function(O,ft){return Y.H.useEffect(O,ft)},fe.useEffectEvent=function(O){return Y.H.useEffectEvent(O)},fe.useId=function(){return Y.H.useId()},fe.useImperativeHandle=function(O,ft,V){return Y.H.useImperativeHandle(O,ft,V)},fe.useInsertionEffect=function(O,ft){return Y.H.useInsertionEffect(O,ft)},fe.useLayoutEffect=function(O,ft){return Y.H.useLayoutEffect(O,ft)},fe.useMemo=function(O,ft){return Y.H.useMemo(O,ft)},fe.useOptimistic=function(O,ft){return Y.H.useOptimistic(O,ft)},fe.useReducer=function(O,ft,V){return Y.H.useReducer(O,ft,V)},fe.useRef=function(O){return Y.H.useRef(O)},fe.useState=function(O){return Y.H.useState(O)},fe.useSyncExternalStore=function(O,ft,V){return Y.H.useSyncExternalStore(O,ft,V)},fe.useTransition=function(){return Y.H.useTransition()},fe.version="19.3.1",fe}var v_;function Wp(){return v_||(v_=1,ph.exports=f1()),ph.exports}var Jt=Wp(),mh={exports:{}},il={},gh={exports:{}},vh={};var __;function d1(){return __||(__=1,(function(o){function e(k,ut){var Z=k.length;k.push(ut);t:for(;0<Z;){var mt=Z-1>>>1,X=k[mt];if(0<l(X,ut))k[mt]=ut,k[Z]=X,Z=mt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ut=k[0],Z=k.pop();if(Z!==ut){k[0]=Z;t:for(var mt=0,X=k.length,pt=X>>>1;mt<pt;){var bt=2*(mt+1)-1,le=k[bt],O=bt+1,ft=k[O];if(0>l(le,Z))O<X&&0>l(ft,le)?(k[mt]=ft,k[O]=Z,mt=O):(k[mt]=le,k[bt]=Z,mt=bt);else if(O<X&&0>l(ft,Z))k[mt]=ft,k[O]=Z,mt=O;else break t}}return ut}function l(k,ut){var Z=k.sortIndex-ut.sortIndex;return Z!==0?Z:k.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],_=1,p=null,y=3,S=!1,E=!1,R=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function A(k){for(var ut=i(m);ut!==null;){if(ut.callback===null)s(m);else if(ut.startTime<=k)s(m),ut.sortIndex=ut.expirationTime,e(g,ut);else break;ut=i(m)}}function I(k){if(R=!1,A(k),!E)if(i(g)!==null)E=!0,B||(B=!0,nt());else{var ut=i(m);ut!==null&&rt(I,ut.startTime-k)}}var B=!1,F=-1,Y=5,U=-1;function D(){return M?!0:!(o.unstable_now()-U<Y)}function G(){if(M=!1,B){var k=o.unstable_now();U=k;var ut=!0;try{t:{E=!1,R&&(R=!1,L(F),F=-1),S=!0;var Z=y;try{e:{for(A(k),p=i(g);p!==null&&!(p.expirationTime>k&&D());){var mt=p.callback;if(typeof mt=="function"){p.callback=null,y=p.priorityLevel;var X=mt(p.expirationTime<=k);if(k=o.unstable_now(),typeof X=="function"){p.callback=X,A(k),ut=!0;break e}p===i(g)&&s(g),A(k)}else s(g);p=i(g)}if(p!==null)ut=!0;else{var pt=i(m);pt!==null&&rt(I,pt.startTime-k),ut=!1}}break t}finally{p=null,y=Z,S=!1}ut=void 0}}finally{ut?nt():B=!1}}}var nt;if(typeof C=="function")nt=function(){C(G)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ct=lt.port2;lt.port1.onmessage=G,nt=function(){ct.postMessage(null)}}else nt=function(){v(G,0)};function rt(k,ut){F=v(function(){k(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var ut=3;break;default:ut=y}var Z=y;y=ut;try{return k()}finally{y=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,ut){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Z=y;y=k;try{return ut()}finally{y=Z}},o.unstable_scheduleCallback=function(k,ut,Z){var mt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?mt+Z:mt):Z=mt,k){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=Z+X,k={id:_++,callback:ut,priorityLevel:k,startTime:Z,expirationTime:X,sortIndex:-1},Z>mt?(k.sortIndex=Z,e(m,k),i(g)===null&&k===i(m)&&(R?(L(F),F=-1):R=!0,rt(I,Z-mt))):(k.sortIndex=X,e(g,k),E||S||(E=!0,B||(B=!0,nt()))),k},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(k){var ut=y;return function(){var Z=y;y=ut;try{return k.apply(this,arguments)}finally{y=Z}}}})(vh)),vh}var x_;function h1(){return x_||(x_=1,gh.exports=d1()),gh.exports}var _h={exports:{}},wn={};var y_;function p1(){if(y_)return wn;y_=1;var o=Wp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:_,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(_){return{$$typeof:f,_reason:_}},wn.createPortal=function(_,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(_,p,null,y)},wn.flushSync=function(_){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=p,s.p=y,s.d.f()}},wn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},wn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},wn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:R}):y==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},wn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(_,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(_,p){if(typeof _=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},wn.requestFormReset=function(_){s.d.r(_)},wn.unstable_batchedUpdates=function(_,p){return _(p)},wn.useFormState=function(_,p,y){return g.H.useFormState(_,p,y)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var S_;function m1(){if(S_)return _h.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_h.exports=p1(),_h.exports}var M_;function g1(){if(M_)return il;M_=1;var o=h1(),e=Wp(),i=m1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===r)return g(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,b=c.child;b;){if(b===a){x=!0,a=c,r=u;break}if(b===r){x=!0,r=c,a=u;break}b=b.sibling}if(!x){for(b=u.child;b;){if(b===a){x=!0,a=u,r=c;break}if(b===r){x=!0,r=u,a=c;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,L=null;function C(t,n,a){return t===a?!0:t===n?(v=t,!0):!1}function A(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(v=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var F=Object.assign,Y=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),bt=Symbol.for("react.legacy_hidden"),le=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),V=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case lt:return"Profiler";case nt:return"StrictMode";case ut:return"Suspense";case Z:return"SuspenseList";case pt:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case rt:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case mt:return n=t.displayName||null,n!==null?n:Lt(t.type)||"Memo";case X:n=t._payload,t=t._init;try{return Lt(t(n))}catch{}}return null}var Ct=Array.isArray,St=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},De=[],ee=-1;function $t(t){return{current:t}}function zt(t){0>ee||(t.current=De[ee],De[ee]=null,ee--)}function re(t,n){ee++,De[ee]=t.current,t.current=n}var Mt=$t(null),Gt=$t(null),ue=$t(null),Se=$t(null);function N(t,n){switch(re(ue,n),re(Gt,t),re(Mt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mv(n),t=Ev(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}zt(Mt),re(Mt,t)}function T(){zt(Mt),zt(Gt),zt(ue)}function $(t){var n=t.memoizedState;n!==null&&(Ps._currentValue=n.memoizedState,re(Se,t)),n=Mt.current;var a=Ev(n,t.type);n!==a&&(re(Gt,t),re(Mt,a))}function gt(t){Gt.current===t&&(zt(Mt),zt(Gt)),Se.current===t&&(zt(Se),Ps._currentValue=H)}var Et,vt;function qt(t){if(Et===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Et=n&&n[1]||"",vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+t+vt}var Ut=!1;function kt(t,n){if(!t||Ut)return"";Ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Pt){var W=Pt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Pt){W=Pt}xt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){W=Pt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Pt){if(Pt&&W&&typeof Pt.stack=="string")return[Pt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],b=u[1];if(x&&b){var P=x.split(`
`),Q=b.split(`
`);for(c=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===P.length||c===Q.length)for(r=P.length-1,c=Q.length-1;1<=r&&0<=c&&P[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(P[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||P[r]!==Q[c]){var st=`
`+P[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{Ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Yt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return kt(t.type,!1);case 11:return kt(t.type.render,!1);case 1:return kt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Yt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,oe=o.unstable_scheduleCallback,te=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,he=o.unstable_requestPaint,q=o.unstable_now,Dt=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,Wt=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,de=o.log,Xe=o.unstable_setDisableYieldValue,be=null,en=null;function pn(t){if(typeof de=="function"&&Xe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(be,t)}catch{}}var Dn=Math.clz32?Math.clz32:wl,Ji=Math.log,fo=Math.LN2;function wl(t){return t>>>=0,t===0?32:31-(Ji(t)/fo|0)|0}var dr=256,$i=262144,hr=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?c=li(r):(x&=b,x!==0?c=li(x):a||(a=b&~t,a!==0&&(c=li(a))))):(b=r&~u,b!==0?c=li(b):x!==0?c=li(x):a||(a=r&~t,a!==0&&(c=li(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Dl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Dn(a),c=1<<r;n|=t[r],a&=~c}return n}function Hu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),t}function ho(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function mr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,r,c,u){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,P=t.expirationTimes,Q=t.hiddenUpdates;for(a=x&~a;0<a;){var st=31-Dn(a),xt=1<<st;b[st]=0,P[st]=-1;var W=Q[st];if(W!==null)for(Q[st]=null,st=0;st<W.length;st++){var at=W[st];at!==null&&(at.lane&=-536870913)}a&=~xt}r!==0&&w(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(x&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Dn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Dn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function dt(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function wt(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:s_(t.type))}function Ft(t,n){var a=jt.p;try{return jt.p=t,n()}finally{jt.p=a}}var Vt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Vt,Zt="__reactProps$"+Vt,se="__reactContainer$"+Vt,ie="__reactEvents$"+Vt,Me="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,Je="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ue="__reactLoad$"+Vt;function ae(t){delete t[Nt],delete t[Zt],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[se]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hv(t);t!==null;){if(a=t[Nt])return a;t=Hv(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[Nt]||t[se]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Zn(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function ba(t){t[Ue]=void 0}var Ze=new Set,Pn={};function ln(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Pn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$r={},zi={};function by(t){return It.call(zi,t)?!0:It.call($r,t)?!1:Un.test(t)?zi[t]=!0:($r[t]=!0,!1)}var Le=!1;function lm(){var t=Le;return Le=!1,t}function Nl(t,n,a){if(by(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ll(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ay(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=cm(t)?"checked":"value";t._valueTracker=Ay(t,n,""+t[n])}}function um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=cm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Ry=/[\n"\\]/g;function ci(t){return t.replace(Ry,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ku(t,n,a,r,c,u,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Kn(n)):t.value!==""+Kn(n)&&(t.value=""+Kn(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Xu(t,Kn(t.value)):Xu(t,Kn(n)):a!=null?Xu(t,Kn(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Kn(b):t.removeAttribute("name")}function fm(t,n,a,r,c,u,x,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+Kn(a):"",n=n!=null?""+Kn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Vu(t)}function Xu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ts(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Kn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function dm(t,n,a){if(n!=null&&(n=""+Kn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Kn(a):""}function hm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Vu(t)}function es(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Cy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Cy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(pm(t,c,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&pm(t,u,n[u])}function ju(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(t){return Dy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var qu=null;function Yu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ns=null,is=null;function gm(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[Zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ku(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Zt]||null;if(!c)throw Error(s(90));ku(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&um(r)}break t;case"textarea":dm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ts(t,!!a.multiple,n,!1)}}}var Wu=!1;function vm(t,n,a){if(Wu)return t(n,a);Wu=!0;try{var r=t(n);return r}finally{if(Wu=!1,(ns!==null||is!==null)&&(Oc(),ns&&(n=ns,t=is,is=ns=null,gm(n),t)))for(n=0;n<t.length;n++)gm(t[n])}}function po(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Zt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(ea)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{Zu=!1}var Aa=null,Ku=null,zl=null;function _m(){if(zl)return zl;var t,n=Ku,a=n.length,r,c="value"in Aa?Aa.value:Aa.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return zl=c.slice(t,1<r?1-r:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Il(){return!0}function xm(){return!1}function In(t){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Il:xm,this.isPropagationStopped=xm,this}return F(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),n}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=In(Ra),go=F({},Ra,{view:0,detail:0}),Uy=In(go),Qu,Ju,vo,Fl=F({},go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(Qu=t.screenX-vo.screenX,Ju=t.screenY-vo.screenY):Ju=Qu=0,vo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),ym=In(Fl),Ny=F({},Fl,{dataTransfer:0}),Ly=In(Ny),Oy=F({},go,{relatedTarget:0}),$u=In(Oy),zy=F({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),Py=In(zy),Iy=F({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),By=In(Iy),Fy=F({},Ra,{data:0}),Sm=In(Fy),Hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ky(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Vy[t])?!!n[t]:!1}function tf(){return ky}var Xy=F({},go,{key:function(t){if(t.key){var n=Hy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Gy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jy=In(Xy),qy=F({},Fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=In(qy),Yy=F({},Ra,{submitter:0}),Wy=In(Yy),Zy=F({},go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),Ky=In(Zy),Qy=F({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jy=In(Qy),$y=F({},Fl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tS=In($y),eS=F({},Ra,{newState:0,oldState:0,source:0}),nS=In(eS),iS=[9,13,27,32],ef=ea&&"CompositionEvent"in window,_o=null;ea&&"documentMode"in document&&(_o=document.documentMode);var aS=ea&&"TextEvent"in window&&!_o,Em=ea&&(!ef||_o&&8<_o&&11>=_o),Tm=" ",bm=!1;function Am(t,n){switch(t){case"keyup":return iS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function rS(t,n){switch(t){case"compositionend":return Rm(n);case"keypress":return n.which!==32?null:(bm=!0,Tm);case"textInput":return t=n.data,t===Tm&&bm?null:t;default:return null}}function sS(t,n){if(as)return t==="compositionend"||!ef&&Am(t,n)?(t=_m(),zl=Ku=Aa=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Em&&n.locale!=="ko"?null:n.data;default:return null}}var oS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!oS[t.type]:n==="textarea"}function wm(t,n,a,r){ns?is?is.push(r):is=[r]:ns=r,n=Hc(n,"onChange"),0<n.length&&(a=new Bl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var xo=null,yo=null;function lS(t){gv(t,0)}function Hl(t){var n=mn(t);if(um(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(ea){var nf;if(ea){var af="oninput"in document;if(!af){var Nm=document.createElement("div");Nm.setAttribute("oninput","return;"),af=typeof Nm.oninput=="function"}nf=af}else nf=!1;Um=nf&&(!document.documentMode||9<document.documentMode)}function Lm(){xo&&(xo.detachEvent("onpropertychange",Om),yo=xo=null)}function Om(t){if(t.propertyName==="value"&&Hl(yo)){var n=[];wm(n,yo,t,Yu(t)),vm(lS,n)}}function cS(t,n,a){t==="focusin"?(Lm(),xo=n,yo=a,xo.attachEvent("onpropertychange",Om)):t==="focusout"&&Lm()}function uS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hl(yo)}function fS(t,n){if(t==="click")return Hl(n)}function dS(t,n){if(t==="input"||t==="change")return Hl(n)}function hS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:hS;function So(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!It.call(n,c)||!Qn(t[c],n[c]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=zm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=zm(a)}}function Im(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Im(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=rf(t.document)}return n}function sf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var pS=ea&&"documentMode"in document&&11>=document.documentMode,rs=null,of=null,Mo=null,lf=!1;function Fm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||rs==null||rs!==rf(r)||(r=rs,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mo&&So(Mo,r)||(Mo=r,r=Hc(of,"onSelect"),0<r.length&&(n=new Bl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=rs)))}function gr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ss={animationend:gr("Animation","AnimationEnd"),animationiteration:gr("Animation","AnimationIteration"),animationstart:gr("Animation","AnimationStart"),transitionrun:gr("Transition","TransitionRun"),transitionstart:gr("Transition","TransitionStart"),transitioncancel:gr("Transition","TransitionCancel"),transitionend:gr("Transition","TransitionEnd")},cf={},Hm={};ea&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete ss.animationend.animation,delete ss.animationiteration.animation,delete ss.animationstart.animation),"TransitionEvent"in window||delete ss.transitionend.transition);function vr(t){if(cf[t])return cf[t];if(!ss[t])return t;var n=ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hm)return cf[t]=n[a];return t}var Gm=vr("animationend"),Vm=vr("animationiteration"),km=vr("animationstart"),mS=vr("transitionrun"),gS=vr("transitionstart"),vS=vr("transitioncancel"),Xm=vr("transitionend"),jm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function yi(t,n){jm.set(t,n),ln(n,[t])}var _S=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var a=_S++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function qm(t){if(t==null||typeof t=="string")return t;var n=null,a=As;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ia(t,n){return t=qm(t),n=qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],os=0,ff=0;function Vl(){for(var t=os,n=ff=os=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&Ym(a,c,u)}}function kl(t,n,a,r){ui[os++]=t,ui[os++]=n,ui[os++]=a,ui[os++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,n,a,r){return kl(t,n,a,r),Xl(t)}function _r(t,n){return kl(t,null,null,n),Xl(t)}function Ym(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Dn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function Xl(t){if(50<Xo)throw Xo=0,Lc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ls={};function xS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,r){return new xS(t,n,a,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Wm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,u){var x=0;if(r=t,typeof r=="function")hf(r)&&(x=1);else if(typeof r=="string")x=YM(t,a,Mt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case pt:return t=Vn(31,a,n,c),t.elementType=pt,t.lanes=u,t;case G:return xr(a.children,c,u,n);case nt:x=8,c|=24;break;case lt:return t=Vn(12,a,n,c|2),t.elementType=lt,t.lanes=u,t;case ut:return t=Vn(13,a,n,c),t.elementType=ut,t.lanes=u,t;case Z:return t=Vn(19,a,n,c),t.elementType=Z,t.lanes=u,t;case bt:case O:return t=c|32,t=Vn(30,a,n,t),t.elementType=O,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case rt:x=10;break t;case ct:x=9;break t;case k:x=11;break t;case mt:x=14;break t;case X:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Vn(x,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function xr(t,n,a,r){return t=Vn(7,t,r,n),t.lanes=a,t}function pf(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function Zm(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},Km.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var cs=[],us=0,ql=null,Eo=0,di=[],hi=0,Ca=null,Ii=1,Bi="";function ra(t,n){cs[us++]=Eo,cs[us++]=ql,ql=t,Eo=n}function Qm(t,n,a){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ca=t;var r=Ii;t=Bi;var c=32-Dn(r)-1;r&=~(1<<c),a+=1;var u=32-Dn(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Ii=1<<32-Dn(n)+c|a<<c|r,Bi=u+t}else Ii=1<<u|a<<c|r,Bi=t}function Yl(t){t.return!==null&&(ra(t,1),Qm(t,1,0))}function gf(t){for(;t===ql;)ql=cs[--us],cs[us]=null,Eo=cs[--us],cs[us]=null;for(;t===Ca;)Ca=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function Jm(t,n){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ca,Ii=n.id,Bi=n.overflow,Ca=t}var yn=null,Ke=null,ye=!1,wa=null,pi=!1,vf=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw To(fi(n,t)),vf}function $m(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Nt]=t,n[Zt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<qo.length;a++)Te(qo[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),fm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),hm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||yv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Da(t,!0)}function Wl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:yn=yn.return}}function fs(t){if(t!==yn)return!1;if(!ye)return Wl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Yd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Da(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Fv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Fv(t)}else n===27?(n=Ke,qa(t.type)?(t=nh,nh=null,Ke=t):Ke=n):Ke=yn?gi(t.stateNode.nextSibling):null;return!0}function yr(){Ke=yn=null,ye=!1}function _f(){var t=wa;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),wa=null),t}function To(t){wa===null?wa=[t]:wa.push(t)}var xf=$t(null),Sr=null,sa=null;function Ua(t,n,a){re(xf,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=xf.current,zt(xf)}function Zl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function yf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=c;for(var P=0;P<n.length;P++)if(b.context===n[P]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),Zl(u.return,a,t),r||(x=null);break t}u=b.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Zl(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Zl(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Mr(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=c.type;Qn(c.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(c===Se.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Ps):t=[Ps])}c=c.return}return t!==null&&yf(n,t,a,r),n.flags|=262144,t!==null}function Kl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Er(t){Sr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return tg(Sr,t)}function Ql(t,n){return Sr===null&&Er(t),tg(t,n)}function tg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(s(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var yS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},SS=o.unstable_scheduleCallback,MS=o.unstable_NormalPriority,cn={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new yS,data:new Map,refCount:0}}function bo(t){t.refCount--,t.refCount===0&&SS(MS,function(){t.controller.abort()})}function eg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ao=null;function ES(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ro=null,Mf=0,Tr=0,ds=null;function TS(t,n){if(Ro===null){var a=Ro=[];Mf=0,Tr=Bd(),ds={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(ng,ng),n}function ng(){if(--Mf===0&&(Ao=null,Ro!==null)){ds!==null&&(ds.status="fulfilled");var t=Ro;Ro=null,Tr=0,ds=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function bS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var ig=St.S;St.S=function(t,n){if(Z0=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&TS(t,n),Ao!==null)for(var a=Ds;a!==null;)eg(a,Ao),a=a.next;if(a=t.types,a!==null){for(var r=Ds;r!==null;)eg(r,a),r=r.next;if(Tr!==0){r=Ao,r===null&&(r=Ao=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}ig!==null&&ig(t,n)};var br=$t(null);function Ef(){var t=br.current;return t!==null?t:We.pooledCache}function Jl(t,n){n===null?re(br,br.current):re(br,n.pool)}function ag(){var t=Ef();return t===null?null:{parent:cn._currentValue,pool:t}}var hs=Error(s(460)),Tf=Error(s(474)),$l=Error(s(542)),tc={then:function(){}};function rg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function sg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t}throw Rr=n,hs}}function Ar(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Rr=a,hs):a}}var Rr=null;function og(){if(Rr===null)throw Error(s(459));var t=Rr;return Rr=null,t}function lg(t){if(t===hs||t===$l)throw Error(s(483))}var ps=null,Co=0;function ec(t){var n=Co;return Co+=1,ps===null&&(ps=[]),sg(ps,t,n)}function Na(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function nc(t,n){throw n.$$typeof===Y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(K,j){if(t){var et=K.deletions;et===null?(K.deletions=[j],K.flags|=16):et.push(j)}}function a(K,j){if(!t)return null;for(;j!==null;)n(K,j),j=j.sibling;return null}function r(K){for(var j=new Map;K!==null;)K.key===null?j.set(K.index,K):j.set(K.key,K),K=K.sibling;return j}function c(K,j){return K=aa(K,j),K.index=0,K.sibling=null,K}function u(K,j,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<j?(K.flags|=2,j):et):(K.flags|=134217730,j)):(K.flags|=1048576,j)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,j,et,_t){return j===null||j.tag!==6?(j=pf(et,K.mode,_t),j.return=K,j):(j=c(j,et),j.return=K,j)}function P(K,j,et,_t){var Xt=et.type;return Xt===G?(K=st(K,j,et.props.children,_t,et.key),Na(K,et),K):j!==null&&(j.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===X&&Ar(Xt)===j.type)?(j=c(j,et.props),Na(j,et),j.return=K,j):(j=jl(et.type,et.key,et.props,null,K.mode,_t),Na(j,et),j.return=K,j)}function Q(K,j,et,_t){return j===null||j.tag!==4||j.stateNode.containerInfo!==et.containerInfo||j.stateNode.implementation!==et.implementation?(j=mf(et,K.mode,_t),j.return=K,j):(j=c(j,et.children||[]),j.return=K,j)}function st(K,j,et,_t,Xt){return j===null||j.tag!==7?(j=xr(et,K.mode,_t,Xt),j.return=K,j):(j=c(j,et),j.return=K,j)}function xt(K,j,et){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=pf(""+j,K.mode,et),j.return=K,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case U:return et=jl(j.type,j.key,j.props,null,K.mode,et),Na(et,j),et.return=K,et;case D:return j=mf(j,K.mode,et),j.return=K,j;case X:return j=Ar(j),xt(K,j,et)}if(Ct(j)||it(j))return j=xr(j,K.mode,et,null),j.return=K,j;if(typeof j.then=="function")return xt(K,ec(j),et);if(j.$$typeof===rt)return xt(K,Ql(K,j),et);nc(K,j)}return null}function W(K,j,et,_t){var Xt=j!==null?j.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Xt!==null?null:b(K,j,""+et,_t);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case U:return et.key===Xt?P(K,j,et,_t):null;case D:return et.key===Xt?Q(K,j,et,_t):null;case X:return et=Ar(et),W(K,j,et,_t)}if(Ct(et)||it(et))return Xt!==null?null:st(K,j,et,_t,null);if(typeof et.then=="function")return W(K,j,ec(et),_t);if(et.$$typeof===rt)return W(K,j,Ql(K,et),_t);nc(K,et)}return null}function at(K,j,et,_t,Xt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(et)||null,b(j,K,""+_t,Xt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case U:return K=K.get(_t.key===null?et:_t.key)||null,P(j,K,_t,Xt);case D:return K=K.get(_t.key===null?et:_t.key)||null,Q(j,K,_t,Xt);case X:return _t=Ar(_t),at(K,j,et,_t,Xt)}if(Ct(_t)||it(_t))return K=K.get(et)||null,st(j,K,_t,Xt,null);if(typeof _t.then=="function")return at(K,j,et,ec(_t),Xt);if(_t.$$typeof===rt)return at(K,j,et,Ql(j,_t),Xt);nc(j,_t)}return null}function Pt(K,j,et,_t){for(var Xt=null,Re=null,ne=j,ce=j=0,dn=null;ne!==null&&ce<et.length;ce++){ne.index>ce?(dn=ne,ne=null):dn=ne.sibling;var we=W(K,ne,et[ce],_t);if(we===null){ne===null&&(ne=dn);break}t&&ne&&we.alternate===null&&n(K,ne),j=u(we,j,ce),Re===null?Xt=we:Re.sibling=we,Re=we,ne=dn}if(ce===et.length)return a(K,ne),ye&&ra(K,ce),Xt;if(ne===null){for(;ce<et.length;ce++)ne=xt(K,et[ce],_t),ne!==null&&(j=u(ne,j,ce),Re===null?Xt=ne:Re.sibling=ne,Re=ne);return ye&&ra(K,ce),Xt}for(ne=r(ne);ce<et.length;ce++)dn=at(ne,K,ce,et[ce],_t),dn!==null&&(t&&(we=dn.alternate,we!==null&&ne.delete(we.key===null?ce:we.key)),j=u(dn,j,ce),Re===null?Xt=dn:Re.sibling=dn,Re=dn);return t&&ne.forEach(function(Qa){return n(K,Qa)}),ye&&ra(K,ce),Xt}function Kt(K,j,et,_t){if(et==null)throw Error(s(151));for(var Xt=null,Re=null,ne=j,ce=j=0,dn=null,we=et.next();ne!==null&&!we.done;ce++,we=et.next()){ne.index>ce?(dn=ne,ne=null):dn=ne.sibling;var Qa=W(K,ne,we.value,_t);if(Qa===null){ne===null&&(ne=dn);break}t&&ne&&Qa.alternate===null&&n(K,ne),j=u(Qa,j,ce),Re===null?Xt=Qa:Re.sibling=Qa,Re=Qa,ne=dn}if(we.done)return a(K,ne),ye&&ra(K,ce),Xt;if(ne===null){for(;!we.done;ce++,we=et.next())we=xt(K,we.value,_t),we!==null&&(j=u(we,j,ce),Re===null?Xt=we:Re.sibling=we,Re=we);return ye&&ra(K,ce),Xt}for(ne=r(ne);!we.done;ce++,we=et.next())we=at(ne,K,ce,we.value,_t),we!==null&&(t&&(dn=we.alternate,dn!==null&&ne.delete(dn.key===null?ce:dn.key)),j=u(we,j,ce),Re===null?Xt=we:Re.sibling=we,Re=we);return t&&ne.forEach(function(r1){return n(K,r1)}),ye&&ra(K,ce),Xt}function me(K,j,et,_t){if(typeof et=="object"&&et!==null&&et.type===G&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case U:t:{for(var Xt=et.key;j!==null;){if(j.key===Xt){if(Xt=et.type,Xt===G){if(j.tag===7){a(K,j.sibling),_t=c(j,et.props.children),Na(_t,et),_t.return=K,K=_t;break t}}else if(j.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===X&&Ar(Xt)===j.type){a(K,j.sibling),_t=c(j,et.props),Na(_t,et),_t.return=K,K=_t;break t}a(K,j);break}else n(K,j);j=j.sibling}et.type===G?(_t=xr(et.props.children,K.mode,_t,et.key),Na(_t,et),_t.return=K,K=_t):(_t=jl(et.type,et.key,et.props,null,K.mode,_t),Na(_t,et),_t.return=K,K=_t)}return x(K);case D:t:{for(Xt=et.key;j!==null;){if(j.key===Xt)if(j.tag===4&&j.stateNode.containerInfo===et.containerInfo&&j.stateNode.implementation===et.implementation){a(K,j.sibling),_t=c(j,et.children||[]),_t.return=K,K=_t;break t}else{a(K,j);break}else n(K,j);j=j.sibling}_t=mf(et,K.mode,_t),_t.return=K,K=_t}return x(K);case X:return et=Ar(et),me(K,j,et,_t)}if(Ct(et))return Pt(K,j,et,_t);if(it(et)){if(Xt=it(et),typeof Xt!="function")throw Error(s(150));return et=Xt.call(et),Kt(K,j,et,_t)}if(typeof et.then=="function")return me(K,j,ec(et),_t);if(et.$$typeof===rt)return me(K,j,Ql(K,et),_t);nc(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,j!==null&&j.tag===6?(a(K,j.sibling),_t=c(j,et),_t.return=K,K=_t):(a(K,j),_t=pf(et,K.mode,_t),_t.return=K,K=_t),x(K)):a(K,j)}return function(K,j,et,_t){try{Co=0;var Xt=me(K,j,et,_t);return ps=null,Xt}catch(ne){if(ne===hs||ne===$l)throw ne;var Re=Vn(29,ne,null,K.mode);return Re.lanes=_t,Re.return=K,Re}}}var Cr=cg(!0),ug=cg(!1),La=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Xl(t),Ym(t,null,a),n}return kl(t,r,n,a),Xl(t)}function wo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function Rf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Do(){if(Cf){var t=ds;if(t!==null)throw t}}function Uo(t,n,a,r){Cf=!1;var c=t.updateQueue;La=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var P=b,Q=P.next;P.next=null,x===null?u=Q:x.next=Q,x=P;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==x&&(b===null?st.firstBaseUpdate=Q:b.next=Q,st.lastBaseUpdate=P))}if(u!==null){var xt=c.baseState;x=0,st=Q=P=null,b=u;do{var W=b.lane&-536870913,at=W!==b.lane;if(at?(Ae&W)===W:(r&W)===W){W!==0&&W===Tr&&(Cf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Pt=t,Kt=b;W=n;var me=a;switch(Kt.tag){case 1:if(Pt=Kt.payload,typeof Pt=="function"){xt=Pt.call(me,xt,W);break t}xt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Kt.payload,W=typeof Pt=="function"?Pt.call(me,xt,W):Pt,W==null)break t;xt=F({},xt,W);break t;case 2:La=!0}}W=b.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[W]:at.push(W))}else at={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(Q=st=at,P=xt):st=st.next=at,x|=W;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;at=b,b=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);st===null&&(P=xt),c.baseState=P,c.firstBaseUpdate=Q,c.lastBaseUpdate=st,u===null&&(c.shared.lanes=0),Va|=x,t.lanes=x,t.memoizedState=xt}}function fg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function dg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)fg(a[t],n)}var Pa=$t(null),ic=$t(0);function hg(t,n){t=da,re(ic,t),re(Pa,n),da=t|n.baseLanes}function wf(){re(ic,da),re(Pa,Pa.current)}function Df(){da=ic.current,zt(Pa),zt(ic)}var bn=$t(null),Nn=null;function Ia(t){var n=t.alternate;re(An,An.current&1),re(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function Uf(t){re(An,An.current),re(bn,t),Nn===null&&(Nn=t)}function pg(t){t.tag===22?(re(An,An.current),re(bn,t),Nn===null&&(Nn=t)):Ba()}function Ba(){re(An,An.current),re(bn,bn.current)}function Jn(t){zt(bn),Nn===t&&(Nn=null),zt(An)}var An=$t(0);function No(t,n){re(bn,bn.current),re(An,n)}function Nf(t){zt(An),zt(bn),Nn===t&&(Nn=null)}function ac(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||th(a)||eh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,pe=null,je=null,un=null,rc=!1,ms=!1,wr=!1,sc=0,Lo=0,gs=null,AS=0;function rn(){throw Error(s(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function Of(t,n,a,r,c,u){return la=u,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=t===null||t.memoizedState===null?Qg:Jg,wr=!1,u=a(r,c),wr=!1,ms&&(u=gg(n,a,r,c)),mg(t),u}function mg(t){St.H=hc;var n=je!==null&&je.next!==null;if(la=0,un=je=pe=null,rc=!1,Lo=0,gs=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Kl(t)&&(fn=!0))}function gg(t,n,a,r){pe=t;var c=0;do{if(ms&&(gs=null),Lo=0,ms=!1,25<=c)throw Error(s(301));if(c+=1,un=je=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}St.H=OS,u=n(a,r)}while(ms);return u}function RS(){var t=St.H,n=t.useState()[0];return n=typeof n.then=="function"?Oo(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(pe.flags|=1024),n}function zf(){var t=sc!==0;return sc=0,t}function Pf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(rc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}rc=!1}la=0,un=je=pe=null,ms=!1,Lo=sc=0,gs=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?pe.memoizedState=un=t:un=un.next=t,un}function on(){if(je===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=un===null?pe.memoizedState:un.next;if(n!==null)un=n,je=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},un===null?pe.memoizedState=un=t:un=un.next=t}return un}function oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(t){var n=Lo;return Lo+=1,gs===null&&(gs=[]),t=sg(gs,t,n),n=pe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?Qg:Jg),t}function lc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Oo(t);if(t.$$typeof===ft)return;if(t.$$typeof===rt)return Tn(t)}throw Error(s(438,String(t)))}function Bf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=oc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=le;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function cc(t){var n=on();return Ff(n,je,t)}function Ff(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var b=x=null,P=null,Q=n,st=!1;do{var xt=Q.lane&-536870913;if(xt!==Q.lane?(Ae&xt)===xt:(la&xt)===xt){var W=Q.revertLane;if(W===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),xt===Tr&&(st=!0);else if((la&W)===W){Q=Q.next,W===Tr&&(st=!0);continue}else xt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(b=P=xt,x=u):P=P.next=xt,pe.lanes|=W,Va|=W;xt=Q.action,wr&&a(u,xt),u=Q.hasEagerState?Q.eagerState:a(u,xt)}else W={lane:xt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(b=P=W,x=u):P=P.next=W,pe.lanes|=xt,Va|=xt;Q=Q.next}while(Q!==null&&Q!==n);if(P===null?x=u:P.next=b,!Qn(u,t.memoizedState)&&(fn=!0,st&&(a=ds,a!==null)))throw a;t.memoizedState=u,t.baseState=x,t.baseQueue=P,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=t(u,x.action),x=x.next;while(x!==c);Qn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function vg(t,n,a){var r=pe,c=on(),u=ye;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!Qn((je||c).memoizedState,a);if(x&&(c.memoizedState=a,fn=!0),c=c.queue,kf(yg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||x||un!==null&&(un.memoizedState.tag&1)!==0,vs(t?9:8,{destroy:void 0},xg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));u||(la&127)!==0||_g(r,n,a)}return a}function _g(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=oc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function xg(t,n,a,r){n.value=a,n.getSnapshot=r,Sg(n)&&Mg(t)}function yg(t,n,a){return a(function(){Sg(n)&&Mg(t)})}function Sg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function Mg(t){var n=_r(t,2);n!==null&&qn(n,t,2)}function Gf(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),wr){pn(!0);try{a()}finally{pn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function Eg(t,n,a,r){return t.baseState=a,Ff(t,je,typeof r=="function"?r:ca)}function CS(t,n,a,r,c){if(dc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};St.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,Tg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function Tg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=St.T,x={};x.types=u!==null?u.types:null,St.T=x;try{var b=a(c,r),P=St.S;P!==null&&P(x,b),bg(t,n,b)}catch(Q){Vf(t,n,Q)}finally{u!==null&&x.types!==null&&(u.types=x.types),St.T=u}}else try{u=a(c,r),bg(t,n,u)}catch(Q){Vf(t,n,Q)}}function bg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ag(t,n,r)},function(r){return Vf(t,n,r)}):Ag(t,n,a)}function Ag(t,n,a){n.status="fulfilled",n.value=a,Rg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Tg(t,a)))}function Vf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Rg(n),n=n.next;while(n!==r)}t.action=null}function Rg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Cg(t,n){return n}function wg(t,n){if(ye){var a=We.formState;if(a!==null){t:{var r=pe;if(ye){if(Ke){e:{for(var c=Ke,u=pi;c.nodeType!==8;){if(!u){c=null;break e}if(c=gi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Ke=gi(c.nextSibling),r=c.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:n},a.queue=r,a=Wg.bind(null,pe,r),r.dispatch=a,r=Gf(!1),u=Wf.bind(null,pe,!1,r.queue),r=Bn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=CS.bind(null,pe,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Dg(t){var n=on();return Ug(n,je,t)}function Ug(t,n,a){if(n=Ff(t,n,Cg)[0],t=cc(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Oo(n)}catch(x){throw x===hs?$l:x}else r=n;n=on();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,vs(9,{destroy:void 0},wS.bind(null,c,a),null)),[r,u,t]}function wS(t,n){t.action=n}function Ng(t){var n=on(),a=je;if(a!==null)return Ug(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function vs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=oc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Lg(){return on().memoizedState}function uc(t,n,a,r){var c=Bn();pe.flags|=t,c.memoizedState=vs(1|n,{destroy:void 0},a,r===void 0?null:r)}function fc(t,n,a,r){var c=on();r=r===void 0?null:r;var u=c.memoizedState.inst;je!==null&&r!==null&&Lf(r,je.memoizedState.deps)?c.memoizedState=vs(n,u,a,r):(pe.flags|=t,c.memoizedState=vs(1|n,u,a,r))}function Og(t,n){uc(8390656,8,t,n)}function kf(t,n){fc(2048,8,t,n)}function DS(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=oc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function zg(t){var n=on().memoizedState;return DS({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Pg(t,n){return fc(4,2,t,n)}function Ig(t,n){return fc(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Fg(t,n,a){a=a!=null?a.concat([t]):null,fc(4,4,Bg.bind(null,n,t),a)}function Xf(){}function Hg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Gg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=t(),wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r}function jf(t,n,a){return a===void 0||(la&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Q0(),pe.lanes|=t,Va|=t,a)}function Vg(t,n,a,r){return Qn(a,n)?a:Pa.current!==null?(t=jf(t,a,r),Qn(t,n)||(fn=!0),t):(la&106)===0||(la&1073741824)!==0&&(Ae&261930)===0?(fn=!0,t.memoizedState=a):(t=Q0(),pe.lanes|=t,Va|=t,n)}function kg(t,n,a,r,c){var u=jt.p;jt.p=u!==0&&8>u?u:8;var x=St.T,b={};b.types=x!==null?x.types:null,St.T=b,Wf(t,!1,n,a);try{var P=c(),Q=St.S;if(Q!==null&&Q(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var st=bS(P,r);zo(t,n,st,ni(t))}else zo(t,n,r,ni(t))}catch(xt){zo(t,n,{then:function(){},status:"rejected",reason:xt},ni())}finally{jt.p=u,x!==null&&b.types!==null&&(x.types=b.types),St.T=x}}function US(){}function qf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Xg(t).queue;kg(t,c,n,H,a===null?US:function(){return jg(t),a(r)})}function Xg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function jg(t){var n=Xg(t);n.next===null&&(n=t.alternate.memoizedState),zo(t,n.next.queue,{},ni())}function Yf(){return Tn(Ps)}function qg(){return on().memoizedState}function Yg(){return on().memoizedState}function NS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ni();t=Oa(a);var r=za(n,t,a);r!==null&&(qn(r,n,a),wo(r,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function LS(t,n,a){var r=ni();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dc(t)?Zg(n,a):(a=df(t,n,a,r),a!==null&&(qn(a,t,r),Kg(a,n,r)))}function Wg(t,n,a){var r=ni();zo(t,n,a,r)}function zo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dc(t))Zg(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,b=u(x,a);if(c.hasEagerState=!0,c.eagerState=b,Qn(b,x))return kl(t,n,c,0),We===null&&Vl(),!1}catch{}if(a=df(t,n,c,r),a!==null)return qn(a,t,r),Kg(a,n,r),!0}return!1}function Wf(t,n,a,r){if(r={lane:2,revertLane:Bd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dc(t)){if(n)throw Error(s(479))}else n=df(t,a,r,2),n!==null&&qn(n,t,2)}function dc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Zg(t,n){ms=rc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Kg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var hc={readContext:Tn,use:lc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},Qg={readContext:Tn,use:lc,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:Og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,uc(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return uc(4194308,4,t,n)},useInsertionEffect:function(t,n){uc(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var r=t();if(wr){pn(!0);try{t()}finally{pn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Bn();if(a!==void 0){var c=a(n);if(wr){pn(!0);try{a(n)}finally{pn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=LS.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=Wg.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Xf,useDeferredValue:function(t,n){var a=Bn();return jf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=kg.bind(null,pe,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,c=Bn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Ae&127)!==0||_g(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Og(yg.bind(null,r,u,t),[t]),r.flags|=2048,vs(9,{destroy:void 0},xg.bind(null,r,u,a,n),null),a},useId:function(){var t=Bn(),n=We.identifierPrefix;if(ye){var a=Bi,r=Ii;a=(r&~(1<<32-Dn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=AS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Yf,useFormState:wg,useActionState:wg,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Bn().memoizedState=NS.bind(null,pe)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Jg={readContext:Tn,use:lc,useCallback:Hg,useContext:Tn,useEffect:kf,useImperativeHandle:Fg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Gg,useReducer:cc,useRef:Lg,useState:function(){return cc(ca)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=on();return Vg(a,je.memoizedState,t,n)},useTransition:function(){var t=cc(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:vg,useId:qg,useHostTransitionStatus:Yf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=on();return Eg(a,je,t,n)},useMemoCache:Bf,useCacheRefresh:Yg,useEffectEvent:zg},OS={readContext:Tn,use:lc,useCallback:Hg,useContext:Tn,useEffect:kf,useImperativeHandle:Fg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Gg,useReducer:Hf,useRef:Lg,useState:function(){return Hf(ca)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=on();return je===null?jf(a,t,n):Vg(a,je.memoizedState,t,n)},useTransition:function(){var t=Hf(ca)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:vg,useId:qg,useHostTransitionStatus:Yf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t,n){var a=on();return je!==null?Eg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Yg,useEffectEvent:zg};function Zf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:F({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),wo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ni(),c=Oa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(qn(n,t,r),wo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ni(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(qn(n,t,a),wo(n,t,a))}};function $g(t,n,a,r,c,u,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!So(a,r)||!So(c,u):!0}function t0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=F({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function e0(t){Gl(t)}function n0(t){console.error(t)}function i0(t){Gl(t)}function pc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function a0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Qf(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){pc(t,n)},a}function r0(t){return t=Oa(t),t.tag=3,t}function s0(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){a0(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){a0(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function zS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Mr(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?zc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===tc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),zd(t,r,c)),!1;case 22:return a.flags|=65536,r===tc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),zd(t,r,c)),!1}throw Error(s(435,a.tag))}return zd(t,r,c),zc(),!1}if(ye)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==vf&&(t=Error(s(422),{cause:r}),To(fi(t,a)))):(r!==vf&&(n=Error(s(423),{cause:r}),To(fi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=fi(r,a),c=Qf(t.stateNode,r,c),Rf(t,c),sn!==4&&(sn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,a),ko===null?ko=[u]:ko.push(u),sn!==4&&(sn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Qf(a.stateNode,r,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=r0(c),s0(c,t,a,r),Rf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?ug(n,null,a,r):Cr(n,t.child,a,r)}function o0(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var b in r)b!=="ref"&&(x[b]=r[b])}else x=r;return Er(n),r=Of(t,n,a,x,u,c),b=zf(),t!==null&&!fn?(Pf(t,n,c),ua(t,n,c)):(ye&&b&&Yl(n),n.flags|=1,gn(t,n,r,c),n.child)}function l0(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!hf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,c0(t,n,u,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!sd(t,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:So,a(x,r)&&t.ref===n.ref)return ua(t,n,c)}return n.flags|=1,t=aa(u,r),t.ref=n.ref,t.return=n,n.child=t}function c0(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(So(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,sd(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ua(t,n,c)}return $f(t,n,a,r,c)}function u0(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return f0(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(n,u!==null?u.cachePool:null),u!==null?hg(n,u):wf(),pg(n);else return r=n.lanes=536870912,f0(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(Jl(n,u.cachePool),hg(n,u),Ba(),n.memoizedState=null):(t!==null&&Jl(n,null),wf(),Ba());return gn(t,n,c,a),n.child}function Po(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function f0(t,n,a,r,c){var u=Ef();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Jl(n,null),wf(),pg(n),t!==null&&Mr(t,n,r,!0),n.childLanes=c,null}function mc(t,n){return n=gc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function d0(t,n,a){return Cr(n,t.child,null,a),t=mc(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function PS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=mc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Po(null,t);if(Uf(n),(t=Ke)?(t=Bv(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return mc(n,r)}var u=t.memoizedState;if(u!==null){var x=u.dehydrated;if(Uf(n),c)if(n.flags&256)n.flags&=-257,n=d0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Mr(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Pa.current===null){if(r=We,r!==null&&(x=dt(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,_r(t,x),qn(r,t,x),Jf;zc()}n=d0(t,n,a)}else t=u.treeContext,Ke=gi(x.nextSibling),yn=n,ye=!0,wa=null,pi=!1,t!==null&&Jm(n,t),n=mc(n,r),n.flags|=134221824;return n}return t=aa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _s(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,r,c){return Er(n),a=Of(t,n,a,r,void 0,c),r=zf(),t!==null&&!fn?(Pf(t,n,c),ua(t,n,c)):(ye&&r&&Yl(n),n.flags|=1,gn(t,n,a,c),n.child)}function h0(t,n,a,r,c,u){return Er(n),n.updateQueue=null,a=gg(n,r,a,c),mg(t),r=zf(),t!==null&&!fn?(Pf(t,n,u),ua(t,n,u)):(ye&&r&&Yl(n),n.flags|=1,gn(t,n,a,u),n.child)}function p0(t,n,a,r,c){if(Er(n),n.stateNode===null){var u=ls,x=a.contextType;typeof x=="object"&&x!==null&&(u=Tn(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},bf(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Tn(x):ls,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Zf(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&Kf.enqueueReplaceState(u,u.state,null),Uo(n,r,u,c),Do(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,P=Dr(a,b);u.props=P;var Q=u.context,st=a.contextType;x=ls,typeof st=="object"&&st!==null&&(x=Tn(st));var xt=a.getDerivedStateFromProps;st=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Q!==x)&&t0(n,u,r,x),La=!1;var W=n.memoizedState;u.state=W,Uo(n,r,u,c),Do(),Q=n.memoizedState,b||W!==Q||La?(typeof xt=="function"&&(Zf(n,a,xt,r),Q=n.memoizedState),(P=La||$g(n,a,P,r,W,Q,x))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),u.props=r,u.state=Q,u.context=x,r=P):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Af(t,n),x=n.memoizedProps,st=Dr(a,x),u.props=st,xt=n.pendingProps,W=u.context,Q=a.contextType,P=ls,typeof Q=="object"&&Q!==null&&(P=Tn(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==xt||W!==P)&&t0(n,u,r,P),La=!1,W=n.memoizedState,u.state=W,Uo(n,r,u,c),Do();var at=n.memoizedState;x!==xt||W!==at||La||t!==null&&t.dependencies!==null&&Kl(t.dependencies)?(typeof b=="function"&&(Zf(n,a,b,r),at=n.memoizedState),(st=La||$g(n,a,st,r,W,at,P)||t!==null&&t.dependencies!==null&&Kl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,at,P),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,at,P)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),u.props=r,u.state=at,u.context=P,r=st):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,_s(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Cr(n,t.child,null,c),n.child=Cr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ua(t,n,c),t}function m0(t,n,a,r){return yr(),n.flags|=256,gn(t,n,a,r),n.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ed(t){return{baseLanes:t,cachePool:ag()}}function nd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ei),t}function g0(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?Ia(n):Ba(),(t=Ke)?(t=Bv(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ca!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,yn=n,Ke=null)):t=null,t===null)throw Da(n);return eh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Ba(),c=n.mode,u=gc({mode:"hidden",children:u},c),r=xr(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=ed(a),r.childLanes=nd(t,x,a),n.memoizedState=td,Po(null,r)):(Ia(n),id(n,u))}var b=t.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return IS(t,n,u,x,r,P,b,a)}return c?(Ba(),c=r.fallback,u=n.mode,b=t.child,P=b.sibling,r=aa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?c=aa(P,c):(c=xr(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Po(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ed(a):(u=c.cachePool,u!==null?(b=cn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=ag(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=nd(t,x,a),n.memoizedState=td,Po(t.child,r)):(Ia(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function id(t,n){return n=gc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function gc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return Cr(n,t.child,null,a),t=id(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function IS(t,n,a,r,c,u,x,b){if(a)return n.flags&256?(Ia(n),n.flags&=-257,vc(t,n,b)):n.memoizedState!==null?(Ba(),n.child=t.child,n.flags|=128,null):(Ba(),u=c.fallback,x=n.mode,c=gc({mode:"visible",children:c.children},x),u=xr(u,x,b,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Cr(n,t.child,null,b),c=n.child,c.memoizedState=ed(b),c.childLanes=nd(t,r,b),n.memoizedState=td,Po(null,c));if(Ia(n),eh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,To({value:c,source:null,stack:null})),vc(t,n,b)}if(fn||Mr(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Pa.current!==null)return vc(t,n,b);if(r=We,r!==null&&(c=dt(r,b),c!==0&&c!==x.retryLane))throw x.retryLane=c,_r(t,c),qn(r,t,c),Jf;return th(u)||zc(),vc(t,n,b)}return th(u)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Ke=gi(u.nextSibling),yn=n,ye=!0,wa=null,pi=!1,t!==null&&Jm(n,t),n=id(n,c.children),n.flags|=134221824,n)}function v0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Zl(t.return,n,a)}function _0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ac(a)===null&&(n=t),t=t.sibling}return n}function _c(t,n,a,r,c,u){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function ad(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function rd(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=An.current;if(n.flags&128)return No(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,No(n,x),c==="backwards"&&t!==null?(ad(t),gn(t,n,r,a),ad(t)):gn(t,n,r,a),r=ye?Eo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,a,n);else if(t.tag===19)v0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=_0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ad(n)),_c(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ac(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}_c(n,!0,a,null,u,r);break;case"together":_c(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=_0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),_c(n,!1,c,a,u,r)}return n.child}function x0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ua(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Mr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function sd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Kl(t)))}function BS(t,n,a){switch(n.tag){case 3:N(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),yr();break;case 27:case 5:$(n);break;case 4:N(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ia(n),n.flags|=128,null;r=Mr(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?g0(t,n,a):(Ia(n),t=ua(t,n,a),t!==null?t.sibling:null)}Ia(n);break;case 19:if(n.flags&128)return rd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Mr(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return rd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),No(n,An.current),r)break;return null;case 22:return n.lanes=0,u0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return ua(t,n,a)}function y0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!sd(t,a)&&(n.flags&128)===0)return fn=!1,BS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,ye&&(n.flags&1048576)!==0&&Qm(n,Eo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ar(n.elementType),n.type=t,typeof t=="function")hf(t)?(r=Dr(t,r),n.tag=1,n=p0(null,n,t,r,a)):(n.tag=0,n=$f(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===k){n.tag=11,n=o0(null,n,t,r,a);break t}else if(c===mt){n.tag=14,n=l0(null,n,t,r,a);break t}else if(c===rt){n.tag=10,n.type=t,n=x0(null,n,a);break t}}throw n=Lt(t)||t,Error(s(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Dr(r,n.pendingProps),p0(t,n,r,c,a);case 3:t:{if(N(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Af(t,n),Uo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ua(n,cn,r),r!==u.cache&&yf(n,[cn],a,!0),Do(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=m0(t,n,r,a);break t}else if(r!==c){c=fi(Error(s(424)),n),To(c),n=m0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=gi(t.firstChild),yn=n,ye=!0,wa=null,pi=!0,a=ug(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(yr(),r===c){n=ua(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return _s(t,n),t===null?(a=jv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Tv(n.type,n.pendingProps,ue.current,n)):n.memoizedState=jv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return $(n),t===null&&ye&&(r=n.stateNode=Gv(n.type,n.pendingProps,ue.current),yn=n,pi=!0,c=Ke,qa(n.type)?(nh=c,Ke=gi(r.firstChild)):Ke=c),gn(t,n,n.pendingProps.children,a),_s(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=r=Ke)&&(r=NM(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,yn=n,Ke=gi(r.firstChild),pi=!1,c=!0):c=!1),c||Da(n)),$(n),c=n.type,u=n.pendingProps,x=t!==null?t.memoizedProps:null,r=u.children,Yd(c,u)?r=null:x!==null&&Yd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Of(t,n,RS,null,null,a),Ps._currentValue=c),_s(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=Ke)&&(a=LM(a,n.pendingProps,pi),a!==null?(n.stateNode=a,yn=n,Ke=null,t=!0):t=!1),t||Da(n)),null;case 13:return g0(t,n,a);case 4:return N(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Cr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return o0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,_s(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return x0(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Er(n),c=Tn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return l0(t,n,n.type,n.pendingProps,a);case 15:return c0(t,n,n.type,n.pendingProps,a);case 19:return rd(t,n,a);case 31:return PS(t,n,a);case 22:return u0(t,n,a,n.pendingProps);case 24:return Er(n),r=Tn(cn),t===null?(c=Ef(),c===null&&(c=We,u=Sf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},bf(n),Ua(n,cn,c)):((t.lanes&a)!==0&&(Af(t,n),Uo(n,null,null,a),Do()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ua(n,cn,r)):(r=u.cache,Ua(n,cn,r),r!==c.cache&&yf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Yl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:_s(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function fa(t){t.flags|=4}function od(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Zv(n,r):Zv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(ev())t.flags|=8192;else throw Rr=tc,Tf}else t.flags&=-16777217}function S0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Kv(n))if(ev())t.flags|=8192;else throw Rr=tc,Tf}function xc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Es|=n)}function Io(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function FS(t,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),oa(cn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fs(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),Qe(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(fa(n),u!==null?(Qe(n),S0(n,u)):(Qe(n),od(n,c,null,r,a))):u?u!==t.memoizedState?(fa(n),Qe(n),S0(n,u)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&fa(n),Qe(n),od(n,c,t,r,a)),null;case 27:if(gt(n),a=ue.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Mt.current,fs(n)?$m(n):(t=Gv(c,r,a),n.stateNode=t,fa(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(u=Mt.current,fs(n))$m(n);else{var x=Wo(ue.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[Nt]=n,u[Zt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;t:switch(Cn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&fa(n)}}return Qe(n),n.subtreeFlags&=-33554433,od(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&fa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ue.current,fs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||yv(t.nodeValue,a)),t||Da(n,!0)}else t=Wo(t).createTextNode(r),t[Nt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=fs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=fs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Nt]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),xc(n,n.updateQueue),Qe(n),null);case 4:return T(),t===null&&Vd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return oa(n.type),Qe(n),null;case 19:if(Nf(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Io(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ac(t),u!==null){for(n.flags|=128,Io(r,!1),t=u.updateQueue,n.updateQueue=t,xc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Wm(a,t),a=a.sibling;return No(n,An.current&1|2),ye&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Uc&&(n.flags|=128,c=!0,Io(r,!1),n.lanes=4194304)}else{if(!c)if(t=ac(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,xc(n,t),Io(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!ye)return Qe(n),null}else 2*q()-r.renderingStartTime>Uc&&a!==536870912&&(n.flags|=128,c=!0,Io(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,u=An.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?No(n,u):(a=u,re(bn,n),re(An,a),Nn===null&&(Nn=n)),ye&&ra(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return Jn(n),Df(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&xc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&zt(br),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function HS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(cn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return oa(n.type),null;case 22:case 23:return Jn(n),Df(),t!==null&&zt(br),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(cn),null;case 25:return null;default:return null}}function M0(t,n){switch(gf(n),n.tag){case 3:oa(cn),T();break;case 26:case 27:case 5:gt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Nf(n);break;case 10:oa(n.type);break;case 22:case 23:Jn(n),Df(),t!==null&&zt(br);break;case 24:oa(cn)}}function Bo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(b){Ve(n,n.return,b)}}function Fa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var x=r.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,c=n;var P=a,Q=b;try{Q()}catch(st){Ve(c,P,st)}}}r=r.next}while(r!==u)}}catch(st){Ve(n,n.return,st)}}function E0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{dg(n,a)}catch(r){Ve(t,t.return,r)}}}function T0(t,n,a){a.props=Dr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=na(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Uv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var x=new ii(t);p(t.child,!1,DM,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ve(t,n,b)}}function Rn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(t,n,c)}else a.current=null}function yc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Iv(t.stateNode,n[a])}function b0(t){for(var n=t.return;n!==null&&(cd(n)&&Iv(t.stateNode,n.stateNode),!ld(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(cd(n)&&UM(t.stateNode,n.stateNode),!ld(n));)n=n.return}function ld(t){return t.tag===5||t.tag===3||t.tag===27}function cd(t){return t&&t.tag===7&&t.stateNode!==null}function ud(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(t,t.return,c)}}function fd(t,n,a){try{var r=t.stateNode;dM(r,t.type,a,n),r[Zt]=n}catch(c){Ve(t,t.return,c)}}function A0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function dd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||A0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),yc(t,r),Le=!0;else if(c!==4&&(c===27&&(yc(t,r),r=null,qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(hd(t,n,a,r),t=t.sibling;t!==null;)hd(t,n,a,r),t=t.sibling}function Sc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),yc(t,r),Le=!0;else if(c!==4&&(c===27&&(yc(t,r),r=null,qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Sc(t,n,a,r),t=t.sibling;t!==null;)Sc(t,n,a,r),t=t.sibling}function R0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Cn(n,r,a),n[Nt]=t,n[Zt]=a}catch(u){Ve(t,t.return,u)}}var Mc=!1,$n=null;function C0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Mc=!0)}var Hi=null;function w0(){var t=Hi;return Hi=null,t}var kn=0;function xs(t,n,a,r,c){return kn=0,D0(t.child,n,a,r,c)}function D0(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var b=Kd(x);r.push(b),b.view&&(u=!0)}else u||Kd(x).view&&(u=!0);Mc=!0,wv(x,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||D0(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?Dv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function Ec(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ec(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(xs(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function pd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=na(r,a),u=ia(r.default,a.paired?r.share:r.enter);u!=="none"?xs(t,c,u,null,!1)?(Ec(t),a.paired||n||Rs(t,r.onEnter)):Gi(t.child,!1):Ec(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t,n),t=t.sibling;else Ec(t)}function md(t){if($n!==null&&$n.size!==0){var n=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ia(a.default,a.share);if(u!=="none"&&(xs(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Rs(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}md(t)}t=t.sibling}}}function gd(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),r=$n!==null?$n.get(a):void 0,c=ia(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(xs(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,$n.delete(a),Rs(t,n.onShare)):Rs(t,n.onExit):Gi(t.child,!1)),$n!==null&&md(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t),t=t.sibling;else $n!==null&&md(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&xs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function vd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}vd(t)}t=t.sibling}}function Tc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),vd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Tc(t),t=t.sibling;else vd(t)}function N0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&N0(t),t=t.sibling}function _d(t,n,a,r,c,u,x){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(u!==null&&kn<u.length){var Q=u[kn],st=Kd(P);(Q.view||st.view)&&(b=!0);var xt;if(xt=(t.flags&4)===0)if(st.clip)xt=!0;else{xt=Q.rect;var W=st.rect;xt=xt.y!==W.y||xt.x!==W.x||xt.height!==W.height||xt.width!==W.width}xt&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&wv(P,kn===0?a:a+"_"+kn,c),b&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(P,kn===0?r:r+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:_d(t,n.child,a,r,c,u,x)&&(b=!0));n=n.sibling}return b}function L0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=na(a,r),u=ia(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;kn=0,c=_d(r,b,c,c,u,x,!1),(t.flags&4)!==0&&c&&Rs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&L0(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,xd=!1,O0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ki=!1,Ho=!1,bc=!1,yd=!1;function GS(t,n,a){if(t=t.containerInfo,jd=Is,t=Bm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var b=0,P=-1,Q=-1,st=0,xt=0,W=t,at=null;e:for(;;){for(var Pt;W!==r||u!==0&&W.nodeType!==3||(P=b+u),W!==x||c!==0&&W.nodeType!==3||(Q=b+c),W.nodeType===3&&(b+=W.nodeValue.length),(Pt=W.firstChild)!==null;)at=W,W=Pt;for(;;){if(W===t)break e;if(at===r&&++st===u&&(P=b),at===x&&++xt===c&&(Q=b),(Pt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Pt}r=P===-1||Q===-1?null:{start:P,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(qd={focusedElem:t,selectionRange:r},Is=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&gd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&C0(t),Ac(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gd(r),Ac(a);continue}else if(r!==null&&r.memoizedState!==null){a&&C0(t),Ac(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Mn=r):(a&&U0(t),Ac(a))}}$n=null}function Ac(t){for(;Mn!==null;){var n=Mn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=Dr(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ve(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$d(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=na(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ia(c.default,c.update),c!=="none"&&xs(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Mn=r;break}Mn=n.return}}function z0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),r&4&&Bo(5,a);break;case 1:if(Xi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ve(a,a.return,x)}else{var c=Dr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ve(a,a.return,x)}}r&64&&E0(a),r&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{dg(t,n)}catch(x){Ve(a,a.return,x)}}break;case 27:n===null&&r&4&&R0(a);case 26:case 5:Xi(t,a),n===null&&r&4&&ud(a),r&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),r&4&&F0(t,a);break;case 13:Xi(t,a),r&4&&H0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=$S.bind(null,a),OM(t,a))));break;case 22:if(r=a.memoizedState!==null||Sn,!r){var u=n!==null&&n.memoizedState!==null||Fe;n=Sn,c=Fe,Sn=r,(Fe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Xi(t,a),Sn=n,Fe=c}break;case 30:Xi(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:Xi(t,a)}}function Sd(t,n){for(t=t.child;t!==null;)P0(t,n),t=t.sibling}function P0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(P){Ve(t,t.return,P)}Md(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(P){Ve(t,t.return,P)}break;case 18:try{var b=t.stateNode;n?Cv(b,!0):Cv(t.stateNode,!1)}catch(P){Ve(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Sd(t,n);break;default:Sd(t,n)}}function Md(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:P0(a,r);break t;case 22:a.memoizedState===null&&Md(a,r);break t;default:Md(a,r)}}t=t.sibling}}function I0(t){var n=t.alternate;n!==null&&(t.alternate=null,I0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Xn=!1;function Si(t,n,a){for(a=a.child;a!==null;)B0(t,n,a),a=a.sibling}function B0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Fe||Rn(a,n),Si(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Rn(a,n),Fo(a);var r=$e,c=Xn;qa(a.type)&&($e=a.stateNode,Xn=!1),Si(t,n,a),Vv(a.stateNode,a.type,a.memoizedProps),$e=r,Xn=c;break;case 5:Fe||Rn(a,n),Fo(a);case 6:if(a.tag===6&&Fo(a),r=$e,c=Xn,$e=null,Si(t,n,a),$e=r,Xn=c,$e!==null)if(Xn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}else try{$e.removeChild(a.stateNode),Le=!0}catch(u){Ve(a,n,u)}break;case 18:$e!==null&&(Xn?(t=$e,Rv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Bs(t)):Rv($e,a.stateNode));break;case 4:r=$e,c=Xn,$e=a.stateNode.containerInfo,Xn=!0,Si(t,n,a),$e=r,Xn=c;break;case 0:case 11:case 14:case 15:Fa(2,a,n),Fe||Fa(4,a,n),Si(t,n,a);break;case 1:Fe||(Rn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&T0(a,n,r)),Si(t,n,a);break;case 21:Si(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Si(t,n,a),Fe=r;break;case 30:Rn(a,n),Si(t,n,a);break;case 7:Fe||Rn(a,n),Si(t,n,a);break;default:Si(t,n,a)}}function F0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(a){Ve(n,n.return,a)}}}function H0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(a){Ve(n,n.return,a)}}function VS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new O0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new O0),n;default:throw Error(s(435,t.tag))}}function Rc(t,n){var a=VS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=tM.bind(null,t,r);r.then(c,c)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=t,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(qa(P.type)){$e=P.stateNode,Xn=!1;break t}break;case 5:$e=P.stateNode,Xn=!1;break t;case 3:case 4:$e=P.stateNode.containerInfo,Xn=!0;break t}P=P.return}if($e===null)throw Error(s(160));B0(x,b,u),$e=null,Xn=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)G0(n,t,a),n=n.sibling}var Mi=null;function G0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}Fn(n,t,a),Hn(t),c&4&&(Fa(3,t,t.return),Bo(3,t),Fa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Mi,Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=Tv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Cn(r,n,a),r[Nt]=t,Ne(r),n=r;break t;case"link":if(u=Wv("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=Wv("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break e}}r=c.createElement(n),Cn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nt]=t,Ne(r),n=r}t.stateNode=n}else Sn||sh(u,t.type,t.stateNode);else t.stateNode=Yv(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Sn||sh(u,t.type,t.stateNode):Yv(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fd(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),r!==null&&c&4&&fd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Fn(n,t,a),Vi=u,Hn(t),c&512&&(Fe||r===null||Rn(r,r.return)),t.flags&32){n=t.stateNode;try{es(n,""),Le=!0}catch(st){Ve(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,fd(t,n,r!==null?r.memoizedProps:n)),c&1024&&(xd=!0);break;case 6:if(Fn(n,t,a),Hn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(st){Ve(t,t.return,st)}}break;case 3:if(Le=!1,Vc=null,u=Mi,Mi=Zo(n.containerInfo),Fn(n,t,a),Mi=u,Hn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Bs(n.containerInfo)}catch(st){Ve(t,t.return,st)}xd&&(xd=!1,V0(t)),Le=!1;break;case 4:c=Vi,Vi=Sn,r=lm(),u=Mi,Mi=Zo(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Mi=u,Le&&Ho&&(bc=!0),Le=r,Vi=c;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Dc=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 22:u=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var b=Sn,P=Fe,Q=Vi;Sn=b||u,Vi=Q||u,Fe=P||x,Fn(n,t,a),Fe=P,Vi=Q,Sn=b,Hn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||Sn||Fe||(n=x||Fe,a=Sn,r=Fe,Sn=u||Sn,Fe=n,Ha(t,2),Sn=a,Fe=r),!u&&Vi||Sd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Rc(t,a))));break;case 19:Fn(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 30:c&512&&(Fe||r===null||Rn(r,r.return)),c=lm(),u=Ho,x=(a&335544064)===a,b=t.memoizedProps,Ho=x&&ia(b.default,b.update)!=="none",Fn(n,t,a),Hn(t),x&&r!==null&&Le&&(t.flags|=4),Ho=u,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(A0(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(cd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(ld(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,P=dd(t);Sc(t,P,b,x);break;case 5:var Q=a.stateNode;a.flags&32&&(es(Q,""),a.flags&=-33);var st=dd(t);Sc(t,st,Q,x);break;case 3:case 4:var xt=a.stateNode.containerInfo,W=dd(t);hd(t,W,xt,x);break;default:throw Error(s(161))}}catch(at){Ve(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function V0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;V0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function ys(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)k0(n,t),n=n.sibling;else L0(n)}function k0(t,n){var a=t.alternate;if(a===null)pd(t,!1);else switch(t.tag){case 3:if(yd=ki=!1,w0(),ys(n,t),!ki&&!bc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Dv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yd=!0}Hi=null;break;case 5:ys(n,t);break;case 4:r=ki,ki=!1,ys(n,t),ki&&(bc=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?pd(t,!1):ys(n,t));break;case 30:r=ki,c=w0(),ki=!1,ys(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,x=t.stateNode;n=na(u,x),x=na(a.memoizedProps,x);var b=ia(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=_d(t,a,n,x,b,u,!0),kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rs(t,t.memoizedProps.onUpdate),Hi=c):c!==null&&(c.push.apply(c,Hi),Hi=c),ki=(t.flags&32)!==0?!0:r;break;default:ys(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)z0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Fa(4,a,a.return),Ha(a,r);break;case 1:Rn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&T0(a,a.return,c),Ha(a,r);break;case 27:(r&2)!==0&&Vv(a.stateNode,a.type,a.memoizedProps);case 5:Rn(a,a.return),a.tag!==5&&a.tag!==27||Fo(a),Ha(a,r);break;case 6:Fo(a);break;case 26:Rn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:Rn(a,a.return),Ha(a,r);break;case 7:Rn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,x=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ei(c,u,a),Bo(4,u);break;case 1:if(Ei(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Ve(r,r.return,st)}if(r=u,c=r.updateQueue,c!==null){var P=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)fg(Q[c],P)}catch(st){Ve(r,r.return,st)}}b&&x&64&&E0(u),Fi(u,u.return);break;case 27:(a&2)!==0&&R0(u);case 5:u.tag!==5&&u.tag!==27||b0(u),Ei(c,u,a),b&&r===null&&x&4&&ud(u),Fi(u,u.return);break;case 6:b0(u);break;case 26:P=u.stateNode,u.memoizedState!==null||P===null||Sn||sh(Zo(P.ownerDocument),u.type,P),Ei(c,u,a),b&&r===null&&x&4&&ud(u),Fi(u,u.return);break;case 12:Ei(c,u,a);break;case 31:Ei(c,u,a),b&&x&4&&F0(c,u);break;case 13:Ei(c,u,a),b&&x&4&&H0(c,u);break;case 22:u.memoizedState===null&&Ei(c,u,a),Fi(u,u.return);break;case 30:Ei(c,u,a),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ei(c,u,a)}n=n.sibling}}function Ed(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&bo(a))}function Td(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&bo(t))}function mi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)X0(t,n,a,r),n=n.sibling;else c&&N0(n)}function X0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Tc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,r),u&2048&&Bo(9,n);break;case 1:mi(t,n,a,r);break;case 3:mi(t,n,a,r),c&&yd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&bo(u)));break;case 12:if(u&2048){mi(t,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,b=x.id,P=x.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){Ve(n,n.return,Q)}}else mi(t,n,a,r);break;case 31:mi(t,n,a,r);break;case 13:mi(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Tc(b),x._visibility&2?mi(t,n,a,r):Go(t,n)):(c&&b!==null&&b.memoizedState!==null&&Tc(n),x._visibility&2?mi(t,n,a,r):(x._visibility|=2,Ss(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Ed(b,n);break;case 24:mi(t,n,a,r),u&2048&&Td(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(t,n,a,r);break;default:mi(t,n,a,r)}}function Ss(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,x=n,b=a,P=r,Q=x.flags;switch(x.tag){case 0:case 11:case 15:Ss(u,x,b,P,c),Bo(8,x);break;case 23:break;case 22:var st=x.stateNode;x.memoizedState!==null?st._visibility&2?Ss(u,x,b,P,c):Go(u,x):(st._visibility|=2,Ss(u,x,b,P,c)),c&&Q&2048&&Ed(x.alternate,x);break;case 24:Ss(u,x,b,P,c),c&&Q&2048&&Td(x.alternate,x);break;default:Ss(u,x,b,P,c)}n=n.sibling}}function Go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Go(a,r),c&2048&&Ed(r.alternate,r);break;case 24:Go(a,r),c&2048&&Td(r.alternate,r);break;default:Go(a,r)}n=n.sibling}}var Ur=8192;function Nr(t,n,a){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)j0(t,n,a),t=t.sibling}function j0(t,n,a){switch(t.tag){case 26:Nr(t,n,a),t.flags&Ur&&(t.memoizedState!==null?WM(a,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jv(a,t)));break;case 5:Nr(t,n,a),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&Jv(a,t));break;case 3:case 4:var r=Mi;Mi=Zo(t.stateNode.containerInfo),Nr(t,n,a),Mi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Nr(t,n,a),Ur=r):Nr(t,n,a));break;case 30:if((t.flags&Ur)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,$n===null&&($n=new Map),$n.set(r,c)}Nr(t,n,a);break;default:Nr(t,n,a)}}function q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,W0(r,t)}q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Y0(t),t=t.sibling}function Y0(t){switch(t.tag){case 0:case 11:case 15:Vo(t),t.flags&2048&&Fa(9,t,t.return);break;case 3:Vo(t);break;case 12:Vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Cc(t)):Vo(t);break;default:Vo(t)}}function Cc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,W0(r,t)}q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Cc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cc(n));break;default:Cc(n)}t=t.sibling}}function W0(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Fa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else t:for(a=t;Mn!==null;){r=Mn;var c=r.sibling,u=r.return;if(I0(r),r===a){Mn=null;break t}if(c!==null){c.return=u,Mn=c;break t}Mn=u}}}var kS={getCacheForType:function(t){var n=Tn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(cn).controller.signal}},XS=typeof WeakMap=="function"?WeakMap:Map,Ie=0,We=null,Ee=null,Ae=0,Ge=0,ti=null,Ga=!1,Ms=!1,bd=!1,da=0,sn=0,Va=0,Lr=0,wc=0,ei=0,Es=0,ko=null,jn=null,Ad=!1,Dc=0,Z0=0,Uc=1/0,Nc=null,ka=null,nn=0,Ti=null,Or=null,ji=0,Rd=0,Cd=null,K0=null,Ts=null,bs=null,As=null,Xo=0,Lc=null;function ni(){return(Ie&2)!==0&&Ae!==0?Ae&-Ae:St.T!==null?Bd():wt()}function Q0(){if(ei===0)if((Ae&536870912)===0||ye){var t=$i;$i<<=1,($i&3932160)===0&&($i=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function Rs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Uv(na(t.memoizedProps,a))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function qn(t,n,a){(t===We&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Xa(t,Ae,ei,!1)),mr(t,a),((Ie&2)===0||t!==We)&&(t===We&&((Ie&2)===0&&(Lr|=a),sn===4&&Xa(t,Ae,ei,!1)),qi(t))}function J0(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),c=r?YS(t,n):Dd(t,n,!0),u=r;do{if(c===0){Ms&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!jS(a)){c=Dd(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;c=ko;var P=b.current.memoizedState.isDehydrated;if(P&&(Cs(b,x).flags|=256),x=Dd(b,x,!1),x!==2&&x!==6){if(bd&&!P){b.errorRecoveryDisabledLanes|=u,Lr|=u,c=4;break t}u=jn,jn=c,u!==null&&(jn===null?jn=u:jn.push.apply(jn,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Cs(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ei,!Ga);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Dc+300-q(),10<c)){if(Xa(r,n,ei,!Ga),pr(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=Zd($0.bind(null,r,a,jn,Nc,Ad,n,ei,Lr,Es,Ga,u,"Throttled",-0,0),c);break t}$0(r,a,jn,Nc,Ad,n,ei,Lr,Es,Ga,u,null,-0,0)}}break}while(!0);qi(t)}function $0(t,n,a,r,c,u,x,b,P,Q,st,xt,W,at){t.timeoutHandle=-1;var Pt=n.subtreeFlags,Kt=(u&335544064)===u;if(xt=null,(Kt||Pt&8192||(Pt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,j0(n,u,xt),Kt&&(Pt=xt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=Jo.bind(Pt),Kt.finished.then(Pt,Pt))),Pt=(u&62914560)===u?Dc-q():(u&4194048)===u?Z0-q():0,Pt=ZM(xt,Pt),Pt!==null)){ji=u,t.cancelPendingCommit=Pt(ov.bind(null,t,n,u,a,r,c,x,b,P,Q,st,xt,null,W,at)),Xa(t,u,x,!Q);return}ov(t,n,u,a,r,c,x,b,P,Q,st,xt)}function jS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!Qn(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=Dl(t,n),n&=~wc,n&=~Lr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Dn(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&w(t,a,n)}function Oc(){return(Ie&6)===0?(jo(0),!1):!0}function wd(){if(Ee!==null){if(Ge===0)var t=Ee.return;else t=Ee,sa=Sr=null,If(t),ps=null,Co=0,t=Ee;for(;t!==null;)M0(t.alternate,t),t=t.return;Ee=null}}function Cs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,mM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,wd(),We=t,Ee=a=aa(t.current,null),Ae=n,Ge=0,ti=null,Ga=!1,Ms=Ta(t,n),bd=!1,Es=ei=wc=Lr=Va=sn=0,jn=ko=null,Ad=!1,da=Dl(t,n),Vl(),a}function tv(t,n){pe=null,St.H=hc,n===hs||n===$l?(n=og(),Ge=3):n===Tf?(n=og(),Ge=4):Ge=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,Ee===null&&(sn=1,pc(t,fi(n,t.current)))}function ev(){var t=bn.current;return t===null?!0:(Ae&4194048)===Ae?Nn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Nn:!1}function nv(){var t=St.H;return St.H=hc,t===null?hc:t}function iv(){var t=St.A;return St.A=kS,t}function zc(){sn=4,Ga||(Ae&4194048)!==Ae&&bn.current!==null||(Ms=!0),(Va&134217727)===0&&(Lr&134217727)===0||We===null||Xa(We,Ae,ei,!1)}function Dd(t,n,a){var r=Ie;Ie|=2;var c=nv(),u=iv();(We!==t||Ae!==n)&&(Nc=null,Cs(t,n)),n=!1;var x=sn;t:do try{if(Ge!==0&&Ee!==null){var b=Ee,P=ti;switch(Ge){case 8:wd(),x=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var Q=Ge;if(Ge=0,ti=null,ws(t,b,P,Q),a&&Ms){x=0;break t}break;default:Q=Ge,Ge=0,ti=null,ws(t,b,P,Q)}}qS(),x=sn;break}catch(st){tv(t,st)}while(!0);return n&&t.shellSuspendCounter++,sa=Sr=null,Ie=r,St.H=c,St.A=u,Ee===null&&(We=null,Ae=0,Vl()),x}function qS(){for(;Ee!==null;)av(Ee)}function YS(t,n){var a=Ie;Ie|=2;var r=nv(),c=iv();We!==t||Ae!==n?(Nc=null,Uc=q()+500,Cs(t,n)):Ms=Ta(t,n);t:do try{if(Ge!==0&&Ee!==null){n=Ee;var u=ti;e:switch(Ge){case 1:Ge=0,ti=null,ws(t,n,u,1);break;case 2:case 9:if(rg(u)){Ge=0,ti=null,rv(n);break}n=function(){Ge!==2&&Ge!==9||We!==t||(Ge=7),qi(t)},u.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:rg(u)?(Ge=0,ti=null,rv(n)):(Ge=0,ti=null,ws(t,n,u,7));break;case 5:var x=null;switch(Ee.tag){case 26:x=Ee.memoizedState;case 5:case 27:var b=Ee;if(x?Kv(x):b.stateNode.complete){Ge=0,ti=null;var P=b.sibling;if(P!==null)Ee=P;else{var Q=b.return;Q!==null?(Ee=Q,Pc(Q)):Ee=null}break e}}Ge=0,ti=null,ws(t,n,u,5);break;case 6:Ge=0,ti=null,ws(t,n,u,6);break;case 8:wd(),sn=6;break t;default:throw Error(s(462))}}WS();break}catch(st){tv(t,st)}while(!0);return sa=Sr=null,St.H=r,St.A=c,Ie=a,Ee!==null?0:(We=null,Ae=0,Vl(),sn)}function WS(){for(;Ee!==null&&!Bt();)av(Ee)}function av(t){var n=y0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Pc(t):Ee=n}function rv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=h0(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=h0(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:If(n);var r=n;r===yn&&(ye?(Wl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Wl(r),ye=!0));default:M0(a,n),n=Ee=Wm(n,da),n=y0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Pc(t):Ee=n}function ws(t,n,a,r){sa=Sr=null,If(n),ps=null,Co=0;var c=n.return;try{if(zS(t,c,n,a,Ae)){sn=1,pc(t,fi(a,t.current)),Ee=null;return}}catch(u){if(c!==null)throw Ee=c,u;sn=1,pc(t,fi(a,t.current)),Ee=null;return}n.flags&32768?(ye||r===1?t=!0:Ms||(Ae&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),sv(n,t)):Pc(n)}function Pc(t){var n=t;do{if((n.flags&32768)!==0){sv(n,Ga);return}t=n.return;var a=FS(n.alternate,n,da);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);sn===0&&(sn=5)}function sv(t,n){do{var a=HS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);sn=6,Ee=null}function ov(t,n,a,r,c,u,x,b,P,Q,st,xt){t.cancelPendingCommit=null;do Ic();while(nn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,Ae=0),Or=n,Ti=t,ji=a,Cd=c,K0=r,ZS(t,n,a,x,b,P,xt)}}function ZS(t,n,a,r,c,u,x){var b=n.lanes|n.childLanes;if(Rd=b,b|=ff,Gu(t,a,b,r,c,u),bs=null,(a&335544064)===a?(As=ES(t),r=10262):(As=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,eM(Rt,function(){return Od(),null})):(t.callbackNode=null,t.callbackPriority=0),Mc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null,c=jt.p,jt.p=2,u=Ie,Ie|=4;try{GS(t,n,a)}finally{Ie=u,jt.p=c,St.T=r}}nn=1,Mc?Ts=SM(x,t.containerInfo,As,Ud,Nd,QS,Ld,Od,KS):(Ud(),Nd(),Ld())}function KS(t){if(nn!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function QS(){nn===3&&(nn=0,k0(Or,Ti),nn=4)}function Ud(){if(nn===1){nn=0;var t=Ti,n=Or,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=St.T,St.T=null;var c=jt.p;jt.p=2;var u=Ie;Ie|=4;try{Ho=bc=!1,G0(n,t,a),a=qd;var x=Bm(t.containerInfo),b=a.focusedElem,P=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&Im(b.ownerDocument.documentElement,b)){if(P!==null&&sf(b)){var Q=P.start,st=P.end;if(st===void 0&&(st=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(st,b.value.length);else{var xt=b.ownerDocument||document,W=xt&&xt.defaultView||window;if(W.getSelection){var at=W.getSelection(),Pt=b.textContent.length,Kt=Math.min(P.start,Pt),me=P.end===void 0?Kt:Math.min(P.end,Pt);!at.extend&&Kt>me&&(x=me,me=Kt,Kt=x);var K=Pm(b,Kt),j=Pm(b,me);if(K&&j&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==j.node||at.focusOffset!==j.offset)){var et=xt.createRange();et.setStart(K.node,K.offset),at.removeAllRanges(),Kt>me?(at.addRange(et),at.extend(j.node,j.offset)):(et.setEnd(j.node,j.offset),at.addRange(et))}}}}for(xt=[],at=b;at=at.parentNode;)at.nodeType===1&&xt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<xt.length;b++){var _t=xt[b];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Is=!!jd,qd=jd=null}finally{Ie=u,jt.p=c,St.T=r}}t.current=n,nn=2}}function Nd(){if(nn===2){nn=0;var t=Ti,n=Or,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var r=jt.p;jt.p=2;var c=Ie;Ie|=4;try{z0(t,n.alternate,n)}finally{Ie=c,jt.p=r,St.T=a}}nn=3}}function Ld(){if(nn===4||nn===3){nn=0;var t=Ts;Ts=null,he();var n=Ti,a=Or,r=ji,c=K0,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Or=Ti=null,lv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),tt(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=St.T,u=jt.p,jt.p=2,St.T=null;try{for(var x=n.onRecoverableError,b=0;b<c.length;b++){var P=c[b];x(P.value,{componentStack:P.stack})}}finally{St.T=a,jt.p=u}}if(c=bs,x=As,As=null,c!==null&&(bs=null,x===null&&(x=[]),t!==null))for(P=0;P<c.length;P++)a=(0,c[P])(x),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&Ic(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Lc?Xo++:(Xo=0,Lc=n):(Xo=0,Lc=null),jo(0)}}function lv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,bo(n)))}function Ic(){return Ts!==null&&(Ts.skipTransition(),Ts=null),Ud(),Nd(),Ld(),Od()}function Od(){if(nn!==5)return!1;var t=Ti,n=Rd;Rd=0;var a=tt(ji),r=St.T,c=jt.p;try{jt.p=32>a?32:a,St.T=null,a=Cd,Cd=null;var u=Ti,x=ji;if(nn=0,Or=Ti=null,ji=0,(Ie&6)!==0)throw Error(s(331));var b=Ie;if(Ie|=4,Y0(u.current),X0(u,u.current,x,a),Ie=b,jo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{jt.p=c,St.T=r,lv(t,n)}}function cv(t,n,a){n=fi(a,n),n=Qf(t.stateNode,n,2),t=za(t,n,2),t!==null&&(mr(t,2),qi(t))}function Ve(t,n,a){if(t.tag===3)cv(t,t,a);else for(;n!==null;){if(n.tag===3){cv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=r0(2),r=za(n,a,2),r!==null&&(s0(a,r,n,t),mr(r,2),qi(r));break}}n=n.return}}function zd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new XS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(bd=!0,c.add(a),t=JS.bind(null,t,n,a),n.then(t,t))}function JS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>q()-Dc)&&(Ie&2)===0?Cs(t,0):wc|=a,Es===Ae&&(Es=0)),qi(t)}function uv(t,n){n===0&&(n=Ul()),t=_r(t,n),t!==null&&(mr(t,n),qi(t))}function $S(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),uv(t,a)}function tM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),uv(t,a)}function eM(t,n){return oe(t,n)}var Ds=null,Us=null,Pd=!1,Bc=!1,Id=!1,ja=0;function qi(t){t!==Us&&t.next===null&&(Us===null?Ds=Us=t:Us=Us.next=t),Bc=!0,Pd||(Pd=!0,iM())}function jo(t,n){if(!Id&&Bc){Id=!0;do for(var a=!1,r=Ds;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=c&~(x&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,pv(r,u))}else u=Ae,u=pr(r,r===We?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ta(r,u)||(a=!0,pv(r,u));r=r.next}while(a);Id=!1}}function nM(){fv()}function fv(){Bc=Pd=!1;var t=0;ja!==0&&pM()&&(t=ja);for(var n=q(),a=null,r=Ds;r!==null;){var c=r.next,u=dv(r,n);u===0?(r.next=null,a===null?Ds=c:a.next=c,c===null&&(Us=a)):(a=r,(t!==0||(u&3)!==0)&&(Bc=!0)),r=c}nn!==0&&nn!==5||jo(t),ja!==0&&(ja=0)}function dv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var x=31-Dn(u),b=1<<x,P=c[x];P===-1?((b&a)===0||(b&r)!==0)&&(c[x]=Hu(b,n)):P<=n&&(t.expiredLanes|=b),u&=~b}if(n=We,a=Ae,a=pr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&te(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&te(r),tt(a)){case 2:case 8:a=Wt;break;case 32:a=Rt;break;case 268435456:a=Qt;break;default:a=Rt}return r=hv.bind(null,t),a=oe(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&te(r),t.callbackPriority=2,t.callbackNode=null,2}function hv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ic()&&t.callbackNode!==a)return null;var r=Ae;return r=pr(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(J0(t,r,n),dv(t,q()),t.callbackNode!=null&&t.callbackNode===a?hv.bind(null,t):null)}function pv(t,n){if(Ic())return null;J0(t,n,!0)}function iM(){gM(function(){(Ie&6)!==0?oe(Ot,nM):fv()})}function Bd(){if(ja===0){var t=Tr;t===0&&(t=dr,dr<<=1,(dr&261888)===0&&(dr=256)),ja=t}return ja}function mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ol(t)}function aM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=mv((c[Zt]||null).action),x=r.submitter;x&&(n=(n=x[Zt]||null)?mv(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var b=new Bl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var P=new FormData(c,x);qf(a,{pending:!0,data:P,method:c.method,action:u},null,P)}}else typeof u=="function"&&(b.preventDefault(),P=new FormData(c,x),qf(a,{pending:!0,data:P,method:c.method,action:u},u,P))},currentTarget:c}]})}}for(var Fd=0;Fd<uf.length;Fd++){var Hd=uf[Fd],rM=Hd.toLowerCase(),sM=Hd[0].toUpperCase()+Hd.slice(1);yi(rM,"on"+sM)}yi(Gm,"onAnimationEnd"),yi(Vm,"onAnimationIteration"),yi(km,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(mS,"onTransitionRun"),yi(gS,"onTransitionStart"),yi(vS,"onTransitionCancel"),yi(Xm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function gv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var b=r[x],P=b.instance,Q=b.currentTarget;if(b=b.listener,P!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Q;try{u(c)}catch(st){Gl(st)}c.currentTarget=null,u=P}else for(x=0;x<r.length;x++){if(b=r[x],P=b.instance,Q=b.currentTarget,b=b.listener,P!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=Q;try{u(c)}catch(st){Gl(st)}c.currentTarget=null,u=P}}}}function Te(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var r=t+"__bubble";a.has(r)||(vv(n,t,2,!1),a.add(r))}function Gd(t,n,a){var r=0;n&&(r|=4),vv(a,t,r,n)}var Fc="_reactListening"+Math.random().toString(36).slice(2);function Vd(t){if(!t[Fc]){t[Fc]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(oM.has(a)||Gd(a,!1,t),Gd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Fc]||(n[Fc]=!0,Gd("selectionchange",!1,n))}}function vv(t,n,a,r){switch(s_(n)){case 2:var c=$M;break;case 8:c=t1;break;default:c=lh}a=c.bind(null,n,a,t),c=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function kd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var b=r.stateNode.containerInfo;if(b===c)break;if(x===4)for(x=r.return;x!==null;){var P=x.tag;if((P===3||P===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;b!==null;){if(x=Pe(b),x===null)return;if(P=x.tag,P===5||P===6||P===26||P===27){r=u=x;continue t}b=b.parentNode}}r=r.return}vm(function(){var Q=u,st=Yu(a),xt=[];t:{var W=jm.get(t);if(W!==void 0){var at=Bl,Pt=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":at=jy;break;case"focusin":Pt="focus",at=$u;break;case"focusout":Pt="blur",at=$u;break;case"beforeblur":case"afterblur":at=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Ly;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=Ky;break;case Gm:case Vm:case km:at=Py;break;case Xm:at=Jy;break;case"scroll":case"scrollend":at=Uy;break;case"wheel":at=tS;break;case"copy":case"cut":case"paste":at=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Mm;break;case"submit":at=Wy;break;case"toggle":case"beforetoggle":at=nS}var Kt=(n&4)!==0,me=!Kt&&(t==="scroll"||t==="scrollend"),K=Kt?W!==null?W+"Capture":null:W;Kt=[];for(var j=Q,et;j!==null;){var _t=j;if(et=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||et===null||K===null||(_t=po(j,K),_t!=null&&Kt.push(Yo(j,_t,et))),me)break;j=j.return}0<Kt.length&&(W=new at(W,Pt,null,a,st),xt.push({event:W,listeners:Kt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&a!==qu&&(Pt=a.relatedTarget||a.fromElement)&&(Pe(Pt)||Pt[se]))break t;(W||at)&&(Pt=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=Q,at=at?Pe(at):null,at!==null&&(me=f(at),Kt=at.tag,at!==me||Kt!==5&&Kt!==27&&Kt!==6)&&(at=null)):(W=null,at=Q),W!==at&&(Kt=ym,_t="onMouseLeave",K="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Mm,_t="onPointerLeave",K="onPointerEnter",j="pointer"),me=W==null?Pt:mn(W),et=at==null?Pt:mn(at),Pt=new Kt(_t,j+"leave",W,a,st),Pt.target=me,Pt.relatedTarget=et,_t=null,Pe(st)===Q&&(Kt=new Kt(K,j+"enter",at,a,st),Kt.target=et,Kt.relatedTarget=me,_t=Kt),me=_t,Kt=W&&at?B(W,at,lM):null,W!==null&&_v(xt,Pt,W,Kt,!1),at!==null&&me!==null&&_v(xt,me,at,Kt,!0)))}t:{if(W=Q?mn(Q):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var Xt=Dm;else if(Cm(W))if(Um)Xt=dS;else{Xt=uS;var Re=cS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&ju(Q.elementType)&&(Xt=Dm):Xt=fS;if(Xt&&(Xt=Xt(t,Q))){wm(xt,Xt,a,st);break t}Re&&Re(t,W,Q)}switch(Re=Q?mn(Q):window,t){case"focusin":(Cm(Re)||Re.contentEditable==="true")&&(rs=Re,of=Q,Mo=null);break;case"focusout":Mo=of=rs=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Fm(xt,a,st);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":Fm(xt,a,st)}var ne;if(ef)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else as?Am(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(Em&&a.locale!=="ko"&&(as||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&as&&(ne=_m()):(Aa=st,Ku="value"in Aa?Aa.value:Aa.textContent,as=!0)),Re=Hc(Q,ce),0<Re.length&&(ce=new Sm(ce,t,null,a,st),xt.push({event:ce,listeners:Re}),ne?ce.data=ne:(ne=Rm(a),ne!==null&&(ce.data=ne)))),(ne=aS?rS(t,a):sS(t,a))&&(ce=Hc(Q,"onBeforeInput"),0<ce.length&&(Re=new Sm("onBeforeInput","beforeinput",null,a,st),xt.push({event:Re,listeners:ce}),Re.data=ne)),aM(xt,t,Q,a,st)}gv(xt,n)})}function Yo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Hc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=po(t,a),c!=null&&r.unshift(Yo(t,c,u)),c=po(t,n),c!=null&&r.push(Yo(t,c,u))),t.tag===3)return r;t=t.return}return[]}function lM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _v(t,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var b=a,P=b.alternate,Q=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||Q===null||(P=Q,c?(Q=po(a,u),Q!=null&&x.unshift(Yo(a,Q,P))):c||(Q=po(a,u),Q!=null&&x.push(Yo(a,Q,P)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var cM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function xv(t){return(typeof t=="string"?t:""+t).replace(cM,`
`).replace(uM,"")}function yv(t,n){return n=xv(n),xv(t)===n}function ke(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||es(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&es(t,""+r);else return;break;case"className":Ll(t,"class",r);break;case"tabIndex":Ll(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(t,a,r);break;case"style":mm(t,r,u);return;case"data":if(n!=="object"){Ll(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ol(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ol(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ol(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Nl(t,"popover",r);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Nl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wy.get(a)||a,Nl(t,a,r);else return}Le=!0}function Xd(t,n,a,r,c,u){switch(a){case"style":mm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")es(t,r);else if(typeof r=="number"||typeof r=="bigint")es(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Nl(t,a,r)}return}Le=!0}function Cn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,u,x,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=u=x=c=null,P=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":x=st;break;case"checked":P=st;break;case"defaultChecked":Q=st;break;case"value":u=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:ke(t,n,r,st,a,null)}}fm(t,u,b,P,Q,x,c,!1);return;case"select":Te("invalid",t),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":u=b;break;case"defaultValue":x=b;break;case"multiple":r=b;default:ke(t,n,c,b,a,null)}n=u,a=x,t.multiple=!!r,n!=null?ts(t,!!r,n,!1):a!=null&&ts(t,!!r,a,!0);return;case"textarea":Te("invalid",t),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":r=b;break;case"defaultValue":c=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:ke(t,n,x,b,a,null)}hm(t,r,c,u);return;case"option":for(P in a)a.hasOwnProperty(P)&&(r=a[P],r!=null)&&(P==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":ke(t,n,P,r,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)Te(qo[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Q,r,a,null)}return;default:if(ju(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Xd(t,n,st,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&ke(t,n,b,r,a,null))}var fM={};function dM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,b=null,P=null,Q=null,st=null;for(at in a){var xt=a[at];if(a.hasOwnProperty(at)&&xt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":P=xt;default:r.hasOwnProperty(at)||ke(t,n,at,null,r,xt)}}for(var W in r){var at=r[W];if(xt=a[W],r.hasOwnProperty(W)&&(at!=null||xt!=null))switch(W){case"type":at!==xt&&(Le=!0),u=at;break;case"name":at!==xt&&(Le=!0),c=at;break;case"checked":at!==xt&&(Le=!0),Q=at;break;case"defaultChecked":at!==xt&&(Le=!0),st=at;break;case"value":at!==xt&&(Le=!0),x=at;break;case"defaultValue":at!==xt&&(Le=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==xt&&ke(t,n,W,at,r,xt)}}ku(t,x,b,P,Q,st,u,c);return;case"select":at=x=b=W=null;for(u in a)if(P=a[u],a.hasOwnProperty(u)&&P!=null)switch(u){case"value":break;case"multiple":at=P;default:r.hasOwnProperty(u)||ke(t,n,u,null,r,P)}for(c in r)if(u=r[c],P=a[c],r.hasOwnProperty(c)&&(u!=null||P!=null))switch(c){case"value":u!==P&&(Le=!0),W=u;break;case"defaultValue":u!==P&&(Le=!0),b=u;break;case"multiple":u!==P&&(Le=!0),x=u;default:u!==P&&ke(t,n,c,u,r,P)}n=b,a=x,r=at,W!=null?ts(t,!!a,W,!1):!!r!=!!a&&(n!=null?ts(t,!!a,n,!0):ts(t,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:ke(t,n,b,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(Le=!0),W=c;break;case"defaultValue":c!==u&&(Le=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&ke(t,n,x,c,r,u)}dm(t,W,at);return;case"option":for(var Pt in a)W=a[Pt],a.hasOwnProperty(Pt)&&W!=null&&!r.hasOwnProperty(Pt)&&(Pt==="selected"?t.selected=!1:ke(t,n,Pt,null,r,W));for(P in r)W=r[P],at=a[P],r.hasOwnProperty(P)&&W!==at&&(W!=null||at!=null)&&(P==="selected"?(W!==at&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):ke(t,n,P,W,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)W=a[Kt],a.hasOwnProperty(Kt)&&W!=null&&!r.hasOwnProperty(Kt)&&ke(t,n,Kt,null,r,W);for(Q in r)if(W=r[Q],at=a[Q],r.hasOwnProperty(Q)&&W!==at&&(W!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:ke(t,n,Q,W,r,at)}return;default:if(ju(n)){for(var me in a)W=a[me],a.hasOwnProperty(me)&&W!==void 0&&!r.hasOwnProperty(me)&&Xd(t,n,me,void 0,r,W);for(st in r)W=r[st],at=a[st],!r.hasOwnProperty(st)||W===at||W===void 0&&at===void 0||Xd(t,n,st,W,r,at);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&ke(t,n,K,null,r,W);for(xt in r)W=r[xt],at=a[xt],!r.hasOwnProperty(xt)||W===at||W==null&&at==null||ke(t,n,xt,W,r,at)}function Sv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,b=c.duration;if(u&&b&&Sv(x)){for(x=0,b=c.responseEnd,r+=1;r<a.length;r++){var P=a[r],Q=P.startTime;if(Q>b)break;var st=P.transferSize,xt=P.initiatorType;st&&Sv(xt)&&(P=P.responseEnd,x+=st*(P<b?1:(b-Q)/(P-Q)))}if(--r,n+=8*(u+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jd=null,qd=null;function Wo(t){return t.nodeType===9?t:t.ownerDocument}function Mv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ev(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Tv(t,n,a,r){return a=Wo(a).createElement(t),a[Nt]=r,a[Zt]=n,Cn(a,t,n),Ne(a),a}function Yd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wd=null;function pM(){var t=window.event;return t&&t.type==="popstate"?t===Wd?!1:(Wd=t,!0):(Wd=null,!1)}var Zd=typeof setTimeout=="function"?setTimeout:void 0,mM=typeof clearTimeout=="function"?clearTimeout:void 0,bv=typeof Promise=="function"?Promise:void 0,Av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zd,gM=typeof queueMicrotask=="function"?queueMicrotask:typeof bv<"u"?function(t){return bv.resolve(null).then(t).catch(vM)}:Zd;function vM(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function Rv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Bs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ih(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ih(a);for(var u=a.firstChild;u;){var x=u.nextSibling,b=u.nodeName;u[ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&ih(t.ownerDocument.body);a=c}while(a);Bs(n)}function Cv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function wv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Dv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _M(n,a,t)}function xM(t){return t.documentElement.clientHeight}function yM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function SM(t,n,a,r,c,u,x,b,P){var Q=n.nodeType===9?n:n.ownerDocument;try{var st=Q.startViewTransition({update:function(){var W=Q.defaultView,at=W.navigation&&W.navigation.transition,Pt=Q.fonts.status;r();var Kt=[];if(Pt==="loaded"&&(xM(Q),Q.fonts.status==="loading"&&Kt.push(Q.fonts.ready)),Pt=Kt.length,t!==null)for(var me=t.suspenseyImages,K=0,j=0;j<me.length;j++){var et=me[j];if(!et.complete){var _t=et.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<W.innerHeight&&_t.left<W.innerWidth){if(K+=Qv(et),K>kc){Kt.length=Pt;break}et=new Promise(yM.bind(et)),Kt.push(et)}}}if(0<Kt.length)return W=Promise.race([Promise.all(Kt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,W]):W).then(u,u);if(c(),at)return at.finished.then(u,u);u()},types:a});Q.__reactViewTransition=st;var xt=[];return st.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Pt=W[at],Kt=Pt.effect,me=Kt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){xt.push(Pt),Pt=Kt.getKeyframes();for(var K=me=void 0,j=!0,et=0;et<Pt.length;et++){var _t=Pt[et],Xt=_t.width;if(me===void 0)me=Xt;else if(me!==Xt){j=!1;break}if(Xt=_t.height,K===void 0)K=Xt;else if(K!==Xt){j=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}j&&me!==void 0&&K!==void 0&&(Kt.setKeyframes(Pt),j=getComputedStyle(Kt.target,Kt.pseudoElement),j.width!==me||j.height!==K)&&(j=Pt[0],j.width=me,j.height=K,j=Pt[Pt.length-1],j.width=me,j.height=K,Kt.setKeyframes(Pt))}}x()},function(W){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&P(W)}finally{r(),c(),x()}}),st.finished.finally(function(){for(var W=0;W<xt.length;W++)xt[W].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),b()}),st}catch{return r(),c(),x(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:F({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Uv(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Lv(u,t,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(P){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(c=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ns(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),p(this._fragmentFiber.child,!1,MM,t,b,r)}this._eventListeners=u}};function MM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Lv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Ns(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,EM,t,a,c),r.splice(n,1),u!==null&&u()}};function EM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ns(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Nv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Lv(t,n,a,r){if(t.length===0)return-1;r=Nv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Nv(u.optionsOrUseCapture)===r)return c}return-1}ii.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Ns(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Ov,t,void 0,void 0)};function Ov(t,n){return t.tag===6?!1:(t=M(t),zM(t,n))}ii.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Qd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ov(n[a],t);a--);};function Qd(t,n){return n.push(t),!1}ii.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=Wo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,TM,t,void 0,void 0))};function TM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,bM,t,void 0,void 0)};function bM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,AM,t,void 0,void 0);for(var a=n=0;a<bi.length;a++){var r=bi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):bi[n++]=r}bi.length=n}};function AM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var bi=[],Jd=!1;function RM(t,n,a){bi.push({fragmentInstance:t,observer:n,instance:a}),Jd||(Jd=!0,PM(function(){Jd=!1;var r=bi;bi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,CM,t,void 0,void 0),t};function CM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Qd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=S(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),P=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wM(t,n,a,r,c){var u=Pe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=B(a,u,I),n===null?n=!1:(p(n,!0,C,u,a),u=v,v=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=B(r,u,I),n===null?n=!1:(p(n,!0,A,u,r),u=v,L=v=null,n=u!==null)),n):!1}function zv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Qd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),zv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),zv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function DM(t,n){return t=M(t),Pv(t,n),!1}function Pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Iv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,b=0;b<bi.length;b++){var P=bi[b];(P.fragmentInstance!==n||P.observer!==u||P.instance!==t)&&(bi[x++]=P)}bi.length=x,u.observe(t)}),Pv(t,n))}function UM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?RM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $d(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$d(a),ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function NM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function LM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function Bv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function th(t){return t.data==="$?"||t.data==="$~"}function eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function OM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nh=null;function Fv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function zM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function PM(t){Av(function(){Av(function(n){return t(n)})})}function Gv(t,n,a){switch(n=Wo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Vv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&ke(t,n,r,null,fM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),ae(t)}function ih(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ae(t)}var vi=new Map,kv=new Set;function Zo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ha=jt.d;jt.d={f:IM,r:BM,D:FM,C:HM,L:GM,m:VM,X:XM,S:kM,M:jM};function IM(){var t=ha.f(),n=Oc();return t||n}function BM(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?jg(n):ha.r(t)}var Ls=typeof document>"u"?null:document;function Xv(t,n,a){var r=Ls;if(r&&typeof n=="string"&&n){var c=ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),kv.has(c)||(kv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Cn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function FM(t){ha.D(t),Xv("dns-prefetch",t,null)}function HM(t,n){ha.C(t,n),Xv("preconnect",t,n)}function GM(t,n,a){ha.L(t,n,a);var r=Ls;if(r&&t&&n){var c='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+ci(a.imageSizes)+'"]')):c+='[href="'+ci(t)+'"]';var u=c;switch(n){case"style":u=Os(t);break;case"script":u=zs(t)}if(!(vi.has(u)||(t=F({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),vi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Ko(u))||n==="script"&&r.querySelector(Qo(u))))){var x=r.createElement("link");Cn(x,"link",t),n==="style"&&(x[Ue]=!0,x.onload=x.onerror=function(){ba(x)}),Ne(x),r.head.appendChild(x)}}}function VM(t,n){ha.m(t,n);var a=Ls;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zs(t)}if(!vi.has(u)&&(t=F({rel:"modulepreload",href:t},n),vi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Qo(u)))return}r=a.createElement("link"),Cn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function kM(t,n,a){ha.S(t,n,a);var r=Ls;if(r&&t){var c=Zn(r).hoistableStyles,u=Os(t);n=n||"default";var x=c.get(u);if(!x){var b={loading:0,preload:null};if(x=r.querySelector(Ko(u)))b.loading=5;else{t=F({rel:"stylesheet",href:t,"data-precedence":n},a),(a=vi.get(u))&&ah(t,a);var P=x=r.createElement("link");Ne(P),Cn(P,"link",t),P._p=new Promise(function(Q,st){P.onload=Q,P.onerror=st}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Gc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:b},c.set(u,x)}}}function XM(t,n){ha.X(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,c=zs(t),u=r.get(c);u||(u=a.querySelector(Qo(c)),u||(t=F({src:t,async:!0},n),(n=vi.get(c))&&rh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function jM(t,n){ha.M(t,n);var a=Ls;if(a&&t){var r=Zn(a).hoistableScripts,c=zs(t),u=r.get(c);u||(u=a.querySelector(Qo(c)),u||(t=F({src:t,async:!0,type:"module"},n),(n=vi.get(c))&&rh(t,n),u=a.createElement("script"),Ne(u),Cn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function jv(t,n,a,r){var c=(c=ue.current)?Zo(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Os(a.href),n=Zn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Os(a.href);var u=Zn(c).hoistableStyles,x=u.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,x),(u=c.querySelector(Ko(t)))?u._p||(x.instance=u,x.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vi.set(t,u)),qM(c,t,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zs(a),n=Zn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Os(t){return'href="'+ci(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function qv(t){return F({},t,{"data-precedence":t.precedence,precedence:null})}function qM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ba.bind(null,n),Cn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zs(t){return'[src="'+ci(t)+'"]'}function Qo(t){return"script[async]"+t}function Yv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var c=F({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Cn(r,"style",c),Gc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Os(a.href);var u=t.querySelector(Ko(c));if(u)return n.state.loading|=4,n.instance=u,Ne(u),u;r=qv(a),(c=vi.get(c))&&ah(r,c),u=(t.ownerDocument||t).createElement("link"),Ne(u);var x=u;return x._p=new Promise(function(b,P){x.onload=b,x.onerror=P}),Cn(u,"link",r),n.state.loading|=4,Gc(u,a.precedence,t),n.instance=u;case"script":return u=zs(a.src),(c=t.querySelector(Qo(u)))?(n.instance=c,Ne(c),c):(r=a,(c=vi.get(u))&&(r=F({},a),rh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ne(c),Cn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Gc(r,a.precedence,t));return n.instance}function Gc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var b=r[x];if(b.dataset.precedence===n)u=b;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ah(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function rh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Vc=null;function Wv(t,n,a){if(Vc===null){var r=new Map,c=Vc=new Map;c.set(a,r)}else c=Vc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[ze]||u[Nt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=t+x;var b=r.get(x);b?b.push(u):r.set(x,[u])}}return r}function sh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function YM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Kv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Qv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Qv(n),t.suspenseyImages.push(n)),t=KM.bind(t),n.decode().then(t,t))}function WM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Os(r.href),u=n.querySelector(Ko(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ne(u);return}u=n.ownerDocument||n,r=qv(r),(c=vi.get(c))&&ah(r,c),u=u.createElement("link"),Ne(u);var x=u;x._p=new Promise(function(b,P){x.onload=b,x.onerror=P}),Cn(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Jo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var kc=0;function ZM(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&kc===0&&(kc=62500*hM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>kc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function $v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Jo(){this.count--,$v(this)}function KM(){this.imgCount--,$v(this)}var Xc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xc=new Map,n.forEach(QM,t),Xc=null,Jo.call(t))}function QM(t,n){if(!(n.state.loading&4)){var a=Xc.get(t);if(a)var r=a.get(null);else{a=new Map,Xc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=Jo.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Ps={$$typeof:rt,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function JM(t,n,a,r,c,u,x,b,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function t_(t,n,a,r,c,u,x,b,P,Q,st,xt){return t=new JM(t,n,a,x,P,Q,st,xt,b),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},bf(u),t}function e_(t){return t?(t=ls,t):ls}function n_(t,n,a,r,c,u){c=e_(c),r.context===null?r.context=c:r.pendingContext=c,r=Oa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=za(t,r,n),a!==null&&(qn(a,t,n),wo(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function oh(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=_r(t,67108864);n!==null&&qn(n,t,67108864),oh(t,67108864)}}function r_(t){if(t.tag===13||t.tag===31){var n=ni();n=ht(n);var a=_r(t,n);a!==null&&qn(a,t,n),oh(t,n)}}var Is=!0;function $M(t,n,a,r){var c=St.T;St.T=null;var u=jt.p;try{jt.p=2,lh(t,n,a,r)}finally{jt.p=u,St.T=c}}function t1(t,n,a,r){var c=St.T;St.T=null;var u=jt.p;try{jt.p=8,lh(t,n,a,r)}finally{jt.p=u,St.T=c}}function lh(t,n,a,r){if(Is){var c=ch(r);if(c===null)kd(t,n,r,qc,a),o_(t,r);else if(n1(c,t,n,a,r))r.stopPropagation();else if(o_(t,r),n&4&&-1<e1.indexOf(t)){for(;c!==null;){var u=xe(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=li(u.pendingLanes);if(x!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var P=1<<31-Dn(x);b.entanglements[1]|=P,x&=~P}qi(u),(Ie&6)===0&&(Uc=q()+500,jo(0))}}break;case 31:case 13:b=_r(u,2),b!==null&&qn(b,u,2),Oc(),oh(u,2)}if(u=ch(r),u===null&&kd(t,n,r,qc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else kd(t,n,r,null,a)}}function ch(t){return t=Yu(t),uh(t)}var qc=null;function uh(t){if(qc=null,t=Pe(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qc=t,null}function s_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case Ot:return 2;case Wt:return 8;case Rt:case yt:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var fh=!1,Ya=null,Wa=null,Za=null,$o=new Map,tl=new Map,Ka=[],e1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":$o.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(n.pointerId)}}function el(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=xe(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function n1(t,n,a,r,c){switch(n){case"focusin":return Ya=el(Ya,t,n,a,r,c),!0;case"dragenter":return Wa=el(Wa,t,n,a,r,c),!0;case"mouseover":return Za=el(Za,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return $o.set(u,el($o.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,tl.set(u,el(tl.get(u)||null,t,n,a,r,c)),!0}return!1}function l_(t){var n=Pe(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){r_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){r_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ch(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);qu=r,a.target.dispatchEvent(r),qu=null}else return n=xe(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function c_(t,n,a){Yc(t)&&a.delete(n)}function i1(){fh=!1,Ya!==null&&Yc(Ya)&&(Ya=null),Wa!==null&&Yc(Wa)&&(Wa=null),Za!==null&&Yc(Za)&&(Za=null),$o.forEach(c_),tl.forEach(c_)}function Wc(t,n){t.blockedOn===n&&(t.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,i1)))}var Zc=null;function u_(t){Zc!==t&&(Zc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zc===t&&(Zc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(uh(r||a)===null)continue;break}var u=xe(a);u!==null&&(t.splice(n,3),n-=3,qf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Bs(t){function n(P){return Wc(P,t)}Ya!==null&&Wc(Ya,t),Wa!==null&&Wc(Wa,t),Za!==null&&Wc(Za,t),$o.forEach(n),tl.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Zt]||null;if(typeof u=="function")x||u_(a);else if(x){var b=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Zt]||null)b=x.formAction;else if(uh(c)!==null)continue}else b=x.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),u_(a)}}}function f_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function dh(t){this._internalRoot=t}Kc.prototype.render=dh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ni();n_(a,r,t,n,null,null)},Kc.prototype.unmount=dh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),Oc(),n[se]=null}};function Kc(t){this._internalRoot=t}Kc.prototype.unstable_scheduleHydration=function(t){if(t){var n=wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&l_(t)}};var d_=e.version;if(d_!=="19.3.1")throw Error(s(527,d_,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var a1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qc.isDisabled&&Qc.supportsFiber)try{be=Qc.inject(a1),en=Qc}catch{}}return il.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=e0,u=n0,x=i0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=t_(t,1,!1,null,null,a,r,null,c,u,x,f_),t[se]=n.current,Vd(t),new dh(n)},il.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=e0,x=n0,b=i0,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=t_(t,1,!0,n,a??null,r,c,P,u,x,b,f_),n.context=e_(null),a=n.current,r=ni(),r=ht(r),c=Oa(r),c.callback=null,za(a,c,r),a=r,n.current.lanes=a,mr(n,a),qi(n),t[se]=n.current,Vd(t),new Kc(n)},il.version="19.3.1",il}var E_;function v1(){if(E_)return mh.exports;E_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),mh.exports=g1(),mh.exports}var _1=v1();const x1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),y1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),T_=o=>{const e=y1(o);return e.charAt(0).toUpperCase()+e.slice(1)},Ux=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),S1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var M1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const E1=Jt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},g)=>Jt.createElement("svg",{ref:g,...M1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Ux("lucide",l),...!f&&!S1(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,_])=>Jt.createElement(m,_)),...Array.isArray(f)?f:[f]]));const ve=(o,e)=>{const i=Jt.forwardRef(({className:s,...l},f)=>Jt.createElement(E1,{ref:f,iconNode:e,className:Ux(`lucide-${x1(T_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=T_(o),i};const T1=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],b1=ve("arrow-down",T1);const A1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Nx=ve("arrow-right",A1);const R1=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],C1=ve("arrow-up",R1);const w1=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],D1=ve("bike",w1);const U1=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],N1=ve("bus",U1);const L1=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],O1=ve("calendar-days",L1);const z1=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],P1=ve("car-front",z1);const I1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],fl=ve("check",I1);const B1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Au=ve("chevron-down",B1);const F1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],H1=ve("chevron-right",F1);const G1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],V1=ve("circle-question-mark",G1);const k1=[["path",{d:"M11 14h10",key:"1w8e9d"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344",key:"1e62lh"}],["path",{d:"m17 18 4-4-4-4",key:"z2g111"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",key:"bjbb7m"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1",key:"ublpy"}]],X1=ve("clipboard-paste",k1);const j1=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],q1=ve("clock-3",j1);const Y1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],W1=ve("copy",Y1);const Z1=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Lx=ve("download",Z1);const K1=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Q1=ve("ellipsis",K1);const J1=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],$1=ve("file-text",J1);const tE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],eE=ve("footprints",tE);const nE=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],iE=ve("gauge",nE);const aE=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],rE=ve("grip-vertical",aE);const sE=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],oE=ve("list",sE);const lE=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],b_=ve("loader-circle",lE);const cE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Ru=ve("map-pin",cE);const uE=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],fE=ve("maximize",uE);const dE=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],hE=ve("minimize",dE);const pE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],mE=ve("pause",pE);const gE=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],vE=ve("plane",gE);const _E=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],xE=ve("play",_E);const yE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ox=ve("plus",yE);const SE=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],ME=ve("rectangle-horizontal",SE);const EE=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],TE=ve("rectangle-vertical",EE);const bE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],zx=ve("rotate-ccw",bE);const AE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],A_=ve("search",AE);const RE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],CE=ve("shield-check",RE);const wE=[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]],DE=ve("ship",wE);const UE=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],NE=ve("sliders-horizontal",UE);const LE=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],OE=ve("sparkles",LE);const zE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],PE=ve("square",zE);const IE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],BE=ve("train-front",IE);const FE=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],HE=ve("trash-2",FE);const GE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Px=ve("x",GE),Cu=["Flight","Train","Drive","Hike","Ferry","Bus","Bike"],Lu=[.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.5,4,5],VE=[5,10,15,20,25,30,35,40,45,50,55,60];function R_(o){return Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0")}const pl=120,Ou=[{place:["New York","US",40.7128,-74.006,"NY"],mode:"Flight",date:"2026-05-03"},{place:["London","GB",51.5074,-.1278],mode:"Flight",date:"2026-05-06"},{place:["Rome","IT",41.9028,12.4964],mode:"Flight",date:"2026-05-10"},{place:["Cairo","EG",30.0444,31.2357],mode:"Flight",date:"2026-05-14"}],kE=new Intl.DisplayNames(["en"],{type:"region"}),Zp=o=>o?kE.of(o)||o:"Custom location",Ix=(o,e=!1)=>o?new Date(o+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:e?"numeric":void 0}):"",xh=o=>o[5]||o[0];function zu(o,e){const i=Math.PI/180,s=Math.sin((e[2]-o[2])*i/2)**2+Math.cos(o[2]*i)*Math.cos(e[2]*i)*Math.sin((e[3]-o[3])*i/2)**2;return 12742.0176*Math.asin(Math.sqrt(Math.min(1,s)))}const Bx=o=>o.slice(1).reduce((e,i,s)=>e+zu(o[s].place,i.place),0);function Fx(o,{seconds:e,summary:i}){const s=e-(i?.5:0),l=o.slice(1).map((p,y)=>{const S=zu(o[y].place,p.place),E=Lu.includes(p.speed??1)?p.speed??1:1;return(1+.48*Math.min(1,Math.sqrt(S/8800)))/E}),f=Math.max(l.length,Math.round(30*(s-Math.min(1.25,s*.13))));if(f===l.length)return{end:s,duration:f/30,frames:l.map(()=>1)};let d=f,h=l.reduce((p,y)=>p+y,0);for(const p of[...l].sort((y,S)=>y-S)){if(p*d>=h)break;d--,h-=p}let g=0,m=0;const _=l.map(p=>{g+=Math.max(1,p*d/h);const y=Math.round(g),S=y-m;return m=y,S});return{end:s,duration:f/30,frames:_}}const tp=o=>Math.round(o).toLocaleString("en-US"),wu=o=>o.normalize("NFD").replace(/[\u0300-\u036f'’.-]/g,"").replace(/\s+/g," ").trim().toLowerCase();let Hx=[];const XE=[["16th St. Mission","US",37.765062,-122.419694,"CA"],["Oaks Card Club Emeryville","US",37.83195,-122.28046,"CA"],["Uber HQ Mission Bay","US",37.77004,-122.38879,"CA"],["Alishan","TW",23.51,120.8044],["Aridagawa","JP",34.057,135.216],["Chautauqua","US",42.2095,-79.4668,"NY"],["Chiayi HSR","TW",23.4595,120.3233],["Chikatsuyu","JP",33.8144,135.6057],["Doyukawabashi","JP",33.832,135.66],["Fanlu","TW",23.4638,120.5679],["Hosshinmon-ōji","JP",33.8618,135.7206],["Kii-Katsuura","JP",33.628,135.9414],["Kii-Tanabe","JP",33.7336,135.3837],["Koguchi","JP",33.7666,135.8586],["Kumano Hongū Taisha","JP",33.84,135.774],["Kurisugawa","JP",33.7833,135.5167],["Nachi","JP",33.6689,135.8908],["Ogumotori-goe Pass","JP",33.722,135.842],["Shimizu-Ura","JP",34.142,135.1935],["Shin-Osaka","JP",34.7334,135.5002],["Takahara","JP",33.791,135.514],["Takijiri","JP",33.7755,135.5037],["Tennōji","JP",34.6473,135.5153],["Yuasa","JP",34.0322,135.1802],["Yunomine Onsen","JP",33.8288,135.7578]],jE={"16th street mission":"16th st mission","16th st/mission":"16th st mission","oaks card club":"oaks card club emeryville",nyc:"new york","new york city":"new york","washington dc":"washington","ho chi minh":"ho chi minh city",méxico:"mexico city",munich:"munchen",vienna:"wien",florence:"firenze",venice:"venezia",milan:"milano",roma:"rome",lisbon:"lisboa",athens:"athina",prague:"praha",brussels:"bruxelles",copenhagen:"kobenhavn",kyoto:"kyoto",beijing:"beijing",chiayi:"chiayi city",ogumotorigoe:"ogumotorigoe pass"};async function qE(){const o=await fetch("./places.json");if(!o.ok)throw Error("Place list unavailable");const e=await o.json();Hx=[...Ou.map(i=>i.place),...e,...XE].map(i=>({p:i,n:wu(i[0]),detail:wu(i[6]||"")}))}const dl=o=>!o[1]||o[7]==="gps",Du=o=>[o[0],o[1]].filter(Boolean).join(", "),C_=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:15}),hl=o=>C_.format(o[2])+", "+C_.format(o[3]),YE=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/;function ep(o,e){const i=e.trim().replaceAll("−","-").match(YE);if(!i)throw Error("Enter latitude, longitude in decimal degrees, e.g. 37.76506, -122.41969.");const s=Number(i[1]),l=Number(i[2]);if(Math.abs(s)>90)throw Error("Latitude must be between −90 and 90. Enter latitude first.");if(Math.abs(l)>180)throw Error("Longitude must be between −180 and 180.");const f=o.trim()||"GPS pin";if(f.length>100||/[|@→\r\n]|->/.test(f)||f.endsWith("\\"))throw Error("Use a name of up to 100 characters without itinerary separators.");const d=f.match(/^(.+),\s*([a-z]{2})$/i);return d?[d[1].trim(),d[2].toUpperCase(),s,l,"","","","gps"]:[f,"",s,l]}function Gx(o){const e=o.lastIndexOf("@");if(e>=0)return ep(o.slice(0,e),o.slice(e+1));if(/^[+−\d.-][\d.]*\s*,/.test(o.trim()))return ep("",o)}function Vx(o,e=!1){try{const h=Gx(o);if(h)return[h]}catch{return[]}const[i,...s]=wu(o).split(",").map(h=>h.trim());if(!i)return[];const l=i.toUpperCase(),f=[];for(const{p:h,n:g,detail:m}of Hx){const _=g===i||g===jE[i],p=h[5],y=p===l,S=p?.startsWith(l);if(!y&&!_&&(e||!g.startsWith(i)&&!S&&!(i.length>2&&(m.includes(i)||g.includes(i))))||!s.every(R=>!R||h[1].toLowerCase()===R||h[4]?.toLowerCase()===R||wu(Zp(h[1]))===R||{uk:"GB",usa:"US",uae:"AE"}[R]===h[1]))continue;let E=6;y?E=-1:_?E=p?2:g===i?0:1:S?E=3:g.startsWith(i)&&(E=p?5:4),f.push([E,h])}f.sort((h,g)=>h[0]-g[0]);const d=[];for(const[,h]of f)if(d.some(g=>h[5]?h[5]===g[5]:!g[5]&&g[0]===h[0]&&g[1]===h[1]&&zu(g,h)<12)||d.push(h),d.length===9)break;return d}const np=`2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight`,w_=`Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For stations, venues and other custom stops, use Name, CC @ latitude, longitude with decimal GPS coordinates I provide. The two-letter country code is optional. For example, | 16th St. Mission, US @ 37.765062, -122.419694 | Train. Ask me for missing coordinates if needed. Never guess coordinates.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${Lu.map(o=>o+"x").join(", ")}.

Example output:
${np}

My travel notes:
[Paste your notes here]`,Jc=o=>o.map(({place:e,date:i,mode:s,speed:l},f)=>[i,e[5]||(dl(e)?Du(e)+" @ "+hl(e):[e[0],e[4],e[1]].filter(Boolean).join(", ")),f?s:"Start",...f&&l&&l!==1?[l+"x"]:[]].join(" | ")).join(`
`);function WE(o){if(o.length>24e3)throw Error("Use fewer than 24,000 characters.");const e=o.replace(/^(?:```[^\n]*)$/gm,"").replace(/&(?:#x0*(?:20|a0)|#0*(?:32|160)|nbsp);/gi," ").replace(/\\+(?=\|)/g,"").replace(/\\+[ \t]*(?=\r?$)/gm,"").split(/\r\n?|\n|→|->/).map(s=>s.trim()).filter(Boolean);if(e.length<2||e.length>pl)throw Error("Enter 2–"+pl+" stops, one per line or separated by arrows.");const i=new Map;return e.map((s,l)=>{const f=s.split("|").map(R=>R.trim()),[d,h,g]=f.length===1?["",s,"Flight"]:f,m=R=>{throw Error("Stop "+(l+1)+" — "+R)};[1,3,4].includes(f.length)||m("Use date | place | mode with an optional speed.");const _=(f[3]||"1").replace(/\s*[x×]$/i,""),p=Lu.find(R=>R===Number(_));(!p||!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(_))&&m("Choose a supported speed from 0.25x to 5x."),!l&&p!==1&&m("Set speed on the destination, after the start."),d&&(!/^\d{4}-\d{2}-\d{2}$/.test(d)||isNaN(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)&&m("Use YYYY-MM-DD or leave the date blank.");const y=Cu.find(R=>R.toLowerCase()===g?.toLowerCase());!y&&!(l===0&&g?.toLowerCase()==="start")&&m("Use "+Cu.join(", ")+".");let S;try{S=Gx(h)}catch(R){m(R.message)}S&&h.includes("@")&&i.set(Du(S).toLowerCase(),S);const E=S??Vx(h,!0)[0]??i.get(h.toLowerCase());return E?{place:E,date:d,mode:y||"Flight",speed:p??1}:m(`Cannot find “${h}”. Try a city, airport code or “${h} @ latitude, longitude”.`)})}const Kp="180",ZE=0,D_=1,KE=2,kx=1,QE=2,xa=3,ur=0,Wn=1,Wi=2,lr=0,eo=1,U_=2,N_=3,L_=4,JE=5,jr=100,$E=101,tT=102,eT=103,nT=104,iT=200,aT=201,rT=202,sT=203,ip=204,ap=205,oT=206,lT=207,cT=208,uT=209,fT=210,dT=211,hT=212,pT=213,mT=214,rp=0,sp=1,op=2,io=3,lp=4,cp=5,up=6,fp=7,Xx=0,gT=1,vT=2,cr=0,_T=1,xT=2,yT=3,ST=4,MT=5,ET=6,TT=7,jx=300,ao=301,ro=302,dp=303,hp=304,Pu=306,ml=1e3,Yr=1001,pp=1002,si=1003,bT=1004,$c=1005,Ni=1006,yh=1007,Wr=1008,Ma=1009,qx=1010,Yx=1011,gl=1012,Qp=1013,Kr=1014,ya=1015,Tl=1016,Jp=1017,$p=1018,vl=1020,Wx=35902,Zx=35899,Kx=1021,Qx=1022,Li=1023,_l=1026,xl=1027,tm=1028,em=1029,Jx=1030,nm=1031,im=1033,Su=33776,Mu=33777,Eu=33778,Tu=33779,mp=35840,gp=35841,vp=35842,_p=35843,xp=36196,yp=37492,Sp=37496,Mp=37808,Ep=37809,Tp=37810,bp=37811,Ap=37812,Rp=37813,Cp=37814,wp=37815,Dp=37816,Up=37817,Np=37818,Lp=37819,Op=37820,zp=37821,Pp=36492,Ip=36494,Bp=36495,Fp=36283,Hp=36284,Gp=36285,Vp=36286,AT=3200,RT=3201,CT=0,wT=1,rr="",xi="srgb",so="srgb-linear",Uu="linear",qe="srgb",Fs=7680,O_=519,DT=512,UT=513,NT=514,$x=515,LT=516,OT=517,zT=518,PT=519,z_=35044,P_="300 es",Zi=2e3,Nu=2001;class lo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,kp=180/Math.PI;function bl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function IT(o,e){return(o%e+e)%e}function Mh(o,e,i){return(1-i)*o+i*e}function al(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,i=0){He.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Al{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let g=s[l+0],m=s[l+1],_=s[l+2],p=s[l+3];const y=f[d+0],S=f[d+1],E=f[d+2],R=f[d+3];if(h===0){e[i+0]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(h===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=R;return}if(p!==R||g!==y||m!==S||_!==E){let M=1-h;const v=g*y+m*S+_*E+p*R,L=v>=0?1:-1,C=1-v*v;if(C>Number.EPSILON){const I=Math.sqrt(C),B=Math.atan2(I,v*L);M=Math.sin(M*B)/I,h=Math.sin(h*B)/I}const A=h*L;if(g=g*M+y*A,m=m*M+S*A,_=_*M+E*A,p=p*M+R*A,M===1-h){const I=1/Math.sqrt(g*g+m*m+_*_+p*p);g*=I,m*=I,_*=I,p*=I}}e[i]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],g=s[l+1],m=s[l+2],_=s[l+3],p=f[d],y=f[d+1],S=f[d+2],E=f[d+3];return e[i]=h*E+_*p+g*S-m*y,e[i+1]=g*E+_*y+m*p-h*S,e[i+2]=m*E+_*S+h*y-g*p,e[i+3]=_*E-h*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),_=h(l/2),p=h(f/2),y=g(s/2),S=g(l/2),E=g(f/2);switch(d){case"XYZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"YXZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"ZXY":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"ZYX":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"YZX":this._x=y*_*p+m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p-y*S*E;break;case"XZY":this._x=y*_*p-m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],_=i[6],p=i[10],y=s+h+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-g)*S,this._y=(f-m)*S,this._z=(d-l)*S}else if(s>h&&s>p){const S=2*Math.sqrt(1+s-h-p);this._w=(_-g)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(f+m)/S}else if(h>p){const S=2*Math.sqrt(1+h-s-p);this._w=(f-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(g+_)/S}else{const S=2*Math.sqrt(1+p-s-h);this._w=(d-l)/S,this._x=(f+m)/S,this._y=(g+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+l*m-f*g,this._y=l*_+d*g+f*h-s*m,this._z=f*_+d*m+s*g-l*h,this._w=d*_-s*h-l*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=f,this;const g=1-h*h;if(g<=Number.EPSILON){const S=1-i;return this._w=S*d+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),_=Math.atan2(m,h),p=Math.sin((1-i)*_)/m,y=Math.sin(i*_)/m;return this._w=d*p+this._w*y,this._x=s*p+this._x*y,this._y=l*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(e=0,i=0,s=0){ot.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(I_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(I_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*l-h*s),_=2*(h*i-f*l),p=2*(f*s-d*i);return this.x=i+g*m+d*p-h*_,this.y=s+g*_+h*m-f*p,this.z=l+g*p+f*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-s*g,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eh=new ot,I_=new Al;class ge{constructor(e,i,s,l,f,d,h,g,m){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m)}set(e,i,s,l,f,d,h,g,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=f,_[5]=g,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],_=s[4],p=s[7],y=s[2],S=s[5],E=s[8],R=l[0],M=l[3],v=l[6],L=l[1],C=l[4],A=l[7],I=l[2],B=l[5],F=l[8];return f[0]=d*R+h*L+g*I,f[3]=d*M+h*C+g*B,f[6]=d*v+h*A+g*F,f[1]=m*R+_*L+p*I,f[4]=m*M+_*C+p*B,f[7]=m*v+_*A+p*F,f[2]=y*R+S*L+E*I,f[5]=y*M+S*C+E*B,f[8]=y*v+S*A+E*F,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8];return i*d*_-i*h*m-s*f*_+s*h*g+l*f*m-l*d*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8],p=_*d-h*m,y=h*g-_*f,S=m*f-d*g,E=i*p+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=p*R,e[1]=(l*m-_*s)*R,e[2]=(h*s-l*d)*R,e[3]=y*R,e[4]=(_*i-l*g)*R,e[5]=(l*f-h*i)*R,e[6]=S*R,e[7]=(s*g-m*i)*R,e[8]=(d*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-l*m,l*g,-l*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Th.makeScale(e,i)),this}rotate(e){return this.premultiply(Th.makeRotation(-e)),this}translate(e,i){return this.premultiply(Th.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Th=new ge;function ty(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function yl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function BT(){const o=yl("canvas");return o.style.display="block",o}const B_={};function Sl(o){o in B_||(B_[o]=!0,console.warn(o))}function FT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const F_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function HT(){const o={enabled:!0,workingColorSpace:so,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(l.r=Sa(l.r),l.g=Sa(l.g),l.b=Sa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=no(l.r),l.g=no(l.g),l.b=no(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===rr?Uu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Sl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Sl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[so]:{primaries:e,whitePoint:s,transfer:Uu,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Oe=HT();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hs;class GT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Hs===void 0&&(Hs=yl("canvas")),Hs.width=e.width,Hs.height=e.height;const l=Hs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Hs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=yl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Sa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Sa(i[s]/255)*255):i[s]=Sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let VT=0;class am{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:VT++}),this.uuid=bl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(bh(l[d].image)):f.push(bh(l[d]))}else f=bh(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function bh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?GT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kT=0;const Ah=new ot;class zn extends lo{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Yr,l=Yr,f=Ni,d=Wr,h=Li,g=Ma,m=zn.DEFAULT_ANISOTROPY,_=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=bl(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case pp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case pp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=jx;zn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,i=0,s=0,l=1){tn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const g=e.elements,m=g[0],_=g[4],p=g[8],y=g[1],S=g[5],E=g[9],R=g[2],M=g[6],v=g[10];if(Math.abs(_-y)<.01&&Math.abs(p-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+y)<.1&&Math.abs(p+R)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const C=(m+1)/2,A=(S+1)/2,I=(v+1)/2,B=(_+y)/4,F=(p+R)/4,Y=(E+M)/4;return C>A&&C>I?C<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(C),l=B/s,f=F/s):A>I?A<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(A),s=B/l,f=Y/l):I<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(I),s=F/f,l=Y/f),this.set(s,l,f,i),this}let L=Math.sqrt((M-E)*(M-E)+(p-R)*(p-R)+(y-_)*(y-_));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(p-R)/L,this.z=(y-_)/L,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class XT extends lo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i);const l={width:e,height:i,depth:s.depth},f=new zn(l);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new am(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends XT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ey extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jT extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=si,this.minFilter=si,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(f,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tu.copy(s.boundingBox)),tu.applyMatrix4(e.matrixWorld),this.union(tu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),eu.subVectors(this.max,rl),Gs.subVectors(e.a,rl),Vs.subVectors(e.b,rl),ks.subVectors(e.c,rl),Ja.subVectors(Vs,Gs),$a.subVectors(ks,Vs),Pr.subVectors(Gs,ks);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Pr.z,Pr.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Pr.z,0,-Pr.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Pr.y,Pr.x,0];return!Rh(i,Gs,Vs,ks,eu)||(i=[1,0,0,0,1,0,0,0,1],!Rh(i,Gs,Vs,ks,eu))?!1:(nu.crossVectors(Ja,$a),i=[nu.x,nu.y,nu.z],Rh(i,Gs,Vs,ks,eu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ai=new ot,tu=new Rl,Gs=new ot,Vs=new ot,ks=new ot,Ja=new ot,$a=new ot,Pr=new ot,rl=new ot,eu=new ot,nu=new ot,Ir=new ot;function Rh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=l.x*Math.abs(Ir.x)+l.y*Math.abs(Ir.y)+l.z*Math.abs(Ir.z),g=e.dot(Ir),m=i.dot(Ir),_=s.dot(Ir);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>h)return!1}return!0}const qT=new Rl,sl=new ot,Ch=new ot;class rm{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):qT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);const i=sl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(sl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(Ch)),this.expandByPoint(sl.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ma=new ot,wh=new ot,iu=new ot,tr=new ot,Dh=new ot,au=new ot,Uh=new ot;class YT{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){wh.copy(e).add(i).multiplyScalar(.5),iu.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(wh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(iu),h=tr.dot(this.direction),g=-tr.dot(iu),m=tr.lengthSq(),_=Math.abs(1-d*d);let p,y,S,E;if(_>0)if(p=d*g-h,y=d*h-g,E=f*_,p>=0)if(y>=-E)if(y<=E){const R=1/_;p*=R,y*=R,S=p*(p+d*y+2*h)+y*(d*p+y+2*g)+m}else y=f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y=-f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;else y<=-E?(p=Math.max(0,-(-d*f+h)),y=p>0?-f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m):y<=E?(p=0,y=Math.min(Math.max(-f,-g),f),S=y*(y+2*g)+m):(p=Math.max(0,-(d*f+h)),y=p>0?f:Math.min(Math.max(-f,-g),f),S=-p*p+y*(y+2*g)+m);else y=d>0?-f:f,p=Math.max(0,-(d*y+h)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(wh).addScaledVector(iu,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),l=ma.dot(ma)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,g;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),_>=0?(f=(e.min.y-y.y)*_,d=(e.max.y-y.y)*_):(f=(e.max.y-y.y)*_,d=(e.min.y-y.y)*_),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),p>=0?(h=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(h=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||h>l)||((h>s||s!==s)&&(s=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,s,l,f){Dh.subVectors(i,e),au.subVectors(s,e),Uh.crossVectors(Dh,au);let d=this.direction.dot(Uh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const g=h*this.direction.dot(au.crossVectors(tr,au));if(g<0)return null;const m=h*this.direction.dot(Dh.cross(tr));if(m<0||g+m>d)return null;const _=-h*tr.dot(Uh);return _<0?null:this.at(_/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(e,i,s,l,f,d,h,g,m,_,p,y,S,E,R,M){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,g,m,_,p,y,S,E,R,M)}set(e,i,s,l,f,d,h,g,m,_,p,y,S,E,R,M){const v=this.elements;return v[0]=e,v[4]=i,v[8]=s,v[12]=l,v[1]=f,v[5]=d,v[9]=h,v[13]=g,v[2]=m,v[6]=_,v[10]=p,v[14]=y,v[3]=S,v[7]=E,v[11]=R,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Xs.setFromMatrixColumn(e,0).length(),f=1/Xs.setFromMatrixColumn(e,1).length(),d=1/Xs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(l),m=Math.sin(l),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=d*_,S=d*p,E=h*_,R=h*p;i[0]=g*_,i[4]=-g*p,i[8]=m,i[1]=S+E*m,i[5]=y-R*m,i[9]=-h*g,i[2]=R-y*m,i[6]=E+S*m,i[10]=d*g}else if(e.order==="YXZ"){const y=g*_,S=g*p,E=m*_,R=m*p;i[0]=y+R*h,i[4]=E*h-S,i[8]=d*m,i[1]=d*p,i[5]=d*_,i[9]=-h,i[2]=S*h-E,i[6]=R+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*_,S=g*p,E=m*_,R=m*p;i[0]=y-R*h,i[4]=-d*p,i[8]=E+S*h,i[1]=S+E*h,i[5]=d*_,i[9]=R-y*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*_,S=d*p,E=h*_,R=h*p;i[0]=g*_,i[4]=E*m-S,i[8]=y*m+R,i[1]=g*p,i[5]=R*m+y,i[9]=S*m-E,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,S=d*m,E=h*g,R=h*m;i[0]=g*_,i[4]=R-y*p,i[8]=E*p+S,i[1]=p,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=S*p+E,i[10]=y-R*p}else if(e.order==="XZY"){const y=d*g,S=d*m,E=h*g,R=h*m;i[0]=g*_,i[4]=-p,i[8]=m*_,i[1]=y*p+R,i[5]=d*_,i[9]=S*p-E,i[2]=E*p-S,i[6]=h*_,i[10]=R*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WT,e,ZT)}lookAt(e,i,s){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),er.crossVectors(s,ai),er.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),er.crossVectors(s,ai)),er.normalize(),ru.crossVectors(ai,er),l[0]=er.x,l[4]=ru.x,l[8]=ai.x,l[1]=er.y,l[5]=ru.y,l[9]=ai.y,l[2]=er.z,l[6]=ru.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],_=s[1],p=s[5],y=s[9],S=s[13],E=s[2],R=s[6],M=s[10],v=s[14],L=s[3],C=s[7],A=s[11],I=s[15],B=l[0],F=l[4],Y=l[8],U=l[12],D=l[1],G=l[5],nt=l[9],lt=l[13],ct=l[2],rt=l[6],k=l[10],ut=l[14],Z=l[3],mt=l[7],X=l[11],pt=l[15];return f[0]=d*B+h*D+g*ct+m*Z,f[4]=d*F+h*G+g*rt+m*mt,f[8]=d*Y+h*nt+g*k+m*X,f[12]=d*U+h*lt+g*ut+m*pt,f[1]=_*B+p*D+y*ct+S*Z,f[5]=_*F+p*G+y*rt+S*mt,f[9]=_*Y+p*nt+y*k+S*X,f[13]=_*U+p*lt+y*ut+S*pt,f[2]=E*B+R*D+M*ct+v*Z,f[6]=E*F+R*G+M*rt+v*mt,f[10]=E*Y+R*nt+M*k+v*X,f[14]=E*U+R*lt+M*ut+v*pt,f[3]=L*B+C*D+A*ct+I*Z,f[7]=L*F+C*G+A*rt+I*mt,f[11]=L*Y+C*nt+A*k+I*X,f[15]=L*U+C*lt+A*ut+I*pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],_=e[2],p=e[6],y=e[10],S=e[14],E=e[3],R=e[7],M=e[11],v=e[15];return E*(+f*g*p-l*m*p-f*h*y+s*m*y+l*h*S-s*g*S)+R*(+i*g*S-i*m*y+f*d*y-l*d*S+l*m*_-f*g*_)+M*(+i*m*p-i*h*S-f*d*p+s*d*S+f*h*_-s*m*_)+v*(-l*h*_-i*g*p+i*h*y+l*d*p-s*d*y+s*g*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],_=e[8],p=e[9],y=e[10],S=e[11],E=e[12],R=e[13],M=e[14],v=e[15],L=p*M*m-R*y*m+R*g*S-h*M*S-p*g*v+h*y*v,C=E*y*m-_*M*m-E*g*S+d*M*S+_*g*v-d*y*v,A=_*R*m-E*p*m+E*h*S-d*R*S-_*h*v+d*p*v,I=E*p*g-_*R*g-E*h*y+d*R*y+_*h*M-d*p*M,B=i*L+s*C+l*A+f*I;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/B;return e[0]=L*F,e[1]=(R*y*f-p*M*f-R*l*S+s*M*S+p*l*v-s*y*v)*F,e[2]=(h*M*f-R*g*f+R*l*m-s*M*m-h*l*v+s*g*v)*F,e[3]=(p*g*f-h*y*f-p*l*m+s*y*m+h*l*S-s*g*S)*F,e[4]=C*F,e[5]=(_*M*f-E*y*f+E*l*S-i*M*S-_*l*v+i*y*v)*F,e[6]=(E*g*f-d*M*f-E*l*m+i*M*m+d*l*v-i*g*v)*F,e[7]=(d*y*f-_*g*f+_*l*m-i*y*m-d*l*S+i*g*S)*F,e[8]=A*F,e[9]=(E*p*f-_*R*f-E*s*S+i*R*S+_*s*v-i*p*v)*F,e[10]=(d*R*f-E*h*f+E*s*m-i*R*m-d*s*v+i*h*v)*F,e[11]=(_*h*f-d*p*f-_*s*m+i*p*m+d*s*S-i*h*S)*F,e[12]=I*F,e[13]=(_*R*l-E*p*l+E*s*y-i*R*y-_*s*M+i*p*M)*F,e[14]=(E*h*l-d*R*l-E*s*g+i*R*g+d*s*M-i*h*M)*F,e[15]=(d*p*l-_*h*l+_*s*g-i*p*g-d*s*y+i*h*y)*F,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-l*g,m*g+l*h,0,m*h+l*g,_*h+s,_*g-l*d,0,m*g-l*h,_*g+l*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,_=d+d,p=h+h,y=f*m,S=f*_,E=f*p,R=d*_,M=d*p,v=h*p,L=g*m,C=g*_,A=g*p,I=s.x,B=s.y,F=s.z;return l[0]=(1-(R+v))*I,l[1]=(S+A)*I,l[2]=(E-C)*I,l[3]=0,l[4]=(S-A)*B,l[5]=(1-(y+v))*B,l[6]=(M+L)*B,l[7]=0,l[8]=(E+C)*F,l[9]=(M-L)*F,l[10]=(1-(y+R))*F,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Xs.set(l[0],l[1],l[2]).length();const d=Xs.set(l[4],l[5],l[6]).length(),h=Xs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ri.copy(this);const m=1/f,_=1/d,p=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=_,Ri.elements[5]*=_,Ri.elements[6]*=_,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,i.setFromRotationMatrix(Ri),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,_=2*f/(i-e),p=2*f/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let E,R;if(g)E=f/(d-f),R=d*f/(d-f);else if(h===Zi)E=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Nu)E=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Zi,g=!1){const m=this.elements,_=2/(i-e),p=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,R;if(g)E=1/(d-f),R=d/(d-f);else if(h===Zi)E=-2/(d-f),R=-(d+f)/(d-f);else if(h===Nu)E=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Xs=new ot,Ri=new vn,WT=new ot(0,0,0),ZT=new ot(1,1,1),er=new ot,ru=new ot,ai=new ot,G_=new vn,V_=new Al;class Ea{constructor(e=0,i=0,s=0,l=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],m=l[5],_=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return G_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return V_.setFromEuler(this),this.setFromQuaternion(V_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class ny{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let KT=0;const k_=new ot,js=new Al,ga=new vn,su=new ot,ol=new ot,QT=new ot,JT=new Al,X_=new ot(1,0,0),j_=new ot(0,1,0),q_=new ot(0,0,1),Y_={type:"added"},$T={type:"removed"},qs={type:"childadded",child:null},Nh={type:"childremoved",child:null};class oi extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new ot,i=new Ea,s=new Al,l=new ot(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new vn},normalMatrix:{value:new ge}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ny,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(X_,e)}rotateY(e){return this.rotateOnAxis(j_,e)}rotateZ(e){return this.rotateOnAxis(q_,e)}translateOnAxis(e,i){return k_.copy(e).applyQuaternion(this.quaternion),this.position.add(k_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(X_,e)}translateY(e){return this.translateOnAxis(j_,e)}translateZ(e){return this.translateOnAxis(q_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?su.copy(e):su.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(ol,su,this.up):ga.lookAt(su,ol,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),js.setFromRotationMatrix(ga),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Y_),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent($T),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Y_),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,QT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,JT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),_=d(e.images),p=d(e.shapes),y=d(e.skeletons),S=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const g=[];for(const m in h){const _=h[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}oi.DEFAULT_UP=new ot(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new ot,va=new ot,Lh=new ot,_a=new ot,Ys=new ot,Ws=new ot,W_=new ot,Oh=new ot,zh=new ot,Ph=new ot,Ih=new tn,Bh=new tn,Fh=new tn;class Ui{constructor(e=new ot,i=new ot,s=new ot){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ci.subVectors(e,i),l.cross(Ci);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ci.subVectors(l,i),va.subVectors(s,i),Lh.subVectors(e,i);const d=Ci.dot(Ci),h=Ci.dot(va),g=Ci.dot(Lh),m=va.dot(va),_=va.dot(Lh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const y=1/p,S=(m*g-h*_)*y,E=(d*_-h*g)*y;return f.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,i,s,l,f,d,h,g){return this.getBarycoord(e,i,s,l,_a)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,_a.x),g.addScaledVector(d,_a.y),g.addScaledVector(h,_a.z),g)}static getInterpolatedAttribute(e,i,s,l,f,d){return Ih.setScalar(0),Bh.setScalar(0),Fh.setScalar(0),Ih.fromBufferAttribute(e,i),Bh.fromBufferAttribute(e,s),Fh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Ih,f.x),d.addScaledVector(Bh,f.y),d.addScaledVector(Fh,f.z),d}static isFrontFacing(e,i,s,l){return Ci.subVectors(s,i),va.subVectors(e,i),Ci.cross(va).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ci.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;Ys.subVectors(l,s),Ws.subVectors(f,s),Oh.subVectors(e,s);const g=Ys.dot(Oh),m=Ws.dot(Oh);if(g<=0&&m<=0)return i.copy(s);zh.subVectors(e,l);const _=Ys.dot(zh),p=Ws.dot(zh);if(_>=0&&p<=_)return i.copy(l);const y=g*p-_*m;if(y<=0&&g>=0&&_<=0)return d=g/(g-_),i.copy(s).addScaledVector(Ys,d);Ph.subVectors(e,f);const S=Ys.dot(Ph),E=Ws.dot(Ph);if(E>=0&&S<=E)return i.copy(f);const R=S*m-g*E;if(R<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(s).addScaledVector(Ws,h);const M=_*E-S*p;if(M<=0&&p-_>=0&&S-E>=0)return W_.subVectors(f,l),h=(p-_)/(p-_+(S-E)),i.copy(l).addScaledVector(W_,h);const v=1/(M+R+y);return d=R*v,h=y*v,i.copy(s).addScaledVector(Ys,d).addScaledVector(Ws,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const iy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},ou={h:0,s:0,l:0};function Hh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=IT(e,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Hh(d,f,e+1/3),this.g=Hh(d,f,e),this.b=Hh(d,f,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=iy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Oe.workingToColorSpace(On.copy(this),e),Math.round(Ce(On.r*255,0,255))*65536+Math.round(Ce(On.g*255,0,255))*256+Math.round(Ce(On.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(On.copy(this),i);const s=On.r,l=On.g,f=On.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let g,m;const _=(h+d)/2;if(h===d)g=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:g=(l-f)/p+(l<f?6:0);break;case l:g=(f-s)/p+2;break;case f:g=(s-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=xi){Oe.workingToColorSpace(On.copy(this),e);const i=On.r,s=On.g,l=On.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL(ou);const s=Mh(nr.h,ou.h,i),l=Mh(nr.s,ou.s,i),f=Mh(nr.l,ou.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ye;Ye.NAMES=iy;let tb=0;class Iu extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=bl(),this.name="",this.type="Material",this.blending=eo,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ip,this.blendDst=ap,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ip&&(s.blendSrc=this.blendSrc),this.blendDst!==ap&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==O_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ay extends Iu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=Xx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ot,lu=new He;let eb=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=z_,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)lu.fromBufferAttribute(this,i),lu.applyMatrix3(e),this.setXY(i,lu.x,lu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=al(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=al(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=al(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=al(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=al(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),f=Yn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==z_&&(e.usage=this.usage),e}}class ry extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class sy extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Zr extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let nb=0;const _i=new vn,Gh=new oi,Zs=new ot,ri=new Rl,ll=new Rl,En=new ot;class Jr extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ty(e)?sy:ry)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ge().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,s){return _i.makeTranslation(e,i,s),this.applyMatrix4(_i),this}scale(e,i,s){return _i.makeScale(e,i,s),this.applyMatrix4(_i),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(ri.min,ll.min),ri.expandByPoint(En),En.addVectors(ri.max,ll.max),ri.expandByPoint(En)):(ri.expandByPoint(ll.min),ri.expandByPoint(ll.max))}ri.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)En.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(En));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)En.fromBufferAttribute(h,m),g&&(Zs.fromBufferAttribute(e,m),En.add(Zs)),l=Math.max(l,s.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let Y=0;Y<s.count;Y++)h[Y]=new ot,g[Y]=new ot;const m=new ot,_=new ot,p=new ot,y=new He,S=new He,E=new He,R=new ot,M=new ot;function v(Y,U,D){m.fromBufferAttribute(s,Y),_.fromBufferAttribute(s,U),p.fromBufferAttribute(s,D),y.fromBufferAttribute(f,Y),S.fromBufferAttribute(f,U),E.fromBufferAttribute(f,D),_.sub(m),p.sub(m),S.sub(y),E.sub(y);const G=1/(S.x*E.y-E.x*S.y);isFinite(G)&&(R.copy(_).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(G),M.copy(p).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(G),h[Y].add(R),h[U].add(R),h[D].add(R),g[Y].add(M),g[U].add(M),g[D].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let Y=0,U=L.length;Y<U;++Y){const D=L[Y],G=D.start,nt=D.count;for(let lt=G,ct=G+nt;lt<ct;lt+=3)v(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const C=new ot,A=new ot,I=new ot,B=new ot;function F(Y){I.fromBufferAttribute(l,Y),B.copy(I);const U=h[Y];C.copy(U),C.sub(I.multiplyScalar(I.dot(U))).normalize(),A.crossVectors(B,U);const G=A.dot(g[Y])<0?-1:1;d.setXYZW(Y,C.x,C.y,C.z,G)}for(let Y=0,U=L.length;Y<U;++Y){const D=L[Y],G=D.start,nt=D.count;for(let lt=G,ct=G+nt;lt<ct;lt+=3)F(e.getX(lt+0)),F(e.getX(lt+1)),F(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new ot,f=new ot,d=new ot,h=new ot,g=new ot,m=new ot,_=new ot,p=new ot;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,M),_.subVectors(d,f),p.subVectors(l,f),_.cross(p),h.fromBufferAttribute(s,E),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(_),g.add(_),m.add(_),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(R,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),_.subVectors(d,f),p.subVectors(l,f),_.cross(p),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(h,g){const m=h.array,_=h.itemSize,p=h.normalized,y=new m.constructor(g.length*_);let S=0,E=0;for(let R=0,M=g.length;R<M;R++){h.isInterleavedBufferAttribute?S=g[R]*h.data.stride+h.offset:S=g[R]*_;for(let v=0;v<_;v++)y[E++]=m[S++]}return new Ki(y,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Jr,s=this.index.array,l=this.attributes;for(const h in l){const g=l[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const y=m[_],S=e(y,s);g.push(S)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];_.push(S.toJSON(e.data))}_.length>0&&(l[g]=_,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],p=f[m];for(let y=0,S=p.length;y<S;y++)_.push(p[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Z_=new vn,Br=new YT,cu=new rm,K_=new ot,uu=new ot,fu=new ot,du=new ot,Vh=new ot,hu=new ot,Q_=new ot,pu=new ot;class Oi extends oi{constructor(e=new Jr,i=new ay){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){hu.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const _=h[g],p=f[g];_!==0&&(Vh.fromBufferAttribute(p,e),d?hu.addScaledVector(Vh,_):hu.addScaledVector(Vh.sub(i),_))}i.add(hu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cu.copy(s.boundingSphere),cu.applyMatrix4(f),Br.copy(e.ray).recast(e.near),!(cu.containsPoint(Br.origin)===!1&&(Br.intersectSphere(cu,K_)===null||Br.origin.distanceToSquared(K_)>(e.far-e.near)**2))&&(Z_.copy(f).invert(),Br.copy(e.ray).applyMatrix4(Z_),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Br)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,y=f.groups,S=f.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,R=y.length;E<R;E++){const M=y[E],v=d[M.materialIndex],L=Math.max(M.start,S.start),C=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,I=C;A<I;A+=3){const B=h.getX(A),F=h.getX(A+1),Y=h.getX(A+2);l=mu(this,v,e,s,m,_,p,B,F,Y),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(h.count,S.start+S.count);for(let M=E,v=R;M<v;M+=3){const L=h.getX(M),C=h.getX(M+1),A=h.getX(M+2);l=mu(this,d,e,s,m,_,p,L,C,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let E=0,R=y.length;E<R;E++){const M=y[E],v=d[M.materialIndex],L=Math.max(M.start,S.start),C=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,I=C;A<I;A+=3){const B=A,F=A+1,Y=A+2;l=mu(this,v,e,s,m,_,p,B,F,Y),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(g.count,S.start+S.count);for(let M=E,v=R;M<v;M+=3){const L=M,C=M+1,A=M+2;l=mu(this,d,e,s,m,_,p,L,C,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ib(o,e,i,s,l,f,d,h){let g;if(e.side===Wn?g=s.intersectTriangle(d,f,l,!0,h):g=s.intersectTriangle(l,f,d,e.side===ur,h),g===null)return null;pu.copy(h),pu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(pu);return m<i.near||m>i.far?null:{distance:m,point:pu.clone(),object:o}}function mu(o,e,i,s,l,f,d,h,g,m){o.getVertexPosition(h,uu),o.getVertexPosition(g,fu),o.getVertexPosition(m,du);const _=ib(o,e,i,s,uu,fu,du,Q_);if(_){const p=new ot;Ui.getBarycoord(Q_,uu,fu,du,p),l&&(_.uv=Ui.getInterpolatedAttribute(l,h,g,m,p,new He)),f&&(_.uv1=Ui.getInterpolatedAttribute(f,h,g,m,p,new He)),d&&(_.normal=Ui.getInterpolatedAttribute(d,h,g,m,p,new ot),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:h,b:g,c:m,normal:new ot,materialIndex:0};Ui.getNormal(uu,fu,du,y.normal),_.face=y,_.barycoord=p}return _}class Cl extends Jr{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],_=[],p=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,d,f,0),E("z","y","x",1,-1,s,i,-e,d,f,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(g),this.setAttribute("position",new Zr(m,3)),this.setAttribute("normal",new Zr(_,3)),this.setAttribute("uv",new Zr(p,2));function E(R,M,v,L,C,A,I,B,F,Y,U){const D=A/F,G=I/Y,nt=A/2,lt=I/2,ct=B/2,rt=F+1,k=Y+1;let ut=0,Z=0;const mt=new ot;for(let X=0;X<k;X++){const pt=X*G-lt;for(let bt=0;bt<rt;bt++){const le=bt*D-nt;mt[R]=le*L,mt[M]=pt*C,mt[v]=ct,m.push(mt.x,mt.y,mt.z),mt[R]=0,mt[M]=0,mt[v]=B>0?1:-1,_.push(mt.x,mt.y,mt.z),p.push(bt/F),p.push(1-X/Y),ut+=1}}for(let X=0;X<Y;X++)for(let pt=0;pt<F;pt++){const bt=y+pt+rt*X,le=y+pt+rt*(X+1),O=y+(pt+1)+rt*(X+1),ft=y+(pt+1)+rt*X;g.push(bt,le,ft),g.push(le,O,ft),Z+=6}h.addGroup(S,Z,U),S+=Z,y+=ut}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=oo(o[i]);for(const l in s)e[l]=s[l]}return e}function ab(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function oy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const rb={clone:oo,merge:Gn};var sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Iu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=ab(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Bu extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new ot,J_=new He,$_=new He;class Di extends Bu{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=kp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kp*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,J_,$_),i.subVectors($_,J_)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*s/m,l*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Ks=-90,Qs=1;class lb extends oi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Ks,Qs,e,i);l.layers=this.layers,this.add(l);const f=new Di(Ks,Qs,e,i);f.layers=this.layers,this.add(f);const d=new Di(Ks,Qs,e,i);d.layers=this.layers,this.add(d);const h=new Di(Ks,Qs,e,i);h.layers=this.layers,this.add(h);const g=new Di(Ks,Qs,e,i);g.layers=this.layers,this.add(g);const m=new Di(Ks,Qs,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Nu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,_]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,g),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(p,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ly extends zn{constructor(e=[],i=ao,s,l,f,d,h,g,m,_){super(e,i,s,l,f,d,h,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cb extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ly(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Cl(5,5,5),f=new Qi({name:"CubemapFromEquirect",uniforms:oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:lr});f.uniforms.tEquirect.value=i;const d=new Oi(l,f),h=i.minFilter;return i.minFilter===Wr&&(i.minFilter=Ni),new lb(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}class gu extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ub={type:"move"};class kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),v=this._getHandJoint(m,R);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=_.position.distanceTo(p.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ub)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new gu;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class cy extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class fb extends zn{constructor(e=null,i=1,s=1,l,f,d,h,g,m=si,_=si,p,y){super(null,d,h,g,m,_,l,f,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xh=new ot,db=new ot,hb=new ge;class Vr{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Xh.subVectors(s,i).cross(db.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Xh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||hb.getNormalMatrix(e),l=this.coplanarPoint(Xh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new rm,pb=new He(.5,.5),vu=new ot;class uy{constructor(e=new Vr,i=new Vr,s=new Vr,l=new Vr,f=new Vr,d=new Vr){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],_=f[4],p=f[5],y=f[6],S=f[7],E=f[8],R=f[9],M=f[10],v=f[11],L=f[12],C=f[13],A=f[14],I=f[15];if(l[0].setComponents(m-d,S-_,v-E,I-L).normalize(),l[1].setComponents(m+d,S+_,v+E,I+L).normalize(),l[2].setComponents(m+h,S+p,v+R,I+C).normalize(),l[3].setComponents(m-h,S-p,v-R,I-C).normalize(),s)l[4].setComponents(g,y,M,A).normalize(),l[5].setComponents(m-g,S-y,v-M,I-A).normalize();else if(l[4].setComponents(m-g,S-y,v-M,I-A).normalize(),i===Zi)l[5].setComponents(m+g,S+y,v+M,I+A).normalize();else if(i===Nu)l[5].setComponents(g,y,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);const i=pb.distanceTo(e.center);return Fr.radius=.7071067811865476+i,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(vu.x=l.normal.x>0?e.max.x:e.min.x,vu.y=l.normal.y>0?e.max.y:e.min.y,vu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fy extends zn{constructor(e,i,s=Kr,l,f,d,h=si,g=si,m,_=_l,p=1){if(_!==_l&&_!==xl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,f,d,h,g,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class dy extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class co extends Jr{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(l),m=h+1,_=g+1,p=e/h,y=i/g,S=[],E=[],R=[],M=[];for(let v=0;v<_;v++){const L=v*y-d;for(let C=0;C<m;C++){const A=C*p-f;E.push(A,-L,0),R.push(0,0,1),M.push(C/h),M.push(1-v/g)}}for(let v=0;v<g;v++)for(let L=0;L<h;L++){const C=L+m*v,A=L+m*(v+1),I=L+1+m*(v+1),B=L+1+m*v;S.push(C,A,B),S.push(A,I,B)}this.setIndex(S),this.setAttribute("position",new Zr(E,3)),this.setAttribute("normal",new Zr(R,3)),this.setAttribute("uv",new Zr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.widthSegments,e.heightSegments)}}class mb extends Iu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gb extends Iu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class vb{constructor(e,i,s){const l=this;let f=!1,d=0,h=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(_){h++,f===!1&&l.onStart!==void 0&&l.onStart(_,d,h),f=!0},this.itemEnd=function(_){d++,l.onProgress!==void 0&&l.onProgress(_,d,h),d===h&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return g?g(_):_},this.setURLModifier=function(_){return g=_,this},this.addHandler=function(_,p){return m.push(_,p),this},this.removeHandler=function(_){const p=m.indexOf(_);return p!==-1&&m.splice(p,2),this},this.getHandler=function(_){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],E=m[p+1];if(S.global&&(S.lastIndex=0),S.test(_))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const _b=new vb;class sm{constructor(e){this.manager=e!==void 0?e:_b,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,f){s.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}sm.DEFAULT_MATERIAL_NAME="__DEFAULT";const Js=new WeakMap;class xb extends sm{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=jh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let p=Js.get(d);p===void 0&&(p=[],Js.set(d,p)),p.push({onLoad:i,onError:l})}return d}const h=yl("img");function g(){_(),i&&i(this);const p=Js.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}Js.delete(this),f.manager.itemEnd(e)}function m(p){_(),l&&l(p),jh.remove(`image:${e}`);const y=Js.get(this)||[];for(let S=0;S<y.length;S++){const E=y[S];E.onError&&E.onError(p)}Js.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function _(){h.removeEventListener("load",g,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",g,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),jh.add(`image:${e}`,h),f.manager.itemStart(e),h.src=e,h}}class hy extends sm{constructor(e){super(e)}load(e,i,s,l){const f=new zn,d=new xb(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,l),f}}class yb extends Bu{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,g=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Sb extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function tx(o,e,i,s){const l=Mb(s);switch(i){case Kx:return o*e;case tm:return o*e/l.components*l.byteLength;case em:return o*e/l.components*l.byteLength;case Jx:return o*e*2/l.components*l.byteLength;case nm:return o*e*2/l.components*l.byteLength;case Qx:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case im:return o*e*4/l.components*l.byteLength;case Su:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:case _p:return Math.max(o,16)*Math.max(e,8)/4;case mp:case vp:return Math.max(o,8)*Math.max(e,8)/2;case xp:case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Pp:case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Mb(o){switch(o){case Ma:case qx:return{byteLength:1,components:1};case gl:case Yx:case Tl:return{byteLength:2,components:1};case Jp:case $p:return{byteLength:2,components:4};case Kr:case Qp:case ya:return{byteLength:4,components:1};case Wx:case Zx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);function py(){let o=null,e=!1,i=null,s=null;function l(f,d){i(f,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Eb(o){const e=new WeakMap;function i(h,g){const m=h.array,_=h.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,_),h.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,m){const _=g.array,p=g.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<p.length;S++){const E=p[y],R=p[S];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++y,p[y]=R)}p.length=y+1;for(let S=0,E=p.length;S<E;S++){const R=p[S];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:l,remove:f,update:d}}var Tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nb=`#ifdef USE_BATCHING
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
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yb=`#define PI 3.141592653589793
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
} // validated`,Wb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tA="gl_FragColor = linearToOutputTexel( gl_FragColor );",eA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nA=`#ifdef USE_ENVMAP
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
#endif`,iA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aA=`#ifdef USE_ENVMAP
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
#endif`,rA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sA=`#ifdef USE_ENVMAP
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
#endif`,oA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fA=`#ifdef USE_GRADIENTMAP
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
}`,dA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mA=`uniform bool receiveShadow;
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
#endif`,gA=`#ifdef USE_ENVMAP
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
#endif`,vA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_A=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SA=`PhysicalMaterial material;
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
#endif`,MA=`struct PhysicalMaterial {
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
}`,EA=`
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
#endif`,TA=`#if defined( RE_IndirectDiffuse )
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
#endif`,bA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LA=`#if defined( USE_POINTS_UV )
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
#endif`,OA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FA=`#ifdef USE_MORPHTARGETS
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
#endif`,HA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qA=`#ifdef USE_NORMALMAP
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
#endif`,YA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$A=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l2=`float getShadowMask() {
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
}`,c2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,h2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`#include <common>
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
}`,D2=`#if DEPTH_PACKING == 3200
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
}`,U2=`#define DISTANCE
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
}`,N2=`#define DISTANCE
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`uniform float scale;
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
}`,P2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,B2=`uniform vec3 diffuse;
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
}`,F2=`#define LAMBERT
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
}`,H2=`#define LAMBERT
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
}`,G2=`#define MATCAP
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
}`,V2=`#define MATCAP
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
}`,k2=`#define NORMAL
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
}`,X2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,q2=`#define PHONG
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
}`,Y2=`#define STANDARD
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
}`,W2=`#define STANDARD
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
}`,Z2=`#define TOON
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
}`,K2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,J2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,tR=`uniform vec3 color;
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
}`,eR=`uniform float rotation;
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
}`,nR=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Tb,alphahash_pars_fragment:bb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:wb,aomap_fragment:Db,aomap_pars_fragment:Ub,batching_pars_vertex:Nb,batching_vertex:Lb,begin_vertex:Ob,beginnormal_vertex:zb,bsdfs:Pb,iridescence_fragment:Ib,bumpmap_pars_fragment:Bb,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Vb,color_fragment:kb,color_pars_fragment:Xb,color_pars_vertex:jb,color_vertex:qb,common:Yb,cube_uv_reflection_fragment:Wb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Kb,displacementmap_vertex:Qb,emissivemap_fragment:Jb,emissivemap_pars_fragment:$b,colorspace_fragment:tA,colorspace_pars_fragment:eA,envmap_fragment:nA,envmap_common_pars_fragment:iA,envmap_pars_fragment:aA,envmap_pars_vertex:rA,envmap_physical_pars_fragment:gA,envmap_vertex:sA,fog_vertex:oA,fog_pars_vertex:lA,fog_fragment:cA,fog_pars_fragment:uA,gradientmap_pars_fragment:fA,lightmap_pars_fragment:dA,lights_lambert_fragment:hA,lights_lambert_pars_fragment:pA,lights_pars_begin:mA,lights_toon_fragment:vA,lights_toon_pars_fragment:_A,lights_phong_fragment:xA,lights_phong_pars_fragment:yA,lights_physical_fragment:SA,lights_physical_pars_fragment:MA,lights_fragment_begin:EA,lights_fragment_maps:TA,lights_fragment_end:bA,logdepthbuf_fragment:AA,logdepthbuf_pars_fragment:RA,logdepthbuf_pars_vertex:CA,logdepthbuf_vertex:wA,map_fragment:DA,map_pars_fragment:UA,map_particle_fragment:NA,map_particle_pars_fragment:LA,metalnessmap_fragment:OA,metalnessmap_pars_fragment:zA,morphinstance_vertex:PA,morphcolor_vertex:IA,morphnormal_vertex:BA,morphtarget_pars_vertex:FA,morphtarget_vertex:HA,normal_fragment_begin:GA,normal_fragment_maps:VA,normal_pars_fragment:kA,normal_pars_vertex:XA,normal_vertex:jA,normalmap_pars_fragment:qA,clearcoat_normal_fragment_begin:YA,clearcoat_normal_fragment_maps:WA,clearcoat_pars_fragment:ZA,iridescence_pars_fragment:KA,opaque_fragment:QA,packing:JA,premultiplied_alpha_fragment:$A,project_vertex:t2,dithering_fragment:e2,dithering_pars_fragment:n2,roughnessmap_fragment:i2,roughnessmap_pars_fragment:a2,shadowmap_pars_fragment:r2,shadowmap_pars_vertex:s2,shadowmap_vertex:o2,shadowmask_pars_fragment:l2,skinbase_vertex:c2,skinning_pars_vertex:u2,skinning_vertex:f2,skinnormal_vertex:d2,specularmap_fragment:h2,specularmap_pars_fragment:p2,tonemapping_fragment:m2,tonemapping_pars_fragment:g2,transmission_fragment:v2,transmission_pars_fragment:_2,uv_pars_fragment:x2,uv_pars_vertex:y2,uv_vertex:S2,worldpos_vertex:M2,background_vert:E2,background_frag:T2,backgroundCube_vert:b2,backgroundCube_frag:A2,cube_vert:R2,cube_frag:C2,depth_vert:w2,depth_frag:D2,distanceRGBA_vert:U2,distanceRGBA_frag:N2,equirect_vert:L2,equirect_frag:O2,linedashed_vert:z2,linedashed_frag:P2,meshbasic_vert:I2,meshbasic_frag:B2,meshlambert_vert:F2,meshlambert_frag:H2,meshmatcap_vert:G2,meshmatcap_frag:V2,meshnormal_vert:k2,meshnormal_frag:X2,meshphong_vert:j2,meshphong_frag:q2,meshphysical_vert:Y2,meshphysical_frag:W2,meshtoon_vert:Z2,meshtoon_frag:K2,points_vert:Q2,points_frag:J2,shadow_vert:$2,shadow_frag:tR,sprite_vert:eR,sprite_frag:nR},Ht={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Yi={basic:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Gn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Gn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ye(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Gn([Ht.points,Ht.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Gn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Gn([Ht.common,Ht.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Gn([Ht.sprite,Ht.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Gn([Ht.common,Ht.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Gn([Ht.lights,Ht.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Yi.physical={uniforms:Gn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const _u={r:0,b:0,g:0},Hr=new Ea,iR=new vn;function aR(o,e,i,s,l,f,d){const h=new Ye(0);let g=f===!0?0:1,m,_,p=null,y=0,S=null;function E(C){let A=C.isScene===!0?C.background:null;return A&&A.isTexture&&(A=(C.backgroundBlurriness>0?i:e).get(A)),A}function R(C){let A=!1;const I=E(C);I===null?v(h,g):I&&I.isColor&&(v(I,1),A=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(C,A){const I=E(A);I&&(I.isCubeTexture||I.mapping===Pu)?(_===void 0&&(_=new Oi(new Cl(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:oo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,F,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Hr.copy(A.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),_.material.uniforms.envMap.value=I,_.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(iR.makeRotationFromEuler(Hr)),_.material.toneMapped=Oe.getTransfer(I.colorSpace)!==qe,(p!==I||y!==I.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,p=I,y=I.version,S=o.toneMapping),_.layers.enableAll(),C.unshift(_,_.geometry,_.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new Oi(new co(2,2),new Qi({name:"BackgroundMaterial",uniforms:oo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(I.colorSpace)!==qe,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||y!==I.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=I,y=I.version,S=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function v(C,A){C.getRGB(_u,oy(o)),s.buffers.color.setClear(_u.r,_u.g,_u.b,A,d)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,A=1){h.set(C),g=A,v(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(C){g=C,v(h,g)},render:R,addToRenderList:M,dispose:L}}function rR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let f=l,d=!1;function h(D,G,nt,lt,ct){let rt=!1;const k=p(lt,nt,G);f!==k&&(f=k,m(f.object)),rt=S(D,lt,nt,ct),rt&&E(D,lt,nt,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(rt||d)&&(d=!1,A(D,G,nt,lt),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function g(){return o.createVertexArray()}function m(D){return o.bindVertexArray(D)}function _(D){return o.deleteVertexArray(D)}function p(D,G,nt){const lt=nt.wireframe===!0;let ct=s[D.id];ct===void 0&&(ct={},s[D.id]=ct);let rt=ct[G.id];rt===void 0&&(rt={},ct[G.id]=rt);let k=rt[lt];return k===void 0&&(k=y(g()),rt[lt]=k),k}function y(D){const G=[],nt=[],lt=[];for(let ct=0;ct<i;ct++)G[ct]=0,nt[ct]=0,lt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:nt,attributeDivisors:lt,object:D,attributes:{},index:null}}function S(D,G,nt,lt){const ct=f.attributes,rt=G.attributes;let k=0;const ut=nt.getAttributes();for(const Z in ut)if(ut[Z].location>=0){const X=ct[Z];let pt=rt[Z];if(pt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor)),X===void 0||X.attribute!==pt||pt&&X.data!==pt.data)return!0;k++}return f.attributesNum!==k||f.index!==lt}function E(D,G,nt,lt){const ct={},rt=G.attributes;let k=0;const ut=nt.getAttributes();for(const Z in ut)if(ut[Z].location>=0){let X=rt[Z];X===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));const pt={};pt.attribute=X,X&&X.data&&(pt.data=X.data),ct[Z]=pt,k++}f.attributes=ct,f.attributesNum=k,f.index=lt}function R(){const D=f.newAttributes;for(let G=0,nt=D.length;G<nt;G++)D[G]=0}function M(D){v(D,0)}function v(D,G){const nt=f.newAttributes,lt=f.enabledAttributes,ct=f.attributeDivisors;nt[D]=1,lt[D]===0&&(o.enableVertexAttribArray(D),lt[D]=1),ct[D]!==G&&(o.vertexAttribDivisor(D,G),ct[D]=G)}function L(){const D=f.newAttributes,G=f.enabledAttributes;for(let nt=0,lt=G.length;nt<lt;nt++)G[nt]!==D[nt]&&(o.disableVertexAttribArray(nt),G[nt]=0)}function C(D,G,nt,lt,ct,rt,k){k===!0?o.vertexAttribIPointer(D,G,nt,ct,rt):o.vertexAttribPointer(D,G,nt,lt,ct,rt)}function A(D,G,nt,lt){R();const ct=lt.attributes,rt=nt.getAttributes(),k=G.defaultAttributeValues;for(const ut in rt){const Z=rt[ut];if(Z.location>=0){let mt=ct[ut];if(mt===void 0&&(ut==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),ut==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor)),mt!==void 0){const X=mt.normalized,pt=mt.itemSize,bt=e.get(mt);if(bt===void 0)continue;const le=bt.buffer,O=bt.type,ft=bt.bytesPerElement,V=O===o.INT||O===o.UNSIGNED_INT||mt.gpuType===Qp;if(mt.isInterleavedBufferAttribute){const it=mt.data,Tt=it.stride,Lt=mt.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)v(Z.location+Ct,it.meshPerAttribute);D.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,le);for(let Ct=0;Ct<Z.locationSize;Ct++)C(Z.location+Ct,pt/Z.locationSize,O,X,Tt*ft,(Lt+pt/Z.locationSize*Ct)*ft,V)}else{if(mt.isInstancedBufferAttribute){for(let it=0;it<Z.locationSize;it++)v(Z.location+it,mt.meshPerAttribute);D.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let it=0;it<Z.locationSize;it++)M(Z.location+it);o.bindBuffer(o.ARRAY_BUFFER,le);for(let it=0;it<Z.locationSize;it++)C(Z.location+it,pt/Z.locationSize,O,X,pt*ft,pt/Z.locationSize*it*ft,V)}}else if(k!==void 0){const X=k[ut];if(X!==void 0)switch(X.length){case 2:o.vertexAttrib2fv(Z.location,X);break;case 3:o.vertexAttrib3fv(Z.location,X);break;case 4:o.vertexAttrib4fv(Z.location,X);break;default:o.vertexAttrib1fv(Z.location,X)}}}}L()}function I(){Y();for(const D in s){const G=s[D];for(const nt in G){const lt=G[nt];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete G[nt]}delete s[D]}}function B(D){if(s[D.id]===void 0)return;const G=s[D.id];for(const nt in G){const lt=G[nt];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete G[nt]}delete s[D.id]}function F(D){for(const G in s){const nt=s[G];if(nt[D.id]===void 0)continue;const lt=nt[D.id];for(const ct in lt)_(lt[ct].object),delete lt[ct];delete nt[D.id]}}function Y(){U(),d=!0,f!==l&&(f=l,m(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:B,releaseStatesOfProgram:F,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function sR(o,e,i){let s;function l(m){s=m}function f(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),i.update(_,s,p))}function h(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let S=0;for(let E=0;E<p;E++)S+=_[E];i.update(S,s,1)}function g(m,_,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,y,0,p);let E=0;for(let R=0;R<p;R++)E+=_[R]*y[R];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function oR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(F){return!(F!==Li&&s.convert(F)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(F){const Y=F===Tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Ma&&s.convert(F)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ya&&!Y)}function g(F){if(F==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=g(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),C=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:A,vertexTextures:I,maxSamples:B}}function lR(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new Vr,h=new ge,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||l;return l=y,s=p.length,S},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=_(p,y,0)},this.setState=function(p,y,S){const E=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,v=o.get(p);if(!l||E===null||E.length===0||f&&!M)f?_(null):m();else{const L=f?0:s,C=L*4;let A=v.clippingState||null;g.value=A,A=_(E,y,C,S);for(let I=0;I!==C;++I)A[I]=i[I];v.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(p,y,S,E){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=g.value,E!==!0||M===null){const v=S+R*4,L=y.matrixWorldInverse;h.getNormalMatrix(L),(M===null||M.length<v)&&(M=new Float32Array(v));for(let C=0,A=S;C!==R;++C,A+=4)d.copy(p[C]).applyMatrix4(L,h),d.normal.toArray(M,A),M[A+3]=d.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function cR(o){let e=new WeakMap;function i(d,h){return h===dp?d.mapping=ao:h===hp&&(d.mapping=ro),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===dp||h===hp)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const m=new cb(g.height);return m.fromEquirectangularTexture(o,d),e.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const to=4,ex=[.125,.215,.35,.446,.526,.582],qr=20,qh=new yb,nx=new Ye;let Yh=null,Wh=0,Zh=0,Kh=!1;const kr=(1+Math.sqrt(5))/2,$s=1/kr,ix=[new ot(-kr,$s,0),new ot(kr,$s,0),new ot(-$s,0,kr),new ot($s,0,kr),new ot(0,kr,-$s),new ot(0,kr,$s),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],uR=new ot;class ax{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=uR}=f;Yh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ox(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yh,Wh,Zh),this._renderer.xr.enabled=Kh,e.scissorTest=!1,xu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Tl,format:Li,colorSpace:so,depthBuffer:!1},l=rx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rx(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fR(f)),this._blurMaterial=dR(f,e,i)}return l}_compileMaterial(e){const i=new Oi(this._lodPlanes[0],e);this._renderer.compile(i,qh)}_sceneToCubeUV(e,i,s,l,f){const g=new Di(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(nx),p.toneMapping=cr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const R=new ay({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),M=new Oi(new Cl,R);let v=!1;const L=e.background;L?L.isColor&&(R.color.copy(L),e.background=null,v=!0):(R.color.copy(nx),v=!0);for(let C=0;C<6;C++){const A=C%3;A===0?(g.up.set(0,m[C],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+_[C],f.y,f.z)):A===1?(g.up.set(0,0,m[C]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+_[C],f.z)):(g.up.set(0,m[C],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+_[C]));const I=this._cubeSize;xu(l,A*I,C>2?I:0,I,I),p.setRenderTarget(l),v&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=L}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ao||e.mapping===ro;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ox()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sx());const f=l?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;xu(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(d,qh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=ix[(l-f-1)%ix.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",f),this._halfBlur(d,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,d,h){const g=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Oi(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*S):2*Math.PI/(2*qr-1),R=f/E,M=isFinite(f)?1+Math.floor(_*R):qr;M>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${qr}`);const v=[];let L=0;for(let F=0;F<qr;++F){const Y=F/R,U=Math.exp(-Y*Y/2);v.push(U),F===0?L+=U:F<M&&(L+=2*U)}for(let F=0;F<v.length;F++)v[F]=v[F]/L;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=v,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:C}=this;y.dTheta.value=E,y.mipInt.value=C-s;const A=this._sizeLods[l],I=3*A*(l>C-to?l-C+to:0),B=4*(this._cubeSize-A);xu(i,I,B,3*A,2*A),g.setRenderTarget(i),g.render(p,qh)}}function fR(o){const e=[],i=[],s=[];let l=o;const f=o-to+1+ex.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);i.push(h);let g=1/h;d>o-to?g=ex[d-o+to-1]:d===0&&(g=0),s.push(g);const m=1/(h-2),_=-m,p=1+m,y=[_,_,p,_,p,p,_,_,p,p,_,p],S=6,E=6,R=3,M=2,v=1,L=new Float32Array(R*E*S),C=new Float32Array(M*E*S),A=new Float32Array(v*E*S);for(let B=0;B<S;B++){const F=B%3*2/3-1,Y=B>2?0:-1,U=[F,Y,0,F+2/3,Y,0,F+2/3,Y+1,0,F,Y,0,F+2/3,Y+1,0,F,Y+1,0];L.set(U,R*E*B),C.set(y,M*E*B);const D=[B,B,B,B,B,B];A.set(D,v*E*B)}const I=new Jr;I.setAttribute("position",new Ki(L,R)),I.setAttribute("uv",new Ki(C,M)),I.setAttribute("faceIndex",new Ki(A,v)),e.push(I),l>to&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function rx(o,e,i){const s=new Qr(o,e,i);return s.texture.mapping=Pu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function dR(o,e,i){const s=new Float32Array(qr),l=new ot(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:om(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function sx(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function ox(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function hR(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const g=h.mapping,m=g===dp||g===hp,_=g===ao||g===ro;if(m||_){let p=e.get(h);const y=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new ax(o)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new ax(o)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function l(h){let g=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&g++;return g===m}function f(h){const g=h.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function pR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Sl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function mR(o,e,i,s){const l={},f=new WeakMap;function d(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",d),delete l[y.id];const S=f.get(y);S&&(e.remove(S),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(p,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,E=p.attributes.position;let R=0;if(S!==null){const L=S.array;R=S.version;for(let C=0,A=L.length;C<A;C+=3){const I=L[C+0],B=L[C+1],F=L[C+2];y.push(I,B,B,F,F,I)}}else if(E!==void 0){const L=E.array;R=E.version;for(let C=0,A=L.length/3-1;C<A;C+=3){const I=C+0,B=C+1,F=C+2;y.push(I,B,B,F,F,I)}}else return;const M=new(ty(y)?sy:ry)(y,1);M.version=R;const v=f.get(p);v&&e.remove(v),f.set(p,M)}function _(p){const y=f.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:_}}function gR(o,e,i){let s;function l(y){s=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,S){o.drawElements(s,S,f,y*d),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,f,y*d,E),i.update(S,s,E))}function _(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,f,y,0,E);let M=0;for(let v=0;v<E;v++)M+=S[v];i.update(M,s,1)}function p(y,S,E,R){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<y.length;v++)m(y[v]/d,S[v],R[v]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,f,y,0,R,0,E);let v=0;for(let L=0;L<E;L++)v+=S[L]*R[L];i.update(v,s,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function vR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function _R(o,e,i){const s=new WeakMap,l=new tn;function f(d,h,g){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let y=s.get(h);if(y===void 0||y.count!==p){let U=function(){F.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();const S=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let C=0;S===!0&&(C=1),E===!0&&(C=2),R===!0&&(C=3);let A=h.attributes.position.count*C,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const B=new Float32Array(A*I*4*p),F=new ey(B,A,I,p);F.type=ya,F.needsUpdate=!0;const Y=C*4;for(let D=0;D<p;D++){const G=M[D],nt=v[D],lt=L[D],ct=A*I*4*D;for(let rt=0;rt<G.count;rt++){const k=rt*Y;S===!0&&(l.fromBufferAttribute(G,rt),B[ct+k+0]=l.x,B[ct+k+1]=l.y,B[ct+k+2]=l.z,B[ct+k+3]=0),E===!0&&(l.fromBufferAttribute(nt,rt),B[ct+k+4]=l.x,B[ct+k+5]=l.y,B[ct+k+6]=l.z,B[ct+k+7]=0),R===!0&&(l.fromBufferAttribute(lt,rt),B[ct+k+8]=l.x,B[ct+k+9]=l.y,B[ct+k+10]=l.z,B[ct+k+11]=lt.itemSize===4?l.w:1)}}y={count:p,texture:F,size:new He(A,I)},s.set(h,y),h.addEventListener("dispose",U)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];const E=h.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",E),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function xR(o,e,i,s){let l=new WeakMap;function f(g){const m=s.render.frame,_=g.geometry,p=e.get(g,_);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function d(){l=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:d}}const my=new zn,lx=new fy(1,1),gy=new ey,vy=new jT,_y=new ly,cx=[],ux=[],fx=new Float32Array(16),dx=new Float32Array(9),hx=new Float32Array(4);function uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=cx[l];if(f===void 0&&(f=new Float32Array(l),cx[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Fu(o,e){let i=ux[e];i===void 0&&(i=new Int32Array(e),ux[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function yR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function TR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;hx.set(s),o.uniformMatrix2fv(this.addr,!1,hx),xn(i,s)}}function bR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;dx.set(s),o.uniformMatrix3fv(this.addr,!1,dx),xn(i,s)}}function AR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;fx.set(s),o.uniformMatrix4fv(this.addr,!1,fx),xn(i,s)}}function RR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function UR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function OR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function zR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(lx.compareFunction=$x,f=lx):f=my,i.setTexture2D(e||f,l)}function PR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||vy,l)}function IR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||_y,l)}function BR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||gy,l)}function FR(o){switch(o){case 5126:return yR;case 35664:return SR;case 35665:return MR;case 35666:return ER;case 35674:return TR;case 35675:return bR;case 35676:return AR;case 5124:case 35670:return RR;case 35667:case 35671:return CR;case 35668:case 35672:return wR;case 35669:case 35673:return DR;case 5125:return UR;case 36294:return NR;case 36295:return LR;case 36296:return OR;case 35678:case 36198:case 36298:case 36306:case 35682:return zR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return IR;case 36289:case 36303:case 36311:case 36292:return BR}}function HR(o,e){o.uniform1fv(this.addr,e)}function GR(o,e){const i=uo(e,this.size,2);o.uniform2fv(this.addr,i)}function VR(o,e){const i=uo(e,this.size,3);o.uniform3fv(this.addr,i)}function kR(o,e){const i=uo(e,this.size,4);o.uniform4fv(this.addr,i)}function XR(o,e){const i=uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jR(o,e){const i=uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function qR(o,e){const i=uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function YR(o,e){o.uniform1iv(this.addr,e)}function WR(o,e){o.uniform2iv(this.addr,e)}function ZR(o,e){o.uniform3iv(this.addr,e)}function KR(o,e){o.uniform4iv(this.addr,e)}function QR(o,e){o.uniform1uiv(this.addr,e)}function JR(o,e){o.uniform2uiv(this.addr,e)}function $R(o,e){o.uniform3uiv(this.addr,e)}function tC(o,e){o.uniform4uiv(this.addr,e)}function eC(o,e,i){const s=this.cache,l=e.length,f=Fu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||my,f[d])}function nC(o,e,i){const s=this.cache,l=e.length,f=Fu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||vy,f[d])}function iC(o,e,i){const s=this.cache,l=e.length,f=Fu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||_y,f[d])}function aC(o,e,i){const s=this.cache,l=e.length,f=Fu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||gy,f[d])}function rC(o){switch(o){case 5126:return HR;case 35664:return GR;case 35665:return VR;case 35666:return kR;case 35674:return XR;case 35675:return jR;case 35676:return qR;case 5124:case 35670:return YR;case 35667:case 35671:return WR;case 35668:case 35672:return ZR;case 35669:case 35673:return KR;case 5125:return QR;case 36294:return JR;case 36295:return $R;case 36296:return tC;case 35678:case 36198:case 36298:case 36306:case 35682:return eC;case 35679:case 36299:case 36307:return nC;case 35680:case 36300:case 36308:case 36293:return iC;case 36289:case 36303:case 36311:case 36292:return aC}}class sC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=FR(i.type)}}class oC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=rC(i.type)}}class lC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function px(o,e){o.seq.push(e),o.map[e.id]=e}function cC(o,e,i){const s=o.name,l=s.length;for(Qh.lastIndex=0;;){const f=Qh.exec(s),d=Qh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===l){px(i,m===void 0?new sC(h,o,e):new oC(h,o,e));break}else{let p=i.map[h];p===void 0&&(p=new lC(h),px(i,p)),i=p}}}class bu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);cC(f,d,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function mx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const uC=37297;let fC=0;function dC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const gx=new ge;function hC(o){Oe._getMatrix(gx,Oe.workingColorSpace,o);const e=`mat3( ${gx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Uu:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function vx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+dC(o.getShaderSource(e),h)}else return f}function pC(o,e){const i=hC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function mC(o,e){let i;switch(e){case _T:i="Linear";break;case xT:i="Reinhard";break;case yT:i="Cineon";break;case ST:i="ACESFilmic";break;case ET:i="AgX";break;case TT:i="Neutral";break;case MT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yu=new ot;function gC(){Oe.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),i=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function _C(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function xC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function cl(o){return o!==""}function _x(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(yC,MC)}const SC=new Map;function MC(o,e){let i=_e[e];if(i===void 0){const s=SC.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Xp(i)}const EC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yx(o){return o.replace(EC,TC)}function TC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Sx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function bC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===kx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===QE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function AC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case ro:e="ENVMAP_TYPE_CUBE";break;case Pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===ro&&(e="ENVMAP_MODE_REFRACTION"),e}function CC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xx:e="ENVMAP_BLENDING_MULTIPLY";break;case gT:e="ENVMAP_BLENDING_MIX";break;case vT:e="ENVMAP_BLENDING_ADD";break}return e}function wC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function DC(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=bC(i),m=AC(i),_=RC(i),p=CC(i),y=wC(i),S=vC(i),E=_C(f),R=l.createProgram();let M,v,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cl).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cl).join(`
`),v.length>0&&(v+=`
`)):(M=[Sx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),v=[Sx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cr?"#define TONE_MAPPING":"",i.toneMapping!==cr?_e.tonemapping_pars_fragment:"",i.toneMapping!==cr?mC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,pC("linearToOutputTexel",i.outputColorSpace),gC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(cl).join(`
`)),d=Xp(d),d=_x(d,i),d=xx(d,i),h=Xp(h),h=_x(h,i),h=xx(h,i),d=yx(d),h=yx(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",i.glslVersion===P_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===P_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const C=L+M+d,A=L+v+h,I=mx(l,l.VERTEX_SHADER,C),B=mx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,I),l.attachShader(R,B),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function F(G){if(o.debug.checkShaderErrors){const nt=l.getProgramInfoLog(R)||"",lt=l.getShaderInfoLog(I)||"",ct=l.getShaderInfoLog(B)||"",rt=nt.trim(),k=lt.trim(),ut=ct.trim();let Z=!0,mt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,I,B);else{const X=vx(l,I,"vertex"),pt=vx(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+rt+`
`+X+`
`+pt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(k===""||ut==="")&&(mt=!1);mt&&(G.diagnostics={runnable:Z,programLog:rt,vertexShader:{log:k,prefix:M},fragmentShader:{log:ut,prefix:v}})}l.deleteShader(I),l.deleteShader(B),Y=new bu(l,R),U=xC(l,R)}let Y;this.getUniforms=function(){return Y===void 0&&F(this),Y};let U;this.getAttributes=function(){return U===void 0&&F(this),U};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(R,uC)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=fC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=I,this.fragmentShader=B,this}let UC=0;class NC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new LC(e),i.set(e,s)),s}}class LC{constructor(e){this.id=UC++,this.code=e,this.usedTimes=0}}function OC(o,e,i,s,l,f,d){const h=new ny,g=new NC,m=new Set,_=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,D,G,nt,lt){const ct=nt.fog,rt=lt.geometry,k=U.isMeshStandardMaterial?nt.environment:null,ut=(U.isMeshStandardMaterial?i:e).get(U.envMap||k),Z=ut&&ut.mapping===Pu?ut.image.height:null,mt=E[U.type];U.precision!==null&&(S=l.getMaxPrecision(U.precision),S!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",S,"instead."));const X=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pt=X!==void 0?X.length:0;let bt=0;rt.morphAttributes.position!==void 0&&(bt=1),rt.morphAttributes.normal!==void 0&&(bt=2),rt.morphAttributes.color!==void 0&&(bt=3);let le,O,ft,V;if(mt){const be=Yi[mt];le=be.vertexShader,O=be.fragmentShader}else le=U.vertexShader,O=U.fragmentShader,g.update(U),ft=g.getVertexShaderID(U),V=g.getFragmentShaderID(U);const it=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Lt=lt.isInstancedMesh===!0,Ct=lt.isBatchedMesh===!0,St=!!U.map,jt=!!U.matcap,H=!!ut,De=!!U.aoMap,ee=!!U.lightMap,$t=!!U.bumpMap,zt=!!U.normalMap,re=!!U.displacementMap,Mt=!!U.emissiveMap,Gt=!!U.metalnessMap,ue=!!U.roughnessMap,Se=U.anisotropy>0,N=U.clearcoat>0,T=U.dispersion>0,$=U.iridescence>0,gt=U.sheen>0,Et=U.transmission>0,vt=Se&&!!U.anisotropyMap,qt=N&&!!U.clearcoatMap,Ut=N&&!!U.clearcoatNormalMap,kt=N&&!!U.clearcoatRoughnessMap,Yt=$&&!!U.iridescenceMap,At=$&&!!U.iridescenceThicknessMap,It=gt&&!!U.sheenColorMap,oe=gt&&!!U.sheenRoughnessMap,te=!!U.specularMap,Bt=!!U.specularColorMap,he=!!U.specularIntensityMap,q=Et&&!!U.transmissionMap,Dt=Et&&!!U.thicknessMap,Ot=!!U.gradientMap,Wt=!!U.alphaMap,Rt=U.alphaTest>0,yt=!!U.alphaHash,Qt=!!U.extensions;let de=cr;U.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(de=o.toneMapping);const Xe={shaderID:mt,shaderType:U.type,shaderName:U.name,vertexShader:le,fragmentShader:O,defines:U.defines,customVertexShaderID:ft,customFragmentShaderID:V,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&lt._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&lt.instanceColor!==null,instancingMorph:Lt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:it===null?o.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:so,alphaToCoverage:!!U.alphaToCoverage,map:St,matcap:jt,envMap:H,envMapMode:H&&ut.mapping,envMapCubeUVHeight:Z,aoMap:De,lightMap:ee,bumpMap:$t,normalMap:zt,displacementMap:y&&re,emissiveMap:Mt,normalMapObjectSpace:zt&&U.normalMapType===wT,normalMapTangentSpace:zt&&U.normalMapType===CT,metalnessMap:Gt,roughnessMap:ue,anisotropy:Se,anisotropyMap:vt,clearcoat:N,clearcoatMap:qt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:kt,dispersion:T,iridescence:$,iridescenceMap:Yt,iridescenceThicknessMap:At,sheen:gt,sheenColorMap:It,sheenRoughnessMap:oe,specularMap:te,specularColorMap:Bt,specularIntensityMap:he,transmission:Et,transmissionMap:q,thicknessMap:Dt,gradientMap:Ot,opaque:U.transparent===!1&&U.blending===eo&&U.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Rt,alphaHash:yt,combine:U.combine,mapUv:St&&R(U.map.channel),aoMapUv:De&&R(U.aoMap.channel),lightMapUv:ee&&R(U.lightMap.channel),bumpMapUv:$t&&R(U.bumpMap.channel),normalMapUv:zt&&R(U.normalMap.channel),displacementMapUv:re&&R(U.displacementMap.channel),emissiveMapUv:Mt&&R(U.emissiveMap.channel),metalnessMapUv:Gt&&R(U.metalnessMap.channel),roughnessMapUv:ue&&R(U.roughnessMap.channel),anisotropyMapUv:vt&&R(U.anisotropyMap.channel),clearcoatMapUv:qt&&R(U.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&R(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&R(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&R(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&R(U.iridescenceThicknessMap.channel),sheenColorMapUv:It&&R(U.sheenColorMap.channel),sheenRoughnessMapUv:oe&&R(U.sheenRoughnessMap.channel),specularMapUv:te&&R(U.specularMap.channel),specularColorMapUv:Bt&&R(U.specularColorMap.channel),specularIntensityMapUv:he&&R(U.specularIntensityMap.channel),transmissionMapUv:q&&R(U.transmissionMap.channel),thicknessMapUv:Dt&&R(U.thicknessMap.channel),alphaMapUv:Wt&&R(U.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(zt||Se),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!rt.attributes.uv&&(St||Wt),fog:!!ct,useFog:U.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:lt.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:de,decodeVideoTexture:St&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===qe,decodeVideoTextureEmissive:Mt&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===qe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Wi,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:Qt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&U.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return Xe.vertexUv1s=m.has(1),Xe.vertexUv2s=m.has(2),Xe.vertexUv3s=m.has(3),m.clear(),Xe}function v(U){const D=[];if(U.shaderID?D.push(U.shaderID):(D.push(U.customVertexShaderID),D.push(U.customFragmentShaderID)),U.defines!==void 0)for(const G in U.defines)D.push(G),D.push(U.defines[G]);return U.isRawShaderMaterial===!1&&(L(D,U),C(D,U),D.push(o.outputColorSpace)),D.push(U.customProgramCacheKey),D.join()}function L(U,D){U.push(D.precision),U.push(D.outputColorSpace),U.push(D.envMapMode),U.push(D.envMapCubeUVHeight),U.push(D.mapUv),U.push(D.alphaMapUv),U.push(D.lightMapUv),U.push(D.aoMapUv),U.push(D.bumpMapUv),U.push(D.normalMapUv),U.push(D.displacementMapUv),U.push(D.emissiveMapUv),U.push(D.metalnessMapUv),U.push(D.roughnessMapUv),U.push(D.anisotropyMapUv),U.push(D.clearcoatMapUv),U.push(D.clearcoatNormalMapUv),U.push(D.clearcoatRoughnessMapUv),U.push(D.iridescenceMapUv),U.push(D.iridescenceThicknessMapUv),U.push(D.sheenColorMapUv),U.push(D.sheenRoughnessMapUv),U.push(D.specularMapUv),U.push(D.specularColorMapUv),U.push(D.specularIntensityMapUv),U.push(D.transmissionMapUv),U.push(D.thicknessMapUv),U.push(D.combine),U.push(D.fogExp2),U.push(D.sizeAttenuation),U.push(D.morphTargetsCount),U.push(D.morphAttributeCount),U.push(D.numDirLights),U.push(D.numPointLights),U.push(D.numSpotLights),U.push(D.numSpotLightMaps),U.push(D.numHemiLights),U.push(D.numRectAreaLights),U.push(D.numDirLightShadows),U.push(D.numPointLightShadows),U.push(D.numSpotLightShadows),U.push(D.numSpotLightShadowsWithMaps),U.push(D.numLightProbes),U.push(D.shadowMapType),U.push(D.toneMapping),U.push(D.numClippingPlanes),U.push(D.numClipIntersection),U.push(D.depthPacking)}function C(U,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),D.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),U.push(h.mask)}function A(U){const D=E[U.type];let G;if(D){const nt=Yi[D];G=rb.clone(nt.uniforms)}else G=U.uniforms;return G}function I(U,D){let G;for(let nt=0,lt=_.length;nt<lt;nt++){const ct=_[nt];if(ct.cacheKey===D){G=ct,++G.usedTimes;break}}return G===void 0&&(G=new DC(o,D,U,f),_.push(G)),G}function B(U){if(--U.usedTimes===0){const D=_.indexOf(U);_[D]=_[_.length-1],_.pop(),U.destroy()}}function F(U){g.remove(U)}function Y(){g.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:A,acquireProgram:I,releaseProgram:B,releaseShaderCache:F,programs:_,dispose:Y}}function zC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function PC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Mx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ex(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(p,y,S,E,R,M){let v=o[e];return v===void 0?(v={id:p.id,object:p,geometry:y,material:S,groupOrder:E,renderOrder:p.renderOrder,z:R,group:M},o[e]=v):(v.id=p.id,v.object=p,v.geometry=y,v.material=S,v.groupOrder=E,v.renderOrder=p.renderOrder,v.z=R,v.group=M),e++,v}function h(p,y,S,E,R,M){const v=d(p,y,S,E,R,M);S.transmission>0?s.push(v):S.transparent===!0?l.push(v):i.push(v)}function g(p,y,S,E,R,M){const v=d(p,y,S,E,R,M);S.transmission>0?s.unshift(v):S.transparent===!0?l.unshift(v):i.unshift(v)}function m(p,y){i.length>1&&i.sort(p||PC),s.length>1&&s.sort(y||Mx),l.length>1&&l.sort(y||Mx)}function _(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:g,finish:_,sort:m}}function IC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new Ex,o.set(s,[d])):l>=f.length?(d=new Ex,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function BC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ot,color:new Ye};break;case"SpotLight":i={position:new ot,direction:new ot,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function FC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let HC=0;function GC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function VC(o){const e=new BC,i=FC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ot);const l=new ot,f=new vn,d=new vn;function h(m){let _=0,p=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,E=0,R=0,M=0,v=0,L=0,C=0,A=0,I=0,B=0,F=0;m.sort(GC);for(let U=0,D=m.length;U<D;U++){const G=m[U],nt=G.color,lt=G.intensity,ct=G.distance,rt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=nt.r*lt,p+=nt.g*lt,y+=nt.b*lt;else if(G.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(G.sh.coefficients[k],lt);F++}else if(G.isDirectionalLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=rt,s.directionalShadowMatrix[S]=G.shadow.matrix,L++}s.directional[S]=k,S++}else if(G.isSpotLight){const k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(nt).multiplyScalar(lt),k.distance=ct,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,s.spot[R]=k;const ut=G.shadow;if(G.map&&(s.spotLightMap[I]=G.map,I++,ut.updateMatrices(G),G.castShadow&&B++),s.spotLightMatrix[R]=ut.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,s.spotShadow[R]=Z,s.spotShadowMap[R]=rt,A++}R++}else if(G.isRectAreaLight){const k=e.get(G);k.color.copy(nt).multiplyScalar(lt),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=k,M++}else if(G.isPointLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){const ut=G.shadow,Z=i.get(G);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,Z.shadowCameraNear=ut.camera.near,Z.shadowCameraFar=ut.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=rt,s.pointShadowMatrix[E]=G.shadow.matrix,C++}s.point[E]=k,E++}else if(G.isHemisphereLight){const k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(lt),k.groundColor.copy(G.groundColor).multiplyScalar(lt),s.hemi[v]=k,v++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=y;const Y=s.hash;(Y.directionalLength!==S||Y.pointLength!==E||Y.spotLength!==R||Y.rectAreaLength!==M||Y.hemiLength!==v||Y.numDirectionalShadows!==L||Y.numPointShadows!==C||Y.numSpotShadows!==A||Y.numSpotMaps!==I||Y.numLightProbes!==F)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=E,s.hemi.length=v,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+I-B,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=F,Y.directionalLength=S,Y.pointLength=E,Y.spotLength=R,Y.rectAreaLength=M,Y.hemiLength=v,Y.numDirectionalShadows=L,Y.numPointShadows=C,Y.numSpotShadows=A,Y.numSpotMaps=I,Y.numLightProbes=F,s.version=HC++)}function g(m,_){let p=0,y=0,S=0,E=0,R=0;const M=_.matrixWorldInverse;for(let v=0,L=m.length;v<L;v++){const C=m[v];if(C.isDirectionalLight){const A=s.directional[p];A.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),p++}else if(C.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),S++}else if(C.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),d.identity(),f.copy(C.matrixWorld),f.premultiply(M),d.extractRotation(f),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),E++}else if(C.isPointLight){const A=s.point[y];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(M),y++}else if(C.isHemisphereLight){const A=s.hemi[R];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:h,setupView:g,state:s}}function Tx(o){const e=new VC(o),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function d(_){s.push(_)}function h(){e.setup(i)}function g(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function kC(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new Tx(o),e.set(l,[h])):f>=d.length?(h=new Tx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const XC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jC=`uniform sampler2D shadow_pass;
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
}`;function qC(o,e,i){let s=new uy;const l=new He,f=new He,d=new tn,h=new mb({depthPacking:RT}),g=new gb,m={},_=i.maxTextureSize,p={[ur]:Wn,[Wn]:ur,[Wi]:Wi},y=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:XC,fragmentShader:jC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new Jr;E.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Oi(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kx;let v=this.type;this.render=function(B,F,Y){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const U=o.getRenderTarget(),D=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(lr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const lt=v!==xa&&this.type===xa,ct=v===xa&&this.type!==xa;for(let rt=0,k=B.length;rt<k;rt++){const ut=B[rt],Z=ut.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const mt=Z.getFrameExtents();if(l.multiply(mt),f.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/mt.x),l.x=f.x*mt.x,Z.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/mt.y),l.y=f.y*mt.y,Z.mapSize.y=f.y)),Z.map===null||lt===!0||ct===!0){const pt=this.type!==xa?{minFilter:si,magFilter:si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qr(l.x,l.y,pt),Z.map.texture.name=ut.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const X=Z.getViewportCount();for(let pt=0;pt<X;pt++){const bt=Z.getViewport(pt);d.set(f.x*bt.x,f.y*bt.y,f.x*bt.z,f.y*bt.w),nt.viewport(d),Z.updateMatrices(ut,pt),s=Z.getFrustum(),A(F,Y,Z.camera,ut,this.type)}Z.isPointLightShadow!==!0&&this.type===xa&&L(Z,Y),Z.needsUpdate=!1}v=this.type,M.needsUpdate=!1,o.setRenderTarget(U,D,G)};function L(B,F){const Y=e.update(R);y.defines.VSM_SAMPLES!==B.blurSamples&&(y.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Qr(l.x,l.y)),y.uniforms.shadow_pass.value=B.map.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(F,null,Y,y,R,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(F,null,Y,S,R,null)}function C(B,F,Y,U){let D=null;const G=Y.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(G!==void 0)D=G;else if(D=Y.isPointLight===!0?g:h,o.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const nt=D.uuid,lt=F.uuid;let ct=m[nt];ct===void 0&&(ct={},m[nt]=ct);let rt=ct[lt];rt===void 0&&(rt=D.clone(),ct[lt]=rt,F.addEventListener("dispose",I)),D=rt}if(D.visible=F.visible,D.wireframe=F.wireframe,U===xa?D.side=F.shadowSide!==null?F.shadowSide:F.side:D.side=F.shadowSide!==null?F.shadowSide:p[F.side],D.alphaMap=F.alphaMap,D.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,D.map=F.map,D.clipShadows=F.clipShadows,D.clippingPlanes=F.clippingPlanes,D.clipIntersection=F.clipIntersection,D.displacementMap=F.displacementMap,D.displacementScale=F.displacementScale,D.displacementBias=F.displacementBias,D.wireframeLinewidth=F.wireframeLinewidth,D.linewidth=F.linewidth,Y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const nt=o.properties.get(D);nt.light=Y}return D}function A(B,F,Y,U,D){if(B.visible===!1)return;if(B.layers.test(F.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&D===xa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,B.matrixWorld);const lt=e.update(B),ct=B.material;if(Array.isArray(ct)){const rt=lt.groups;for(let k=0,ut=rt.length;k<ut;k++){const Z=rt[k],mt=ct[Z.materialIndex];if(mt&&mt.visible){const X=C(B,mt,U,D);B.onBeforeShadow(o,B,F,Y,lt,X,Z),o.renderBufferDirect(Y,null,lt,X,B,Z),B.onAfterShadow(o,B,F,Y,lt,X,Z)}}}else if(ct.visible){const rt=C(B,ct,U,D);B.onBeforeShadow(o,B,F,Y,lt,rt,null),o.renderBufferDirect(Y,null,lt,rt,B,null),B.onAfterShadow(o,B,F,Y,lt,rt,null)}}const nt=B.children;for(let lt=0,ct=nt.length;lt<ct;lt++)A(nt[lt],F,Y,U,D)}function I(B){B.target.removeEventListener("dispose",I);for(const Y in m){const U=m[Y],D=B.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}const YC={[rp]:sp,[op]:up,[lp]:fp,[io]:cp,[sp]:rp,[up]:op,[fp]:lp,[cp]:io};function WC(o,e){function i(){let q=!1;const Dt=new tn;let Ot=null;const Wt=new tn(0,0,0,0);return{setMask:function(Rt){Ot!==Rt&&!q&&(o.colorMask(Rt,Rt,Rt,Rt),Ot=Rt)},setLocked:function(Rt){q=Rt},setClear:function(Rt,yt,Qt,de,Xe){Xe===!0&&(Rt*=de,yt*=de,Qt*=de),Dt.set(Rt,yt,Qt,de),Wt.equals(Dt)===!1&&(o.clearColor(Rt,yt,Qt,de),Wt.copy(Dt))},reset:function(){q=!1,Ot=null,Wt.set(-1,0,0,0)}}}function s(){let q=!1,Dt=!1,Ot=null,Wt=null,Rt=null;return{setReversed:function(yt){if(Dt!==yt){const Qt=e.get("EXT_clip_control");yt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Dt=yt;const de=Rt;Rt=null,this.setClear(de)}},getReversed:function(){return Dt},setTest:function(yt){yt?it(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(yt){Ot!==yt&&!q&&(o.depthMask(yt),Ot=yt)},setFunc:function(yt){if(Dt&&(yt=YC[yt]),Wt!==yt){switch(yt){case rp:o.depthFunc(o.NEVER);break;case sp:o.depthFunc(o.ALWAYS);break;case op:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case lp:o.depthFunc(o.EQUAL);break;case cp:o.depthFunc(o.GEQUAL);break;case up:o.depthFunc(o.GREATER);break;case fp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Wt=yt}},setLocked:function(yt){q=yt},setClear:function(yt){Rt!==yt&&(Dt&&(yt=1-yt),o.clearDepth(yt),Rt=yt)},reset:function(){q=!1,Ot=null,Wt=null,Rt=null,Dt=!1}}}function l(){let q=!1,Dt=null,Ot=null,Wt=null,Rt=null,yt=null,Qt=null,de=null,Xe=null;return{setTest:function(be){q||(be?it(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(be){Dt!==be&&!q&&(o.stencilMask(be),Dt=be)},setFunc:function(be,en,pn){(Ot!==be||Wt!==en||Rt!==pn)&&(o.stencilFunc(be,en,pn),Ot=be,Wt=en,Rt=pn)},setOp:function(be,en,pn){(yt!==be||Qt!==en||de!==pn)&&(o.stencilOp(be,en,pn),yt=be,Qt=en,de=pn)},setLocked:function(be){q=be},setClear:function(be){Xe!==be&&(o.clearStencil(be),Xe=be)},reset:function(){q=!1,Dt=null,Ot=null,Wt=null,Rt=null,yt=null,Qt=null,de=null,Xe=null}}}const f=new i,d=new s,h=new l,g=new WeakMap,m=new WeakMap;let _={},p={},y=new WeakMap,S=[],E=null,R=!1,M=null,v=null,L=null,C=null,A=null,I=null,B=null,F=new Ye(0,0,0),Y=0,U=!1,D=null,G=null,nt=null,lt=null,ct=null;const rt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ut=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=ut>=1):Z.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=ut>=2);let mt=null,X={};const pt=o.getParameter(o.SCISSOR_BOX),bt=o.getParameter(o.VIEWPORT),le=new tn().fromArray(pt),O=new tn().fromArray(bt);function ft(q,Dt,Ot,Wt){const Rt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(q,yt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<Ot;Qt++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Dt,0,o.RGBA,1,1,Wt,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(Dt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return yt}const V={};V[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),V[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),V[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),it(o.DEPTH_TEST),d.setFunc(io),$t(!1),zt(D_),it(o.CULL_FACE),De(lr);function it(q){_[q]!==!0&&(o.enable(q),_[q]=!0)}function Tt(q){_[q]!==!1&&(o.disable(q),_[q]=!1)}function Lt(q,Dt){return p[q]!==Dt?(o.bindFramebuffer(q,Dt),p[q]=Dt,q===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Dt),q===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Ct(q,Dt){let Ot=S,Wt=!1;if(q){Ot=y.get(Dt),Ot===void 0&&(Ot=[],y.set(Dt,Ot));const Rt=q.textures;if(Ot.length!==Rt.length||Ot[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Qt=Rt.length;yt<Qt;yt++)Ot[yt]=o.COLOR_ATTACHMENT0+yt;Ot.length=Rt.length,Wt=!0}}else Ot[0]!==o.BACK&&(Ot[0]=o.BACK,Wt=!0);Wt&&o.drawBuffers(Ot)}function St(q){return E!==q?(o.useProgram(q),E=q,!0):!1}const jt={[jr]:o.FUNC_ADD,[$E]:o.FUNC_SUBTRACT,[tT]:o.FUNC_REVERSE_SUBTRACT};jt[eT]=o.MIN,jt[nT]=o.MAX;const H={[iT]:o.ZERO,[aT]:o.ONE,[rT]:o.SRC_COLOR,[ip]:o.SRC_ALPHA,[fT]:o.SRC_ALPHA_SATURATE,[cT]:o.DST_COLOR,[oT]:o.DST_ALPHA,[sT]:o.ONE_MINUS_SRC_COLOR,[ap]:o.ONE_MINUS_SRC_ALPHA,[uT]:o.ONE_MINUS_DST_COLOR,[lT]:o.ONE_MINUS_DST_ALPHA,[dT]:o.CONSTANT_COLOR,[hT]:o.ONE_MINUS_CONSTANT_COLOR,[pT]:o.CONSTANT_ALPHA,[mT]:o.ONE_MINUS_CONSTANT_ALPHA};function De(q,Dt,Ot,Wt,Rt,yt,Qt,de,Xe,be){if(q===lr){R===!0&&(Tt(o.BLEND),R=!1);return}if(R===!1&&(it(o.BLEND),R=!0),q!==JE){if(q!==M||be!==U){if((v!==jr||A!==jr)&&(o.blendEquation(o.FUNC_ADD),v=jr,A=jr),be)switch(q){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFunc(o.ONE,o.ONE);break;case N_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case L_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case N_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case L_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}L=null,C=null,I=null,B=null,F.set(0,0,0),Y=0,M=q,U=be}return}Rt=Rt||Dt,yt=yt||Ot,Qt=Qt||Wt,(Dt!==v||Rt!==A)&&(o.blendEquationSeparate(jt[Dt],jt[Rt]),v=Dt,A=Rt),(Ot!==L||Wt!==C||yt!==I||Qt!==B)&&(o.blendFuncSeparate(H[Ot],H[Wt],H[yt],H[Qt]),L=Ot,C=Wt,I=yt,B=Qt),(de.equals(F)===!1||Xe!==Y)&&(o.blendColor(de.r,de.g,de.b,Xe),F.copy(de),Y=Xe),M=q,U=!1}function ee(q,Dt){q.side===Wi?Tt(o.CULL_FACE):it(o.CULL_FACE);let Ot=q.side===Wn;Dt&&(Ot=!Ot),$t(Ot),q.blending===eo&&q.transparent===!1?De(lr):De(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),f.setMask(q.colorWrite);const Wt=q.stencilWrite;h.setTest(Wt),Wt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Mt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?it(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(q){D!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),D=q)}function zt(q){q!==ZE?(it(o.CULL_FACE),q!==G&&(q===D_?o.cullFace(o.BACK):q===KE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),G=q}function re(q){q!==nt&&(k&&o.lineWidth(q),nt=q)}function Mt(q,Dt,Ot){q?(it(o.POLYGON_OFFSET_FILL),(lt!==Dt||ct!==Ot)&&(o.polygonOffset(Dt,Ot),lt=Dt,ct=Ot)):Tt(o.POLYGON_OFFSET_FILL)}function Gt(q){q?it(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function ue(q){q===void 0&&(q=o.TEXTURE0+rt-1),mt!==q&&(o.activeTexture(q),mt=q)}function Se(q,Dt,Ot){Ot===void 0&&(mt===null?Ot=o.TEXTURE0+rt-1:Ot=mt);let Wt=X[Ot];Wt===void 0&&(Wt={type:void 0,texture:void 0},X[Ot]=Wt),(Wt.type!==q||Wt.texture!==Dt)&&(mt!==Ot&&(o.activeTexture(Ot),mt=Ot),o.bindTexture(q,Dt||V[q]),Wt.type=q,Wt.texture=Dt)}function N(){const q=X[mt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Yt(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(q){le.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),le.copy(q))}function oe(q){O.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),O.copy(q))}function te(q,Dt){let Ot=m.get(Dt);Ot===void 0&&(Ot=new WeakMap,m.set(Dt,Ot));let Wt=Ot.get(q);Wt===void 0&&(Wt=o.getUniformBlockIndex(Dt,q.name),Ot.set(q,Wt))}function Bt(q,Dt){const Wt=m.get(Dt).get(q);g.get(Dt)!==Wt&&(o.uniformBlockBinding(Dt,Wt,q.__bindingPointIndex),g.set(Dt,Wt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},mt=null,X={},p={},y=new WeakMap,S=[],E=null,R=!1,M=null,v=null,L=null,C=null,A=null,I=null,B=null,F=new Ye(0,0,0),Y=0,U=!1,D=null,G=null,nt=null,lt=null,ct=null,le.set(0,0,o.canvas.width,o.canvas.height),O.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:it,disable:Tt,bindFramebuffer:Lt,drawBuffers:Ct,useProgram:St,setBlending:De,setMaterial:ee,setFlipSided:$t,setCullFace:zt,setLineWidth:re,setPolygonOffset:Mt,setScissorTest:Gt,activeTexture:ue,bindTexture:Se,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:Yt,texImage3D:At,updateUBOMapping:te,uniformBlockBinding:Bt,texStorage2D:Ut,texStorage3D:kt,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:vt,compressedTexSubImage3D:qt,scissor:It,viewport:oe,reset:he}}function ZC(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,_=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return S?new OffscreenCanvas(N,T):yl("canvas")}function R(N,T,$){let gt=1;const Et=Se(N);if((Et.width>$||Et.height>$)&&(gt=$/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const vt=Math.floor(gt*Et.width),qt=Math.floor(gt*Et.height);p===void 0&&(p=E(vt,qt));const Ut=T?E(vt,qt):p;return Ut.width=vt,Ut.height=qt,Ut.getContext("2d").drawImage(N,0,0,vt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+vt+"x"+qt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),N;return N}function M(N){return N.generateMipmaps}function v(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function C(N,T,$,gt,Et=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt=T;if(T===o.RED&&($===o.FLOAT&&(vt=o.R32F),$===o.HALF_FLOAT&&(vt=o.R16F),$===o.UNSIGNED_BYTE&&(vt=o.R8)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(vt=o.R8UI),$===o.UNSIGNED_SHORT&&(vt=o.R16UI),$===o.UNSIGNED_INT&&(vt=o.R32UI),$===o.BYTE&&(vt=o.R8I),$===o.SHORT&&(vt=o.R16I),$===o.INT&&(vt=o.R32I)),T===o.RG&&($===o.FLOAT&&(vt=o.RG32F),$===o.HALF_FLOAT&&(vt=o.RG16F),$===o.UNSIGNED_BYTE&&(vt=o.RG8)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(vt=o.RG8UI),$===o.UNSIGNED_SHORT&&(vt=o.RG16UI),$===o.UNSIGNED_INT&&(vt=o.RG32UI),$===o.BYTE&&(vt=o.RG8I),$===o.SHORT&&(vt=o.RG16I),$===o.INT&&(vt=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),$===o.UNSIGNED_INT&&(vt=o.RGB32UI),$===o.BYTE&&(vt=o.RGB8I),$===o.SHORT&&(vt=o.RGB16I),$===o.INT&&(vt=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),$===o.UNSIGNED_INT&&(vt=o.RGBA32UI),$===o.BYTE&&(vt=o.RGBA8I),$===o.SHORT&&(vt=o.RGBA16I),$===o.INT&&(vt=o.RGBA32I)),T===o.RGB&&($===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(vt=o.R11F_G11F_B10F)),T===o.RGBA){const qt=Et?Uu:Oe.getTransfer(gt);$===o.FLOAT&&(vt=o.RGBA32F),$===o.HALF_FLOAT&&(vt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(vt=qt===qe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function A(N,T){let $;return N?T===null||T===Kr||T===vl?$=o.DEPTH24_STENCIL8:T===ya?$=o.DEPTH32F_STENCIL8:T===gl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kr||T===vl?$=o.DEPTH_COMPONENT24:T===ya?$=o.DEPTH_COMPONENT32F:T===gl&&($=o.DEPTH_COMPONENT16),$}function I(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==Ni?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function B(N){const T=N.target;T.removeEventListener("dispose",B),Y(T),T.isVideoTexture&&_.delete(T)}function F(N){const T=N.target;T.removeEventListener("dispose",F),D(T)}function Y(N){const T=s.get(N);if(T.__webglInit===void 0)return;const $=N.source,gt=y.get($);if(gt){const Et=gt[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&U(N),Object.keys(gt).length===0&&y.delete($)}s.remove(N)}function U(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const $=N.source,gt=y.get($);delete gt[T.__cacheKey],d.memory.textures--}function D(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Et=0;Et<T.__webglFramebuffer[gt].length;Et++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Et]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=N.textures;for(let gt=0,Et=$.length;gt<Et;gt++){const vt=s.get($[gt]);vt.__webglTexture&&(o.deleteTexture(vt.__webglTexture),d.memory.textures--),s.remove($[gt])}s.remove(N)}let G=0;function nt(){G=0}function lt(){const N=G;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),G+=1,N}function ct(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function rt(N,T){const $=s.get(N);if(N.isVideoTexture&&Gt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V($,N,T);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function k(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){V($,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function ut(N,T){const $=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){V($,N,T);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const $=s.get(N);if(N.version>0&&$.__version!==N.version){it($,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const mt={[ml]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[pp]:o.MIRRORED_REPEAT},X={[si]:o.NEAREST,[bT]:o.NEAREST_MIPMAP_NEAREST,[$c]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[yh]:o.LINEAR_MIPMAP_NEAREST,[Wr]:o.LINEAR_MIPMAP_LINEAR},pt={[DT]:o.NEVER,[PT]:o.ALWAYS,[UT]:o.LESS,[$x]:o.LEQUAL,[NT]:o.EQUAL,[zT]:o.GEQUAL,[LT]:o.GREATER,[OT]:o.NOTEQUAL};function bt(N,T){if(T.type===ya&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ni||T.magFilter===yh||T.magFilter===$c||T.magFilter===Wr||T.minFilter===Ni||T.minFilter===yh||T.minFilter===$c||T.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,mt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,mt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,mt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,X[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==$c&&T.minFilter!==Wr||T.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function le(N,T){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B));const gt=T.source;let Et=y.get(gt);Et===void 0&&(Et={},y.set(gt,Et));const vt=ct(T);if(vt!==N.__cacheKey){Et[vt]===void 0&&(Et[vt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Et[vt].usedTimes++;const qt=Et[N.__cacheKey];qt!==void 0&&(Et[N.__cacheKey].usedTimes--,qt.usedTimes===0&&U(T)),N.__cacheKey=vt,N.__webglTexture=Et[vt].texture}return $}function O(N,T,$){return Math.floor(Math.floor(N/$)/T)}function ft(N,T,$,gt){const vt=N.updateRanges;if(vt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,$,gt,T.data);else{vt.sort((At,It)=>At.start-It.start);let qt=0;for(let At=1;At<vt.length;At++){const It=vt[qt],oe=vt[At],te=It.start+It.count,Bt=O(oe.start,T.width,4),he=O(It.start,T.width,4);oe.start<=te+1&&Bt===he&&O(oe.start+oe.count-1,T.width,4)===Bt?It.count=Math.max(It.count,oe.start+oe.count-It.start):(++qt,vt[qt]=oe)}vt.length=qt+1;const Ut=o.getParameter(o.UNPACK_ROW_LENGTH),kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Yt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let At=0,It=vt.length;At<It;At++){const oe=vt[At],te=Math.floor(oe.start/4),Bt=Math.ceil(oe.count/4),he=te%T.width,q=Math.floor(te/T.width),Dt=Bt,Ot=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,q),i.texSubImage2D(o.TEXTURE_2D,0,he,q,Dt,Ot,$,gt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Yt)}}function V(N,T,$){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const Et=le(N,T),vt=T.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+$);const qt=s.get(vt);if(vt.version!==qt.__version||Et===!0){i.activeTexture(o.TEXTURE0+$);const Ut=Oe.getPrimaries(Oe.workingColorSpace),kt=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),Yt=T.colorSpace===rr||Ut===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let At=R(T.image,!1,l.maxTextureSize);At=ue(T,At);const It=f.convert(T.format,T.colorSpace),oe=f.convert(T.type);let te=C(T.internalFormat,It,oe,T.colorSpace,T.isVideoTexture);bt(gt,T);let Bt;const he=T.mipmaps,q=T.isVideoTexture!==!0,Dt=qt.__version===void 0||Et===!0,Ot=vt.dataReady,Wt=I(T,At);if(T.isDepthTexture)te=A(T.format===xl,T.type),Dt&&(q?i.texStorage2D(o.TEXTURE_2D,1,te,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,te,At.width,At.height,0,It,oe,null));else if(T.isDataTexture)if(he.length>0){q&&Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,te,he[0].width,he[0].height);for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],q?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,oe,Bt.data):i.texImage2D(o.TEXTURE_2D,Rt,te,Bt.width,Bt.height,0,It,oe,Bt.data);T.generateMipmaps=!1}else q?(Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,te,At.width,At.height),Ot&&ft(T,At,It,oe)):i.texImage2D(o.TEXTURE_2D,0,te,At.width,At.height,0,It,oe,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,te,he[0].width,he[0].height,At.depth);for(let Rt=0,yt=he.length;Rt<yt;Rt++)if(Bt=he[Rt],T.format!==Li)if(It!==null)if(q){if(Ot)if(T.layerUpdates.size>0){const Qt=tx(Bt.width,Bt.height,T.format,T.type);for(const de of T.layerUpdates){const Xe=Bt.data.subarray(de*Qt/Bt.data.BYTES_PER_ELEMENT,(de+1)*Qt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,de,Bt.width,Bt.height,1,It,Xe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Bt.width,Bt.height,At.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,te,Bt.width,Bt.height,At.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ot&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Bt.width,Bt.height,At.depth,It,oe,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,te,Bt.width,Bt.height,At.depth,0,It,oe,Bt.data)}else{q&&Dt&&i.texStorage2D(o.TEXTURE_2D,Wt,te,he[0].width,he[0].height);for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],T.format!==Li?It!==null?q?Ot&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,te,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt.width,Bt.height,It,oe,Bt.data):i.texImage2D(o.TEXTURE_2D,Rt,te,Bt.width,Bt.height,0,It,oe,Bt.data)}else if(T.isDataArrayTexture)if(q){if(Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Wt,te,At.width,At.height,At.depth),Ot)if(T.layerUpdates.size>0){const Rt=tx(At.width,At.height,T.format,T.type);for(const yt of T.layerUpdates){const Qt=At.data.subarray(yt*Rt/At.data.BYTES_PER_ELEMENT,(yt+1)*Rt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,It,oe,Qt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,It,oe,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,te,At.width,At.height,At.depth,0,It,oe,At.data);else if(T.isData3DTexture)q?(Dt&&i.texStorage3D(o.TEXTURE_3D,Wt,te,At.width,At.height,At.depth),Ot&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,It,oe,At.data)):i.texImage3D(o.TEXTURE_3D,0,te,At.width,At.height,At.depth,0,It,oe,At.data);else if(T.isFramebufferTexture){if(Dt)if(q)i.texStorage2D(o.TEXTURE_2D,Wt,te,At.width,At.height);else{let Rt=At.width,yt=At.height;for(let Qt=0;Qt<Wt;Qt++)i.texImage2D(o.TEXTURE_2D,Qt,te,Rt,yt,0,It,oe,null),Rt>>=1,yt>>=1}}else if(he.length>0){if(q&&Dt){const Rt=Se(he[0]);i.texStorage2D(o.TEXTURE_2D,Wt,te,Rt.width,Rt.height)}for(let Rt=0,yt=he.length;Rt<yt;Rt++)Bt=he[Rt],q?Ot&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,It,oe,Bt):i.texImage2D(o.TEXTURE_2D,Rt,te,It,oe,Bt);T.generateMipmaps=!1}else if(q){if(Dt){const Rt=Se(At);i.texStorage2D(o.TEXTURE_2D,Wt,te,Rt.width,Rt.height)}Ot&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,oe,At)}else i.texImage2D(o.TEXTURE_2D,0,te,It,oe,At);M(T)&&v(gt),qt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function it(N,T,$){if(T.image.length!==6)return;const gt=le(N,T),Et=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+$);const vt=s.get(Et);if(Et.version!==vt.__version||gt===!0){i.activeTexture(o.TEXTURE0+$);const qt=Oe.getPrimaries(Oe.workingColorSpace),Ut=T.colorSpace===rr?null:Oe.getPrimaries(T.colorSpace),kt=T.colorSpace===rr||qt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!Yt&&!At?It[yt]=R(T.image[yt],!0,l.maxCubemapSize):It[yt]=At?T.image[yt].image:T.image[yt],It[yt]=ue(T,It[yt]);const oe=It[0],te=f.convert(T.format,T.colorSpace),Bt=f.convert(T.type),he=C(T.internalFormat,te,Bt,T.colorSpace),q=T.isVideoTexture!==!0,Dt=vt.__version===void 0||gt===!0,Ot=Et.dataReady;let Wt=I(T,oe);bt(o.TEXTURE_CUBE_MAP,T);let Rt;if(Yt){q&&Dt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,he,oe.width,oe.height);for(let yt=0;yt<6;yt++){Rt=It[yt].mipmaps;for(let Qt=0;Qt<Rt.length;Qt++){const de=Rt[Qt];T.format!==Li?te!==null?q?Ot&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,de.width,de.height,te,de.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,he,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,de.width,de.height,te,Bt,de.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,he,de.width,de.height,0,te,Bt,de.data)}}}else{if(Rt=T.mipmaps,q&&Dt){Rt.length>0&&Wt++;const yt=Se(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,he,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){q?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,te,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,It[yt].width,It[yt].height,0,te,Bt,It[yt].data);for(let Qt=0;Qt<Rt.length;Qt++){const Xe=Rt[Qt].image[yt].image;q?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,Xe.width,Xe.height,te,Bt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,he,Xe.width,Xe.height,0,te,Bt,Xe.data)}}else{q?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,te,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,te,Bt,It[yt]);for(let Qt=0;Qt<Rt.length;Qt++){const de=Rt[Qt];q?Ot&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,te,Bt,de.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,he,te,Bt,de.image[yt])}}}M(T)&&v(o.TEXTURE_CUBE_MAP),vt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Tt(N,T,$,gt,Et,vt){const qt=f.convert($.format,$.colorSpace),Ut=f.convert($.type),kt=C($.internalFormat,qt,Ut,$.colorSpace),Yt=s.get(T),At=s.get($);if(At.__renderTarget=T,!Yt.__hasExternalTextures){const It=Math.max(1,T.width>>vt),oe=Math.max(1,T.height>>vt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,vt,kt,It,oe,T.depth,0,qt,Ut,null):i.texImage2D(Et,vt,kt,It,oe,0,qt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Et,At.__webglTexture,0,re(T)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Et,At.__webglTexture,vt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(N,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const gt=T.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,vt=A(T.stencilBuffer,Et),qt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=re(T);Mt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,vt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,vt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,vt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,N)}else{const gt=T.textures;for(let Et=0;Et<gt.length;Et++){const vt=gt[Et],qt=f.convert(vt.format,vt.colorSpace),Ut=f.convert(vt.type),kt=C(vt.internalFormat,qt,Ut,vt.colorSpace),Yt=re(T);$&&Mt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,kt,T.width,T.height):Mt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt,kt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,kt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),rt(T.depthTexture,0);const Et=gt.__webglTexture,vt=re(T);if(T.depthTexture.format===_l)Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(T.depthTexture.format===xl)Mt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function St(N){const T=s.get(N),$=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=gt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const gt=N.texture.mipmaps;gt&&gt.length>0?Ct(T.__webglFramebuffer[0],N):Ct(T.__webglFramebuffer,N)}else if($){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),Lt(T.__webglDepthbuffer[gt],N,!1);else{const Et=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,vt)}}else{const gt=N.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const Et=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,vt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(N,T,$){const gt=s.get(N);T!==void 0&&Tt(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&St(N)}function H(N){const T=N.texture,$=s.get(N),gt=s.get(T);N.addEventListener("dispose",F);const Et=N.textures,vt=N.isWebGLCubeRenderTarget===!0,qt=Et.length>1;if(qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),vt){$.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ut]=[];for(let kt=0;kt<T.mipmaps.length;kt++)$.__webglFramebuffer[Ut][kt]=o.createFramebuffer()}else $.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)$.__webglFramebuffer[Ut]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Ut=0,kt=Et.length;Ut<kt;Ut++){const Yt=s.get(Et[Ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Mt(N)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Et.length;Ut++){const kt=Et[Ut];$.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Ut]);const Yt=f.convert(kt.format,kt.colorSpace),At=f.convert(kt.type),It=C(kt.internalFormat,Yt,At,kt.colorSpace,N.isXRRenderTarget===!0),oe=re(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,oe,It,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,$.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt($.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(vt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),bt(o.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Tt($.__webglFramebuffer[Ut][kt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,kt);else Tt($.__webglFramebuffer[Ut],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(T)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Ut=0,kt=Et.length;Ut<kt;Ut++){const Yt=Et[Ut],At=s.get(Yt);let It=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,At.__webglTexture),bt(It,Yt),Tt($.__webglFramebuffer,N,Yt,o.COLOR_ATTACHMENT0+Ut,It,0),M(Yt)&&v(It)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,gt.__webglTexture),bt(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)Tt($.__webglFramebuffer[kt],N,T,o.COLOR_ATTACHMENT0,Ut,kt);else Tt($.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Ut,0);M(T)&&v(Ut),i.unbindTexture()}N.depthBuffer&&St(N)}function De(N){const T=N.textures;for(let $=0,gt=T.length;$<gt;$++){const Et=T[$];if(M(Et)){const vt=L(N),qt=s.get(Et).__webglTexture;i.bindTexture(vt,qt),v(vt),i.unbindTexture()}}}const ee=[],$t=[];function zt(N){if(N.samples>0){if(Mt(N)===!1){const T=N.textures,$=N.width,gt=N.height;let Et=o.COLOR_BUFFER_BIT;const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(N),Ut=T.length>1;if(Ut)for(let Yt=0;Yt<T.length;Yt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const kt=N.texture.mipmaps;kt&&kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Yt]);const At=s.get(T[Yt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,$,gt,0,0,$,gt,Et,o.NEAREST),g===!0&&(ee.length=0,$t.length=0,ee.push(o.COLOR_ATTACHMENT0+Yt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ee.push(vt),$t.push(vt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ee))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let Yt=0;Yt<T.length;Yt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Yt]);const At=s.get(T[Yt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Yt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function re(N){return Math.min(l.maxSamples,N.samples)}function Mt(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(N){const T=d.render.frame;_.get(N)!==T&&(_.set(N,T),N.update())}function ue(N,T){const $=N.colorSpace,gt=N.format,Et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==so&&$!==rr&&(Oe.getTransfer($)===qe?(gt!==Li||Et!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=nt,this.setTexture2D=rt,this.setTexture2DArray=k,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=jt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Mt}function KC(o,e){function i(s,l=rr){let f;const d=Oe.getTransfer(l);if(s===Ma)return o.UNSIGNED_BYTE;if(s===Jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===$p)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Wx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Zx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===qx)return o.BYTE;if(s===Yx)return o.SHORT;if(s===gl)return o.UNSIGNED_SHORT;if(s===Qp)return o.INT;if(s===Kr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Tl)return o.HALF_FLOAT;if(s===Kx)return o.ALPHA;if(s===Qx)return o.RGB;if(s===Li)return o.RGBA;if(s===_l)return o.DEPTH_COMPONENT;if(s===xl)return o.DEPTH_STENCIL;if(s===tm)return o.RED;if(s===em)return o.RED_INTEGER;if(s===Jx)return o.RG;if(s===nm)return o.RG_INTEGER;if(s===im)return o.RGBA_INTEGER;if(s===Su||s===Mu||s===Eu||s===Tu)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Su)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Su)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===mp||s===gp||s===vp||s===_p)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===mp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===gp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===vp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_p)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===xp||s===yp||s===Sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===xp||s===yp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Sp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Mp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pp||s===Ip||s===Bp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Pp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ip)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Bp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Fp||s===Hp||s===Gp||s===Vp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Fp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Gp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const QC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JC=`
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

}`;class $C{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new dy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Qi({vertexShader:QC,fragmentShader:JC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oi(new co(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t3 extends lo{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",g=1,m=null,_=null,p=null,y=null,S=null,E=null;const R=typeof XRWebGLBinding<"u",M=new $C,v={},L=i.getContextAttributes();let C=null,A=null;const I=[],B=[],F=new He;let Y=null;const U=new Di;U.viewport=new tn;const D=new Di;D.viewport=new tn;const G=[U,D],nt=new Sb;let lt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let it=I[V];return it===void 0&&(it=new kh,I[V]=it),it.getTargetRaySpace()},this.getControllerGrip=function(V){let it=I[V];return it===void 0&&(it=new kh,I[V]=it),it.getGripSpace()},this.getHand=function(V){let it=I[V];return it===void 0&&(it=new kh,I[V]=it),it.getHandSpace()};function rt(V){const it=B.indexOf(V.inputSource);if(it===-1)return;const Tt=I[it];Tt!==void 0&&(Tt.update(V.inputSource,V.frame,m||d),Tt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ut);for(let V=0;V<I.length;V++){const it=B[V];it!==null&&(B[V]=null,I[V].disconnect(it))}lt=null,ct=null,M.reset();for(const V in v)delete v[V];e.setRenderTarget(C),S=null,y=null,p=null,l=null,A=null,ft.stop(),s.isPresenting=!1,e.setPixelRatio(Y),e.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){f=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){h=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(V){m=V},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(V){if(l=V,l!==null){if(C=e.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ut),L.xrCompatible!==!0&&await i.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(F),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,Ct=null;L.depth&&(Ct=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=L.stencil?xl:_l,Lt=L.stencil?vl:Kr);const St={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(St),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new Qr(y.textureWidth,y.textureHeight,{format:Li,type:Ma,depthTexture:new fy(y.textureWidth,y.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Tt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};S=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new Qr(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await l.requestReferenceSpace(h),ft.setContext(l),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ut(V){for(let it=0;it<V.removed.length;it++){const Tt=V.removed[it],Lt=B.indexOf(Tt);Lt>=0&&(B[Lt]=null,I[Lt].disconnect(Tt))}for(let it=0;it<V.added.length;it++){const Tt=V.added[it];let Lt=B.indexOf(Tt);if(Lt===-1){for(let St=0;St<I.length;St++)if(St>=B.length){B.push(Tt),Lt=St;break}else if(B[St]===null){B[St]=Tt,Lt=St;break}if(Lt===-1)break}const Ct=I[Lt];Ct&&Ct.connect(Tt)}}const Z=new ot,mt=new ot;function X(V,it,Tt){Z.setFromMatrixPosition(it.matrixWorld),mt.setFromMatrixPosition(Tt.matrixWorld);const Lt=Z.distanceTo(mt),Ct=it.projectionMatrix.elements,St=Tt.projectionMatrix.elements,jt=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),De=(Ct[9]+1)/Ct[5],ee=(Ct[9]-1)/Ct[5],$t=(Ct[8]-1)/Ct[0],zt=(St[8]+1)/St[0],re=jt*$t,Mt=jt*zt,Gt=Lt/(-$t+zt),ue=Gt*-$t;if(it.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ue),V.translateZ(Gt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ct[10]===-1)V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Se=jt+Gt,N=H+Gt,T=re-ue,$=Mt+(Lt-ue),gt=De*H/N*Se,Et=ee*H/N*Se;V.projectionMatrix.makePerspective(T,$,gt,Et,Se,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function pt(V,it){it===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(it.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(l===null)return;let it=V.near,Tt=V.far;M.texture!==null&&(M.depthNear>0&&(it=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),nt.near=D.near=U.near=it,nt.far=D.far=U.far=Tt,(lt!==nt.near||ct!==nt.far)&&(l.updateRenderState({depthNear:nt.near,depthFar:nt.far}),lt=nt.near,ct=nt.far),nt.layers.mask=V.layers.mask|6,U.layers.mask=nt.layers.mask&3,D.layers.mask=nt.layers.mask&5;const Lt=V.parent,Ct=nt.cameras;pt(nt,Lt);for(let St=0;St<Ct.length;St++)pt(Ct[St],Lt);Ct.length===2?X(nt,U,D):nt.projectionMatrix.copy(U.projectionMatrix),bt(V,nt,Lt)};function bt(V,it,Tt){Tt===null?V.matrix.copy(it.matrixWorld):(V.matrix.copy(Tt.matrixWorld),V.matrix.invert(),V.matrix.multiply(it.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=kp*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(V){g=V,y!==null&&(y.fixedFoveation=V),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=V)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(nt)},this.getCameraTexture=function(V){return v[V]};let le=null;function O(V,it){if(_=it.getViewerPose(m||d),E=it,_!==null){const Tt=_.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Lt=!1;Tt.length!==nt.cameras.length&&(nt.cameras.length=0,Lt=!0);for(let H=0;H<Tt.length;H++){const De=Tt[H];let ee=null;if(S!==null)ee=S.getViewport(De);else{const zt=p.getViewSubImage(y,De);ee=zt.viewport,H===0&&(e.setRenderTargetTextures(A,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(A))}let $t=G[H];$t===void 0&&($t=new Di,$t.layers.enable(H),$t.viewport=new tn,G[H]=$t),$t.matrix.fromArray(De.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(De.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ee.x,ee.y,ee.width,ee.height),H===0&&(nt.matrix.copy($t.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Lt===!0&&nt.cameras.push($t)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const H=p.getDepthInformation(Tt[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Ct&&Ct.includes("camera-access")&&R){e.state.unbindTexture(),p=s.getBinding();for(let H=0;H<Tt.length;H++){const De=Tt[H].camera;if(De){let ee=v[De];ee||(ee=new dy,v[De]=ee);const $t=p.getCameraImage(De);ee.sourceTexture=$t}}}}for(let Tt=0;Tt<I.length;Tt++){const Lt=B[Tt],Ct=I[Tt];Lt!==null&&Ct!==void 0&&Ct.update(Lt,it,m||d)}le&&le(V,it),it.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:it}),E=null}const ft=new py;ft.setAnimationLoop(O),this.setAnimationLoop=function(V){le=V},this.dispose=function(){}}}const Gr=new Ea,e3=new vn;function n3(o,e){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function s(M,v){v.color.getRGB(M.fogColor.value,oy(o)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function l(M,v,L,C,A){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(M,v):v.isMeshToonMaterial?(f(M,v),p(M,v)):v.isMeshPhongMaterial?(f(M,v),_(M,v)):v.isMeshStandardMaterial?(f(M,v),y(M,v),v.isMeshPhysicalMaterial&&S(M,v,A)):v.isMeshMatcapMaterial?(f(M,v),E(M,v)):v.isMeshDepthMaterial?f(M,v):v.isMeshDistanceMaterial?(f(M,v),R(M,v)):v.isMeshNormalMaterial?f(M,v):v.isLineBasicMaterial?(d(M,v),v.isLineDashedMaterial&&h(M,v)):v.isPointsMaterial?g(M,v,L,C):v.isSpriteMaterial?m(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Wn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Wn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const L=e.get(v),C=L.envMap,A=L.envMapRotation;C&&(M.envMap.value=C,Gr.copy(A),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),M.envMapRotation.value.setFromMatrix4(e3.makeRotationFromEuler(Gr)),M.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function d(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function h(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function g(M,v,L,C){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*L,M.scale.value=C*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function _(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function p(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function y(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function S(M,v,L){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Wn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,v){v.matcap&&(M.matcap.value=v.matcap)}function R(M,v){const L=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function i3(o,e,i,s){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,C){const A=C.program;s.uniformBlockBinding(L,A)}function m(L,C){let A=l[L.id];A===void 0&&(E(L),A=_(L),l[L.id]=A,L.addEventListener("dispose",M));const I=C.program;s.updateUBOMapping(L,I);const B=e.render.frame;f[L.id]!==B&&(y(L),f[L.id]=B)}function _(L){const C=p();L.__bindingPointIndex=C;const A=o.createBuffer(),I=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,I,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,C,A),A}function p(){for(let L=0;L<h;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const C=l[L.id],A=L.uniforms,I=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,C);for(let B=0,F=A.length;B<F;B++){const Y=Array.isArray(A[B])?A[B]:[A[B]];for(let U=0,D=Y.length;U<D;U++){const G=Y[U];if(S(G,B,U,I)===!0){const nt=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value];let ct=0;for(let rt=0;rt<lt.length;rt++){const k=lt[rt],ut=R(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,nt+ct,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,ct),ct+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,C,A,I){const B=L.value,F=C+"_"+A;if(I[F]===void 0)return typeof B=="number"||typeof B=="boolean"?I[F]=B:I[F]=B.clone(),!0;{const Y=I[F];if(typeof B=="number"||typeof B=="boolean"){if(Y!==B)return I[F]=B,!0}else if(Y.equals(B)===!1)return Y.copy(B),!0}return!1}function E(L){const C=L.uniforms;let A=0;const I=16;for(let F=0,Y=C.length;F<Y;F++){const U=Array.isArray(C[F])?C[F]:[C[F]];for(let D=0,G=U.length;D<G;D++){const nt=U[D],lt=Array.isArray(nt.value)?nt.value:[nt.value];for(let ct=0,rt=lt.length;ct<rt;ct++){const k=lt[ct],ut=R(k),Z=A%I,mt=Z%ut.boundary,X=Z+mt;A+=mt,X!==0&&I-X<ut.storage&&(A+=I-X),nt.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=A,A+=ut.storage}}}const B=A%I;return B>0&&(A+=I-B),L.__size=A,L.__cache={},this}function R(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function M(L){const C=L.target;C.removeEventListener("dispose",M);const A=d.indexOf(C.__bindingPointIndex);d.splice(A,1),o.deleteBuffer(l[C.id]),delete l[C.id],delete f[C.id]}function v(){for(const L in l)o.deleteBuffer(l[L]);d=[],l={},f={}}return{bind:g,update:m,dispose:v}}class a3{constructor(e={}){const{canvas:i=BT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,v=null;const L=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1;this._outputColorSpace=xi;let B=0,F=0,Y=null,U=-1,D=null;const G=new tn,nt=new tn;let lt=null;const ct=new Ye(0);let rt=0,k=i.width,ut=i.height,Z=1,mt=null,X=null;const pt=new tn(0,0,k,ut),bt=new tn(0,0,k,ut);let le=!1;const O=new uy;let ft=!1,V=!1;const it=new vn,Tt=new ot,Lt=new tn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function jt(){return Y===null?Z:1}let H=s;function De(w,J){return i.getContext(w,J)}try{const w={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",Ot,!1),i.addEventListener("webglcontextrestored",Wt,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),H===null){const J="webgl2";if(H=De(J,w),H===null)throw De(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ee,$t,zt,re,Mt,Gt,ue,Se,N,T,$,gt,Et,vt,qt,Ut,kt,Yt,At,It,oe,te,Bt,he;function q(){ee=new pR(H),ee.init(),te=new KC(H,ee),$t=new oR(H,ee,e,te),zt=new WC(H,ee),$t.reversedDepthBuffer&&y&&zt.buffers.depth.setReversed(!0),re=new vR(H),Mt=new zC,Gt=new ZC(H,ee,zt,Mt,$t,te,re),ue=new cR(A),Se=new hR(A),N=new Eb(H),Bt=new rR(H,N),T=new mR(H,N,re,Bt),$=new xR(H,T,N,re),At=new _R(H,$t,Gt),Ut=new lR(Mt),gt=new OC(A,ue,Se,ee,$t,Bt,Ut),Et=new n3(A,Mt),vt=new IC,qt=new kC(ee),Yt=new aR(A,ue,Se,zt,$,S,g),kt=new qC(A,$,$t),he=new i3(H,re,$t,zt),It=new sR(H,ee,re),oe=new gR(H,ee,re),re.programs=gt.programs,A.capabilities=$t,A.extensions=ee,A.properties=Mt,A.renderLists=vt,A.shadowMap=kt,A.state=zt,A.info=re}q();const Dt=new t3(A,H);this.xr=Dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const w=ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(k,ut,!1))},this.getSize=function(w){return w.set(k,ut)},this.setSize=function(w,J,dt=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,ut=J,i.width=Math.floor(w*Z),i.height=Math.floor(J*Z),dt===!0&&(i.style.width=w+"px",i.style.height=J+"px"),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(k*Z,ut*Z).floor()},this.setDrawingBufferSize=function(w,J,dt){k=w,ut=J,Z=dt,i.width=Math.floor(w*dt),i.height=Math.floor(J*dt),this.setViewport(0,0,w,J)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,J,dt,ht){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,J,dt,ht),zt.viewport(G.copy(pt).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,J,dt,ht){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,J,dt,ht),zt.scissor(nt.copy(bt).multiplyScalar(Z).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){zt.setScissorTest(le=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,dt=!0){let ht=0;if(w){let tt=!1;if(Y!==null){const wt=Y.texture.format;tt=wt===im||wt===nm||wt===em}if(tt){const wt=Y.texture.type,Ft=wt===Ma||wt===Kr||wt===gl||wt===vl||wt===Jp||wt===$p,Vt=Yt.getClearColor(),Nt=Yt.getClearAlpha(),Zt=Vt.r,se=Vt.g,ie=Vt.b;Ft?(E[0]=Zt,E[1]=se,E[2]=ie,E[3]=Nt,H.clearBufferuiv(H.COLOR,0,E)):(R[0]=Zt,R[1]=se,R[2]=ie,R[3]=Nt,H.clearBufferiv(H.COLOR,0,R))}else ht|=H.COLOR_BUFFER_BIT}J&&(ht|=H.DEPTH_BUFFER_BIT),dt&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ot,!1),i.removeEventListener("webglcontextrestored",Wt,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),Yt.dispose(),vt.dispose(),qt.dispose(),Mt.dispose(),ue.dispose(),Se.dispose(),$.dispose(),Bt.dispose(),he.dispose(),gt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",pn),Dt.removeEventListener("sessionend",Dn),Ji.stop()};function Ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=re.autoReset,J=kt.enabled,dt=kt.autoUpdate,ht=kt.needsUpdate,tt=kt.type;q(),re.autoReset=w,kt.enabled=J,kt.autoUpdate=dt,kt.needsUpdate=ht,kt.type=tt}function Rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){const J=w.target;J.removeEventListener("dispose",yt),Qt(J)}function Qt(w){de(w),Mt.remove(w)}function de(w){const J=Mt.get(w).programs;J!==void 0&&(J.forEach(function(dt){gt.releaseProgram(dt)}),w.isShaderMaterial&&gt.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,dt,ht,tt,wt){J===null&&(J=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=Dl(w,J,dt,ht,tt);zt.setMaterial(ht,Ft);let Nt=dt.index,Zt=1;if(ht.wireframe===!0){if(Nt=T.getWireframeAttribute(dt),Nt===void 0)return;Zt=2}const se=dt.drawRange,ie=dt.attributes.position;let Me=se.start*Zt,Be=(se.start+se.count)*Zt;wt!==null&&(Me=Math.max(Me,wt.start*Zt),Be=Math.min(Be,(wt.start+wt.count)*Zt)),Nt!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Nt.count)):ie!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,ie.count));const Je=Be-Me;if(Je<0||Je===1/0)return;Bt.setup(tt,ht,Vt,dt,Nt);let ze,Ue=It;if(Nt!==null&&(ze=N.get(Nt),Ue=oe,Ue.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(zt.setLineWidth(ht.wireframeLinewidth*jt()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(tt.isLine){let ae=ht.linewidth;ae===void 0&&(ae=1),zt.setLineWidth(ae*jt()),tt.isLineSegments?Ue.setMode(H.LINES):tt.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else tt.isPoints?Ue.setMode(H.POINTS):tt.isSprite&&Ue.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Sl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ae=tt._multiDrawStarts,Pe=tt._multiDrawCounts,xe=tt._multiDrawCount,mn=Nt?N.get(Nt).bytesPerElement:1,Zn=Mt.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<xe;Ne++)Zn.setValue(H,"_gl_DrawID",Ne),Ue.render(ae[Ne]/mn,Pe[Ne])}else if(tt.isInstancedMesh)Ue.renderInstances(Me,Je,tt.count);else if(dt.isInstancedBufferGeometry){const ae=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Pe=Math.min(dt.instanceCount,ae);Ue.renderInstances(Me,Je,Pe)}else Ue.render(Me,Je)};function Xe(w,J,dt){w.transparent===!0&&w.side===Wi&&w.forceSinglePass===!1?(w.side=Wn,w.needsUpdate=!0,li(w,J,dt),w.side=ur,w.needsUpdate=!0,li(w,J,dt),w.side=Wi):li(w,J,dt)}this.compile=function(w,J,dt=null){dt===null&&(dt=w),v=qt.get(dt),v.init(J),C.push(v),dt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),w!==dt&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),v.setupLights();const ht=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const wt=tt.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){const Vt=wt[Ft];Xe(Vt,dt,tt),ht.add(Vt)}else Xe(wt,dt,tt),ht.add(wt)}),v=C.pop(),ht},this.compileAsync=function(w,J,dt=null){const ht=this.compile(w,J,dt);return new Promise(tt=>{function wt(){if(ht.forEach(function(Ft){Mt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(w);return}setTimeout(wt,10)}ee.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let be=null;function en(w){be&&be(w)}function pn(){Ji.stop()}function Dn(){Ji.start()}const Ji=new py;Ji.setAnimationLoop(en),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){be=w,Dt.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},Dt.addEventListener("sessionstart",pn),Dt.addEventListener("sessionend",Dn),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(J),J=Dt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,J,Y),v=qt.get(w,C.length),v.init(J),C.push(v),it.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O.setFromProjectionMatrix(it,Zi,J.reversedDepth),V=this.localClippingEnabled,ft=Ut.init(this.clippingPlanes,V),M=vt.get(w,L.length),M.init(),L.push(M),Dt.enabled===!0&&Dt.isPresenting===!0){const wt=A.xr.getDepthSensingMesh();wt!==null&&fo(wt,J,-1/0,A.sortObjects)}fo(w,J,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(mt,X),St=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,St&&Yt.addToRenderList(M,w),this.info.render.frame++,ft===!0&&Ut.beginShadows();const dt=v.state.shadowsArray;kt.render(dt,w,J),ft===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(v.setupLights(),J.isArrayCamera){const wt=J.cameras;if(tt.length>0)for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Nt=wt[Ft];dr(ht,tt,w,Nt)}St&&Yt.render(w);for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){const Nt=wt[Ft];wl(M,w,Nt,Nt.viewport)}}else tt.length>0&&dr(ht,tt,w,J),St&&Yt.render(w),wl(M,w,J);Y!==null&&F===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),w.isScene===!0&&w.onAfterRender(A,w,J),Bt.resetDefaultState(),U=-1,D=null,C.pop(),C.length>0?(v=C[C.length-1],ft===!0&&Ut.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function fo(w,J,dt,ht){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)dt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||O.intersectsSprite(w)){ht&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);const Ft=$.update(w),Vt=w.material;Vt.visible&&M.push(w,Ft,Vt,dt,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||O.intersectsObject(w))){const Ft=$.update(w),Vt=w.material;if(ht&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Lt.copy(Ft.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(Vt)){const Nt=Ft.groups;for(let Zt=0,se=Nt.length;Zt<se;Zt++){const ie=Nt[Zt],Me=Vt[ie.materialIndex];Me&&Me.visible&&M.push(w,Ft,Me,dt,Lt.z,ie)}}else Vt.visible&&M.push(w,Ft,Vt,dt,Lt.z,null)}}const wt=w.children;for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++)fo(wt[Ft],J,dt,ht)}function wl(w,J,dt,ht){const tt=w.opaque,wt=w.transmissive,Ft=w.transparent;v.setupLightsView(dt),ft===!0&&Ut.setGlobalState(A.clippingPlanes,dt),ht&&zt.viewport(G.copy(ht)),tt.length>0&&$i(tt,J,dt),wt.length>0&&$i(wt,J,dt),Ft.length>0&&$i(Ft,J,dt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function dr(w,J,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ht.id]===void 0&&(v.state.transmissionRenderTarget[ht.id]=new Qr(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Tl:Ma,minFilter:Wr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const wt=v.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||G;wt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);const Vt=A.getRenderTarget(),Nt=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(ct),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),St&&Yt.render(dt);const se=A.toneMapping;A.toneMapping=cr;const ie=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),v.setupLightsView(ht),ft===!0&&Ut.setGlobalState(A.clippingPlanes,ht),$i(w,dt,ht),Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,Je=J.length;Be<Je;Be++){const ze=J[Be],Ue=ze.object,ae=ze.geometry,Pe=ze.material,xe=ze.group;if(Pe.side===Wi&&Ue.layers.test(ht.layers)){const mn=Pe.side;Pe.side=Wn,Pe.needsUpdate=!0,hr(Ue,dt,ht,ae,Pe,xe),Pe.side=mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt))}A.setRenderTarget(Vt,Nt,Zt),A.setClearColor(ct,rt),ie!==void 0&&(ht.viewport=ie),A.toneMapping=se}function $i(w,J,dt){const ht=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,wt=w.length;tt<wt;tt++){const Ft=w[tt],Vt=Ft.object,Nt=Ft.geometry,Zt=Ft.group;let se=Ft.material;se.allowOverride===!0&&ht!==null&&(se=ht),Vt.layers.test(dt.layers)&&hr(Vt,J,dt,Nt,se,Zt)}}function hr(w,J,dt,ht,tt,wt){w.onBeforeRender(A,J,dt,ht,tt,wt),w.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(A,J,dt,ht,w,wt),tt.transparent===!0&&tt.side===Wi&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,w,wt),tt.side=ur,tt.needsUpdate=!0,A.renderBufferDirect(dt,J,ht,tt,w,wt),tt.side=Wi):A.renderBufferDirect(dt,J,ht,tt,w,wt),w.onAfterRender(A,J,dt,ht,tt,wt)}function li(w,J,dt){J.isScene!==!0&&(J=Ct);const ht=Mt.get(w),tt=v.state.lights,wt=v.state.shadowsArray,Ft=tt.state.version,Vt=gt.getParameters(w,tt.state,wt,J,dt),Nt=gt.getProgramCacheKey(Vt);let Zt=ht.programs;ht.environment=w.isMeshStandardMaterial?J.environment:null,ht.fog=J.fog,ht.envMap=(w.isMeshStandardMaterial?Se:ue).get(w.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",yt),Zt=new Map,ht.programs=Zt);let se=Zt.get(Nt);if(se!==void 0){if(ht.currentProgram===se&&ht.lightsStateVersion===Ft)return Ta(w,Vt),se}else Vt.uniforms=gt.getUniforms(w),w.onBeforeCompile(Vt,A),se=gt.acquireProgram(Vt,Nt),Zt.set(Nt,se),ht.uniforms=Vt.uniforms;const ie=ht.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=Ut.uniform),Ta(w,Vt),ht.needsLights=Ul(w),ht.lightsStateVersion=Ft,ht.needsLights&&(ie.ambientLightColor.value=tt.state.ambient,ie.lightProbe.value=tt.state.probe,ie.directionalLights.value=tt.state.directional,ie.directionalLightShadows.value=tt.state.directionalShadow,ie.spotLights.value=tt.state.spot,ie.spotLightShadows.value=tt.state.spotShadow,ie.rectAreaLights.value=tt.state.rectArea,ie.ltc_1.value=tt.state.rectAreaLTC1,ie.ltc_2.value=tt.state.rectAreaLTC2,ie.pointLights.value=tt.state.point,ie.pointLightShadows.value=tt.state.pointShadow,ie.hemisphereLights.value=tt.state.hemi,ie.directionalShadowMap.value=tt.state.directionalShadowMap,ie.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ie.spotShadowMap.value=tt.state.spotShadowMap,ie.spotLightMatrix.value=tt.state.spotLightMatrix,ie.spotLightMap.value=tt.state.spotLightMap,ie.pointShadowMap.value=tt.state.pointShadowMap,ie.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=se,ht.uniformsList=null,se}function pr(w){if(w.uniformsList===null){const J=w.currentProgram.getUniforms();w.uniformsList=bu.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Ta(w,J){const dt=Mt.get(w);dt.outputColorSpace=J.outputColorSpace,dt.batching=J.batching,dt.batchingColor=J.batchingColor,dt.instancing=J.instancing,dt.instancingColor=J.instancingColor,dt.instancingMorph=J.instancingMorph,dt.skinning=J.skinning,dt.morphTargets=J.morphTargets,dt.morphNormals=J.morphNormals,dt.morphColors=J.morphColors,dt.morphTargetsCount=J.morphTargetsCount,dt.numClippingPlanes=J.numClippingPlanes,dt.numIntersection=J.numClipIntersection,dt.vertexAlphas=J.vertexAlphas,dt.vertexTangents=J.vertexTangents,dt.toneMapping=J.toneMapping}function Dl(w,J,dt,ht,tt){J.isScene!==!0&&(J=Ct),Gt.resetTextureUnits();const wt=J.fog,Ft=ht.isMeshStandardMaterial?J.environment:null,Vt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:so,Nt=(ht.isMeshStandardMaterial?Se:ue).get(ht.envMap||Ft),Zt=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,se=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ie=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Be=!!dt.morphAttributes.color;let Je=cr;ht.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Je=A.toneMapping);const ze=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,ae=Mt.get(ht),Pe=v.state.lights;if(ft===!0&&(V===!0||w!==D)){const an=w===D&&ht.id===U;Ut.setState(ht,w,an)}let xe=!1;ht.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Pe.state.version||ae.outputColorSpace!==Vt||tt.isBatchedMesh&&ae.batching===!1||!tt.isBatchedMesh&&ae.batching===!0||tt.isBatchedMesh&&ae.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ae.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ae.instancing===!1||!tt.isInstancedMesh&&ae.instancing===!0||tt.isSkinnedMesh&&ae.skinning===!1||!tt.isSkinnedMesh&&ae.skinning===!0||tt.isInstancedMesh&&ae.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ae.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ae.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ae.instancingMorph===!1&&tt.morphTexture!==null||ae.envMap!==Nt||ht.fog===!0&&ae.fog!==wt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Ut.numPlanes||ae.numIntersection!==Ut.numIntersection)||ae.vertexAlphas!==Zt||ae.vertexTangents!==se||ae.morphTargets!==ie||ae.morphNormals!==Me||ae.morphColors!==Be||ae.toneMapping!==Je||ae.morphTargetsCount!==Ue)&&(xe=!0):(xe=!0,ae.__version=ht.version);let mn=ae.currentProgram;xe===!0&&(mn=li(ht,J,tt));let Zn=!1,Ne=!1,ba=!1;const Ze=mn.getUniforms(),Pn=ae.uniforms;if(zt.useProgram(mn.program)&&(Zn=!0,Ne=!0,ba=!0),ht.id!==U&&(U=ht.id,Ne=!0),Zn||D!==w){zt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",w.projectionMatrix),Ze.setValue(H,"viewMatrix",w.matrixWorldInverse);const Un=Ze.map.cameraPosition;Un!==void 0&&Un.setValue(H,Tt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),D!==w&&(D=w,Ne=!0,ba=!0)}if(tt.isSkinnedMesh){Ze.setOptional(H,tt,"bindMatrix"),Ze.setOptional(H,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(H,"boneTexture",an.boneTexture,Gt))}tt.isBatchedMesh&&(Ze.setOptional(H,tt,"batchingTexture"),Ze.setValue(H,"batchingTexture",tt._matricesTexture,Gt),Ze.setOptional(H,tt,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",tt._indirectTexture,Gt),Ze.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",tt._colorsTexture,Gt));const ln=dt.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&At.update(tt,dt,mn),(Ne||ae.receiveShadow!==tt.receiveShadow)&&(ae.receiveShadow=tt.receiveShadow,Ze.setValue(H,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Pn.envMap.value=Nt,Pn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&J.environment!==null&&(Pn.envMapIntensity.value=J.environmentIntensity),Ne&&(Ze.setValue(H,"toneMappingExposure",A.toneMappingExposure),ae.needsLights&&Hu(Pn,ba),wt&&ht.fog===!0&&Et.refreshFogUniforms(Pn,wt),Et.refreshMaterialUniforms(Pn,ht,Z,ut,v.state.transmissionRenderTarget[w.id]),bu.upload(H,pr(ae),Pn,Gt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(bu.upload(H,pr(ae),Pn,Gt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ze.setValue(H,"center",tt.center),Ze.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Ze.setValue(H,"normalMatrix",tt.normalMatrix),Ze.setValue(H,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const an=ht.uniformsGroups;for(let Un=0,$r=an.length;Un<$r;Un++){const zi=an[Un];he.update(zi,mn),he.bind(zi,mn)}}return mn}function Hu(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Ul(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,J,dt){const ht=Mt.get(w);ht.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Mt.get(w.texture).__webglTexture=J,Mt.get(w.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){const dt=Mt.get(w);dt.__webglFramebuffer=J,dt.__useDefaultFramebuffer=J===void 0};const ho=H.createFramebuffer();this.setRenderTarget=function(w,J=0,dt=0){Y=w,B=J,F=dt;let ht=!0,tt=null,wt=!1,Ft=!1;if(w){const Nt=Mt.get(w);if(Nt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Nt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(Nt.__hasExternalTextures)Gt.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ie=w.depthTexture;if(Nt.__boundDepthTexture!==ie){if(ie!==null&&Mt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}const Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);const se=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[J])?tt=se[J][dt]:tt=se[J],wt=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?tt=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[dt]:tt=se,G.copy(w.viewport),nt.copy(w.scissor),lt=w.scissorTest}else G.copy(pt).multiplyScalar(Z).floor(),nt.copy(bt).multiplyScalar(Z).floor(),lt=le;if(dt!==0&&(tt=ho),zt.bindFramebuffer(H.FRAMEBUFFER,tt)&&ht&&zt.drawBuffers(w,tt),zt.viewport(G),zt.scissor(nt),zt.setScissorTest(lt),wt){const Nt=Mt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Nt.__webglTexture,dt)}else if(Ft){const Nt=J;for(let Zt=0;Zt<w.textures.length;Zt++){const se=Mt.get(w.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,se.__webglTexture,dt,Nt)}}else if(w!==null&&dt!==0){const Nt=Mt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,dt)}U=-1},this.readRenderTargetPixels=function(w,J,dt,ht,tt,wt,Ft,Vt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt){zt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const Zt=w.textures[Vt],se=Zt.format,ie=Zt.type;if(!$t.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-ht&&dt>=0&&dt<=w.height-tt&&(w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(J,dt,ht,tt,te.convert(se),te.convert(ie),wt))}finally{const Zt=Y!==null?Mt.get(Y).__webglFramebuffer:null;zt.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(w,J,dt,ht,tt,wt,Ft,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Nt)if(J>=0&&J<=w.width-ht&&dt>=0&&dt<=w.height-tt){zt.bindFramebuffer(H.FRAMEBUFFER,Nt);const Zt=w.textures[Vt],se=Zt.format,ie=Zt.type;if(!$t.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(J,dt,ht,tt,te.convert(se),te.convert(ie),0);const Be=Y!==null?Mt.get(Y).__webglFramebuffer:null;zt.bindFramebuffer(H.FRAMEBUFFER,Be);const Je=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await FT(H,Je,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.deleteBuffer(Me),H.deleteSync(Je),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,dt=0){const ht=Math.pow(2,-dt),tt=Math.floor(w.image.width*ht),wt=Math.floor(w.image.height*ht),Ft=J!==null?J.x:0,Vt=J!==null?J.y:0;Gt.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,dt,0,0,Ft,Vt,tt,wt),zt.unbindTexture()};const mr=H.createFramebuffer(),Gu=H.createFramebuffer();this.copyTextureToTexture=function(w,J,dt=null,ht=null,tt=0,wt=null){wt===null&&(tt!==0?(Sl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=tt,tt=0):wt=0);let Ft,Vt,Nt,Zt,se,ie,Me,Be,Je;const ze=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(dt!==null)Ft=dt.max.x-dt.min.x,Vt=dt.max.y-dt.min.y,Nt=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,se=dt.min.y,ie=dt.isBox3?dt.min.z:0;else{const ln=Math.pow(2,-tt);Ft=Math.floor(ze.width*ln),Vt=Math.floor(ze.height*ln),w.isDataArrayTexture?Nt=ze.depth:w.isData3DTexture?Nt=Math.floor(ze.depth*ln):Nt=1,Zt=0,se=0,ie=0}ht!==null?(Me=ht.x,Be=ht.y,Je=ht.z):(Me=0,Be=0,Je=0);const Ue=te.convert(J.format),ae=te.convert(J.type);let Pe;J.isData3DTexture?(Gt.setTexture3D(J,0),Pe=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Gt.setTexture2DArray(J,0),Pe=H.TEXTURE_2D_ARRAY):(Gt.setTexture2D(J,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);const xe=H.getParameter(H.UNPACK_ROW_LENGTH),mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Zn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ne=H.getParameter(H.UNPACK_SKIP_ROWS),ba=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,se),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);const Ze=w.isDataArrayTexture||w.isData3DTexture,Pn=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){const ln=Mt.get(w),an=Mt.get(J),Un=Mt.get(ln.__renderTarget),$r=Mt.get(an.__renderTarget);zt.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let zi=0;zi<Nt;zi++)Ze&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,tt,ie+zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get(J).__webglTexture,wt,Je+zi)),H.blitFramebuffer(Zt,se,Ft,Vt,Me,Be,Ft,Vt,H.DEPTH_BUFFER_BIT,H.NEAREST);zt.bindFramebuffer(H.READ_FRAMEBUFFER,null),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||Mt.has(w)){const ln=Mt.get(w),an=Mt.get(J);zt.bindFramebuffer(H.READ_FRAMEBUFFER,mr),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Gu);for(let Un=0;Un<Nt;Un++)Ze?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,tt,ie+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,tt),Pn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,wt,Je+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,wt),tt!==0?H.blitFramebuffer(Zt,se,Ft,Vt,Me,Be,Ft,Vt,H.COLOR_BUFFER_BIT,H.NEAREST):Pn?H.copyTexSubImage3D(Pe,wt,Me,Be,Je+Un,Zt,se,Ft,Vt):H.copyTexSubImage2D(Pe,wt,Me,Be,Zt,se,Ft,Vt);zt.bindFramebuffer(H.READ_FRAMEBUFFER,null),zt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pn?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ae,ze.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ze.data):H.texSubImage3D(Pe,wt,Me,Be,Je,Ft,Vt,Nt,Ue,ae,ze):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Ft,Vt,Ue,ae,ze.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,Me,Be,ze.width,ze.height,Ue,ze.data):H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Ft,Vt,Ue,ae,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,xe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ba),wt===0&&J.generateMipmaps&&H.generateMipmap(Pe),zt.unbindTexture()},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),zt.unbindTexture()},this.resetState=function(){B=0,F=0,Y=null,zt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const jp=6371.0088;function Ml(o){return o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)}function r3(o,e=1){const i=.98+2050/(o+300),s=Math.min(2300,14200*e/(2.15*o+4));return Math.exp(Math.log(i)+(Math.log(s)-Math.log(i))*Ml((2400-o)/1750))}const wi=120,s3=3.55;function bx(o,e){const i=Math.ceil(wi*e),s=Array.from({length:2*i+1},(d,h)=>(1-((h-i)/i)**2)**3),l=s.reduce((d,h)=>d+h),f=o.length-1;return o.map((d,h)=>{let g=0;for(let m=0;m<s.length;m++)g+=s[m]*o[Math.max(0,Math.min(f,h+m-i))];return g/l})}const xy=o=>Math.min(1,o*.22);function o3(o,e,i,s,l){if(!o.length)return()=>e;const f=Math.ceil(l*wi),d=Math.log(e),h=new Float64Array(f+1),g=new Float64Array(f+1).fill(1/0),m=s/o.reduce((v,L)=>v+L.weight,0);let _=0;for(const v of o){const L=_;_+=v.weight*m;const C=Math.log(r3(v.length,i));for(let A=Math.round(L*wi);A<Math.round(_*wi);A++){h[A]=C;const I=(A/wi-L)/(_-L);g[A]=C+.45+1.1*(2*I-1)**2}}h.fill(h[Math.round(s*wi)-1],Math.round(s*wi));const p=bx(h,.49),y=xy(s);for(let v=0;v<=f;v++){const L=v/wi,C=Ml(L/y),A=Ml((l-L)/(l-s));p[v]=Math.min(p[v],g[v]),p[v]=d+(p[v]-d)*C*A}const S=.34,E=Math.ceil(S*wi);p.fill(d,0,E+1),p.fill(d,f-E);const R=s3/wi;for(let v=E;v<=f-E;v++){const L=R*Math.min(v-E,f-E-v);p[v]=Math.max(p[v],d-L)}for(let v=1;v<=f;v++)p[v]=Math.min(p[v],p[v-1]+R);for(let v=f-1;v>=0;v--)p[v]=Math.min(p[v],p[v+1]+R);const M=bx(p,S);return v=>{if(v<=0||v>=l)return e;const L=v*wi,C=Math.floor(L);return Math.exp(M[C]+(L-C)*(M[C+1]-M[C]))}}function Ax(o,e){const i=Math.floor(((e+180)%360+360)%360/30),s=Math.max(0,Math.min(5,Math.floor((90-o)/30)));return String(s*12+i)}const yy=[{key:"kii",left:135.025,top:34.96,width:1.125,height:1.58},{key:"alishan",left:120.11,top:23.99,width:.94,height:1.35}];function Rx(o,e,i=.6){return yy.find(s=>e>=s.left-i&&e<=s.left+s.width+i&&o<=s.top+i&&o>=s.top-s.height-i)}const Jh=180/Math.PI,Cx="./terrain/";async function l3(o){const e=["kii","alishan"].includes(o),i=new Image;i.src=Cx+o+".png",await i.decode();const s=i.naturalWidth,l=i.naturalHeight,f=document.createElement("canvas");f.width=s,f.height=l;const d=f.getContext("2d");d.drawImage(i,0,0);const h=d.getImageData(0,0,s,l).data,g=new Uint8Array(s*l);for(let y=0;y<g.length;y++)g[y]=h[4*y];f.width=f.height=1;const m=new fb(g,s,l,tm);m.magFilter=m.minFilter=Ni,o==="world"&&(m.wrapS=ml),m.needsUpdate=!0;const _=new tn(-180,90,360,180);!e&&o!=="world"&&_.set(-184+ +o%12*30,94-Math.floor(+o/12)*30,38,38);let p;return e&&(p=await new hy().loadAsync(Cx+o+".jpg"),p.flipY=!1),{samples:g,width:s,height:l,map:m,bounds:_,photo:p}}function $h(o,e,i,s=0){const{width:l,height:f,bounds:d,samples:h}=o,g=(e-d.x+720)%360/d.z,m=(d.y-i)/d.w,_=d.z===360?1:Ml(Math.min(g,1-g,m,1-m)*12);if(!_)return s;const p=g*l-.5,y=Math.max(0,Math.min(f-1,m*f-.5)),S=Math.floor(p),E=Math.floor(y),R=(S+l)%l,M=(S+1)%l,v=E*l,L=Math.min(E+1,f-1)*l,C=p-S,A=y-E,I=(h[v+R]*(1-C)+h[v+M]*C)*(1-A)+(h[L+R]*(1-C)+h[L+M]*C)*A;return s+(I*I/7290-s)*_}const Sy=`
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
`,c3=Sy+`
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
}`,u3=Sy+`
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
}`;function f3(o){const e=new Map,i=new Map,s=new cy,l=new Bu,f=new co(2,2,320,320),d={earth:{value:o},worldDEM:{value:o},tileDEM:{value:o},regionDEM:{value:o},detail:{value:o},tileBox:{value:new tn},regionBox:{value:new tn},east:{value:new ot},north:{value:new ot},front:{value:new ot},extent:{value:new He},tilt:{value:0},strength:{value:0},datum:{value:0},depthScale:{value:0},perspective:{value:0},blend:{value:0}},h=new Qi({uniforms:d,vertexShader:c3,fragmentShader:u3,side:Wi}),g=new Oi(f,h);g.frustumCulled=!1,s.add(g);let m=!1;function _(E){E.map.dispose(),E.photo?.dispose()}function p(E){if(!e.has(E)){if(!i.has(E)){const R=l3(E).then(M=>{if(m){_(M);return}if(E==="kii"||E==="alishan"){const v=yy.find(L=>L.key===E);M.bounds.set(v.left,v.top,v.width,v.height)}if(e.set(E,M),e.size>11){const v=[...e.keys()].find(L=>/^\d+$/.test(L));_(e.get(v)),e.delete(v)}}).catch(()=>{console.warn("Terrain layer unavailable",E)}).finally(()=>i.delete(E));i.set(E,R)}return i.get(E)}}async function y(E,R){const M=new Set,v=new Set;for(let C=0;C<R.length;C++)if(!(R[C]>900))for(const{place:[,,A,I]}of E.slice(C,C+2)){const B=Rx(A,I);B&&v.add(B.key),M.size<8&&M.add(Ax(A,I))}if(!M.size)return;const L=["world",...v,...M];for(let C=0;C<L.length;C+=2)await Promise.all(L.slice(C,C+2).map(p))}function S(E,R,M,v,L,C,A,I){const B=e.get("world"),F=Math.min(L.x,L.y),Y=Math.max(L.x,L.y),U=F*2*jp;if(!B||U>=1650)return null;const D=e.get(Ax(C,A))||B,G=e.get(Rx(C,A,Math.max(.6,Y*Jh*2.7))?.key||"")||B,nt=(O,ft)=>{let V=$h(B,O,ft);return D!==B&&(V=$h(D,O,ft,V)),G!==B&&(V=$h(G,O,ft,V)),V},lt=Ml(Math.log(1650/U)/Math.log(1650/145)),ct=I?lt*.74:0,rt=I?lt*Math.min(7,1.26+U*.027)/jp:0,k=U/1300,ut=(2*nt(A,C)+nt(A+k,C)+nt(A-k,C)+nt(A,C+k)+nt(A,C-k))/6,Z=I?lt/(Y*5.5):0,mt=d;mt.east.value.copy(M),mt.north.value.copy(v),mt.front.value.copy(R),mt.extent.value.copy(L),mt.worldDEM.value=B.map,mt.tileDEM.value=D.map,mt.regionDEM.value=G.map,mt.tileBox.value.copy(D.bounds),mt.regionBox.value.copy(G.bounds),mt.detail.value=G.photo||o,mt.strength.value=rt,mt.tilt.value=ct,mt.datum.value=ut,mt.perspective.value=Z,mt.depthScale.value=5*Y,mt.blend.value=lt,E.render(s,l);const X=Math.cos(ct),pt=Math.sin(ct),bt=O=>nt(Math.atan2(O.x,O.z)*Jh,Math.asin(Math.max(-1,Math.min(1,O.y/O.length())))*Jh);return{height:bt,project:(O,ft,V,it)=>{const Tt=O.length(),Ct=((it??bt(O))-ut)*rt+Math.max(0,Tt-1)*lt,St=1/Math.max(.35,1-(-V*pt+Ct*X)*Z);return{x:ft*St,y:(V*X+Ct*pt)*St}}}}return{prepare:y,render:S,dispose(){m=!0,e.forEach(_),e.clear(),f.dispose(),h.dispose()}}}const My={ratio:"9:16",seconds:15,color:"#ffb438",labels:!0,summary:!0,caption:!0,terrain:!0,detail:1,title:"My journey"},d3=o=>o.ratio==="16:9"?16/9:o.ratio==="1:1"?1:9/16,Xr={lon:0,lat:0,zoom:1},sr=Math.PI/180,fr=(o,e=0,i=1)=>Math.min(i,Math.max(e,o));function qp(o){return o=fr(o),o*o*(3-2*o)}function El(o,e){const i=Math.cos(o*sr);return new ot(i*Math.sin(e*sr),Math.sin(o*sr),i*Math.cos(e*sr))}const h3=o=>El(o[2],o[3]);function or(o,e,i){const s=new ot().crossVectors(o,e);return s.lengthSq()<1e-15&&s.crossVectors(o,Math.abs(o.y)>.99?new ot(1,0,0):new ot(0,1,0)),o.clone().applyAxisAngle(s.normalize(),o.angleTo(e)*fr(i))}function p3(o,e){const i=Fx(o,e),s=o.map(m=>h3(m.place));let l=s.reduce((m,_)=>m.add(_),new ot).normalize();l.length()<.5&&(l=s[0]||El(24,-22)),s.length>1&&l.dot(s[0])<.18&&(l=or(s[0],s[1],.5));const f=Math.max(0,...s.map(m=>l.angleTo(m))),d=s.length>1&&f<.22&&f>0,h=d?Math.min(1450,.51/f):1;if(s.length>1&&!d){const m=or(s[0],s[1],.5),_=or(l,m,.51),p=El(Math.asin(fr(_.y,-1,1))/sr*.61,Math.atan2(_.x,_.z)/sr);p.dot(s[0])>.2&&p.dot(s[1])>.2&&(l=p)}return{legs:o.slice(1).map((m,_)=>{const p=s[_],y=s[_+1],S=zu(o[_].place,m.place),E=m.mode==="Flight"?Math.min(.2,S/36e3):0,R=v=>or(p,y,v).multiplyScalar(1+E*Math.sin(Math.PI*v)),M=Array.from({length:97},(v,L)=>R(L/96));return{a:p,b:y,length:S,path:R,samples:M,dest:m,weight:i.frames[_]}}),points:s,center:l,overviewZoom:h,stops:o,total:Bx(o),timing:i}}function Yp(o,e,i){let s=fr(e,0,i)*30+1e-8,l=0;for(;l<o.legs.length-1&&s>=o.legs[l].weight;)s-=o.legs[l++].weight;const f=o.legs[l],d=f?fr(s/f.weight):0;return{index:l,leg:f,t:qp(d)*.7+d*.3}}function m3(o,e,i,s){const{center:l,legs:f,overviewZoom:d}=o,h=o3(f,d,e,i,s),g=xy(i);return m=>{if(!f.length||m<=0||m>=s)return{aim:l,zoom:d};const _=h(m),p=new ot;for(let C=-8;C<=8;C++){const A=fr(m+C*.034,0,i),{leg:I,t:B}=Yp(o,A,i),F=(1-(C/9)**2)**3;p.addScaledVector(or(I.a,I.b,B),F)}p.normalize();const{leg:y,t:S}=Yp(o,m,i),E=or(y.a,y.b,S),R=E.angleTo(p)*_/.52,M=or(E,p,R<1e-6?1:Math.tanh(R)/R),L=(1-qp(m/g)*qp((s-m)/(s-i)))*Math.min(1,d/_);return{aim:or(M,l,L),zoom:_}}}const g3={vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`};function v3(o,e,i,s,l){o.save(),o.translate(e,i),o.rotate(s),o.scale(l/60,l/60),o.shadowColor="#06102c",o.shadowBlur=6,o.shadowOffsetY=2;const f=new Path2D("M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z");o.fillStyle="white",o.fill(f),o.shadowColor="transparent",o.fillStyle="#bccbe3";for(const h of[-1,1])o.beginPath(),o.roundRect(-2,h*13-1.8,9,3.6,1.5),o.fill();const d=o.createLinearGradient(0,-4,0,4);d.addColorStop(0,"#edf5ff"),d.addColorStop(.43,"#fff"),d.addColorStop(1,"#b6c8df"),o.fillStyle=d,o.beginPath(),o.ellipse(2,0,29,4,0,0,7),o.fill(),o.fillStyle="#142b4f",o.beginPath(),o.ellipse(24,0,1.1,2.3,0,0,7),o.fill(),o.restore()}function ar(o,e,i,s,l,f){o.save(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font="700 "+l+"px Inter, sans-serif",o.shadowColor="#000",o.shadowBlur=l*.36,o.shadowOffsetY=l*.08,o.fillText(e,i,s,f),o.restore()}function _3(){let o=75213;function e(){return o=o*16807%2147483647,o/2147483647}return Array.from({length:1600},()=>[e(),e(),e()**4,e()])}const x3=_3();async function y3(){const o=new a3({antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),e=S=>new hy().loadAsync("./"+S),[i,s]=await Promise.all([e(o.capabilities.maxTextureSize>=8192?"earth.jpg":"earth-small.jpg"),e("clouds.png")]);i.wrapS=s.wrapS=ml,i.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const l=f3(i),f={earth:{value:i},cloud:{value:s},east:{value:new ot},north:{value:new ot},front:{value:new ot},extent:{value:new He}},d=new cy,h=new Bu,g=new co(2,2),m=new Qi({...g3,uniforms:f}),_=new Oi(g,m);_.frustumCulled=!1,d.add(_);let p;function y(S,E,R,M,v=!1,L=Xr){const C=S.getContext("2d",{alpha:!1}),A=S.width,I=S.height,B=A/2,F=I/2,{stops:Y,legs:U,points:D}=E,{end:G,duration:nt}=E.timing,lt=Yp(E,M,nt),{index:ct,leg:rt}=lt,k=v?.46:lt.t;(!p||p.route!==E||p.detail!==R.detail||p.end!==G)&&(p={route:E,detail:R.detail,end:G,sample:m3(E,R.detail,nt,G)});const{aim:ut,zoom:Z}=p.sample(v?0:M),mt=Math.atan2(ut.x,ut.z)/sr+L.lon,X=fr(Math.asin(fr(ut.y,-1,1))/sr+L.lat,-89.98,89.98),pt=f.front.value.copy(El(X,mt)),bt=f.east.value.copy(El(0,mt+90)),le=f.north.value.crossVectors(pt,bt).normalize(),ft=v&&R.ratio==="16:9"?Math.min(A*.89,I*.835):Math.min(A,I),V=ft/600,it=ft*(A<I?.434:.459)*Z*L.zoom;if(f.extent.value.set(B/it,F/it),(o.domElement.width!==A||o.domElement.height!==I)&&o.setSize(A,I,!1),o.getContext().isContextLost())throw Error("Graphics memory unavailable. Reload and try 720p.");S.dataset.zoom=String(Z);const Tt=l.render(o,pt,bt,le,f.extent.value,X,mt,R.terrain);Tt||o.render(d,h);const Lt=(Mt,Gt)=>{const ue=Mt.dot(bt),Se=Mt.dot(le),N=Mt.dot(pt);if(Tt&&N>0&&Math.abs(ue)<4*f.extent.value.x&&Math.abs(Se)<4*f.extent.value.y){const T=Tt.project(Mt,ue,Se,Gt);return{x:B+it*T.x,y:F-it*T.y,z:N}}return{x:B+it*ue,y:F-it*Se,z:N}};if(C.drawImage(o.domElement,0,0,A,I),C.save(),Z<3)for(const[Mt,Gt,ue,Se]of x3){const N=Mt*A,T=Gt*I;if((N-B)**2+(T-F)**2<it*it*1.01)continue;C.fillStyle=Se>.6?"#d4ecff":"#a0c9ff",C.globalAlpha=.16+Se*.62;const $=V*(.35+ue*1.2);C.fillRect(N,T,$,$)}C.restore();const Ct=M>=G&&R.summary&&!v,St=v||M>=nt,jt=R.color,H=Tt?D.map(Tt.height):[],De=(Mt,Gt,ue)=>Lt(Mt,Tt&&U[Gt].dest.mode==="Flight"?H[Gt]*(1-ue)+H[Gt+1]*ue:void 0),ee=rt?De(rt.path(k),ct,k):null;C.lineJoin="round",C.lineCap="round";for(let Mt=0;Mt<U.length;Mt++){const Gt=U[Mt];if(!St&&Mt>ct)break;C.save(),C.globalAlpha=St||Mt===ct?1:.74,C.beginPath();let ue=!1;const Se=!St&&Mt===ct?Math.floor(k*96):96;if(Z>10&&Math.min(pt.angleTo(Gt.a),pt.angleTo(Gt.b))>Gt.length/jp+5*Math.max(f.extent.value.x,f.extent.value.y)){C.restore();continue}for(let N=0;N<=Se;N++){const T=De(Gt.samples[N],Mt,N/96);if(T.z<0){ue=!1;continue}ue?C.lineTo(T.x,T.y):C.moveTo(T.x,T.y),ue=!0}Se<96&&ee&&ue&&ee.z>0&&C.lineTo(ee.x,ee.y),Gt.dest.mode==="Hike"&&C.setLineDash([3*V,5*V]),C.strokeStyle="rgba(6,10,25,.6)",C.lineWidth=4.8*V,C.stroke(),C.strokeStyle=jt,C.shadowColor=jt,C.shadowBlur=6*V,C.lineWidth=3.1*V,C.stroke(),C.restore()}const $t=D.map(Mt=>Lt(Mt)),zt=[],re=Array.from(D.keys()).reverse();St||re.sort((Mt,Gt)=>Math.abs(Mt-ct-1)-Math.abs(Gt-ct-1));for(const Mt of re){const{x:Gt,y:ue,z:Se}=$t[Mt];if(Se<0||!St&&Mt>ct+1||Gt<0||ue<0||Gt>A||ue>I||(C.save(),C.shadowBlur=6*V,C.shadowColor="#04112c",C.beginPath(),C.arc(Gt,ue,6*V,0,Math.PI*2),C.fillStyle=jt,C.fill(),C.lineWidth=2.6*V,C.strokeStyle="#fff",C.stroke(),C.restore(),!R.labels||Ct||!St&&Mt<ct||zt.length>=10))continue;const N=xh(Y[Mt].place),T=(A<I?23:18)*V;C.font="700 "+T+"px Inter, sans-serif";const $=Math.min(C.measureText(N).width/2,A*.18)+9*V,gt=T*.87,Et=Gt<B?-1:1,vt=[[Et*($+7*V),0],[0,-gt-12*V],[0,gt+12*V],[-Et*($+7*V),0]];for(const[qt,Ut]of vt){const kt=Gt+qt,Yt=ue+Ut;if(!(kt<$+V*5||kt>A-$-V*5||Yt<gt||Yt>I-gt)&&!zt.some(At=>Math.abs(kt-At.x)<$+At.dx&&Math.abs(Yt-At.y)<gt+At.dy)&&!$t.some(At=>At.z>=0&&Math.abs(kt-At.x)<$+4*V&&Math.abs(Yt-At.y)<gt)){zt.push({x:kt,y:Yt,dx:$,dy:gt}),C.save(),C.fillStyle="rgba(6,16,35,.84)",C.beginPath(),C.roundRect(kt-$,Yt-gt,2*$,2*gt,8*V),C.fill(),C.restore(),ar(C,N,kt,Yt,T,2*$-14*V);break}}}if(ee&&rt&&ee.z>0&&(!St||v)){const Mt=De(rt.path(Math.min(1,k+.005)),ct,Math.min(1,k+.005)),Gt=De(rt.path(Math.max(0,k-.005)),ct,Math.max(0,k-.005)),ue=Math.atan2(Mt.y-Gt.y,Mt.x-Gt.x);rt.dest.mode==="Flight"?v3(C,ee.x,ee.y,ue,V*53):ar(C,{Train:"🚆",Drive:"🚙",Hike:"🚶",Ferry:"⛴️",Bus:"🚌",Bike:"🚲"}[rt.dest.mode],ee.x,ee.y,V*40,V*60)}if(rt&&!v&&R.caption&&!St){const Mt=C.createLinearGradient(0,0,0,I);Mt.addColorStop(0,"#0108197d"),Mt.addColorStop(.19,"#01081900"),Mt.addColorStop(.7,"#01081900"),Mt.addColorStop(1,"#010819a6"),C.fillStyle=Mt,C.fillRect(0,0,A,I);const Gt=Ix(rt.dest.date,!0);Gt&&ar(C,Gt.toUpperCase(),B,I*.072,V*16,A*.8),ar(C,xh(Y[ct].place)+"  →  "+xh(rt.dest.place),B,I*.86,V*26,A*.9),ar(C,rt.dest.mode+"   ·   "+tp(rt.length*k)+" km",B,I*.916,V*17,A*.86)}Ct&&(C.fillStyle="rgba(4,12,29,.50)",C.fillRect(0,0,A,I),ar(C,R.title||"My journey",B,F-45*V,V*47,A*.86),ar(C,tp(E.total)+" km",B,F+17*V,V*31,A*.85),ar(C,Y.length+" stops    ·    "+U.length+" legs",B,F+62*V,V*20,A*.8))}return{draw:y,prepare(S){return l.prepare(S.stops,S.legs.map(E=>E.length))},dispose(){l.dispose(),g.dispose(),m.dispose(),i.dispose(),s.dispose(),o.dispose()}}}function S3({stops:o,config:e,setConfig:i,onReady:s,blocked:l}){const f=Jt.useRef(null),d=Jt.useRef(null),[h,g]=Jt.useState(),[m,_]=Jt.useState(""),[[p,y],S]=Jt.useState([0,0]),[E,R]=Jt.useState(!1),[M,v]=Jt.useState(!1),[L,C]=Jt.useState(0),[A,I]=Jt.useState(!0),[B,F]=Jt.useState(Xr),[Y,U]=Jt.useState(""),[D,G]=Jt.useState(),nt=Jt.useRef(null),lt=Jt.useMemo(()=>p3(o,{seconds:e.seconds,summary:e.summary}),[o,e.seconds,e.summary]),ct=d3(e),{seconds:rt}=e,k=!!h&&o.length>=2&&!l&&D===lt;Jt.useEffect(()=>{if(!h)return;let X=!0;return h.prepare(lt).then(()=>{X&&G(lt)}),()=>{X=!1}},[h,lt]),Jt.useEffect(()=>{let X=!0,pt;return y3().then(bt=>{X?(g(bt),s(bt),pt=bt):bt.dispose()}).catch(()=>_("The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.")),()=>{X=!1,pt?.dispose()}},[]),Jt.useEffect(()=>{const X=d.current,pt=new ResizeObserver(()=>{const{width:bt,height:le}=X.getBoundingClientRect(),O=bt<620?96:126,ft=Math.min(bt-16,(le-O)*ct),V=Math.max(80,Math.round(ft));S(A&&ct>1?[Math.round(bt),Math.round(le)]:[V,Math.round(V/ct)])});return pt.observe(X),()=>pt.disconnect()},[ct,A]),Jt.useEffect(()=>{v(!1),I(!0),F(Xr),C(0)},[lt,rt]),Jt.useEffect(()=>{l&&(v(!1),U(""))},[l]),Jt.useEffect(()=>{if(!h||!f.current||!p||l)return;const X=f.current,pt=Math.min(2,devicePixelRatio,1920/p,1920/y),bt=Math.round(p*pt),le=Math.round(y*pt);(X.width!==bt||X.height!==le)&&(X.width=bt,X.height=le);try{h.draw(X,lt,e,L,A,B)}catch(O){_(O.message)}},[h,lt,p,y,e,L,A,B,l,D]),Jt.useEffect(()=>{if(!M)return;let X=0;const pt=performance.now()-L*1e3,bt=le=>{const O=Math.min(rt,(le-pt)/1e3);C(O),O>=rt?v(!1):X=requestAnimationFrame(bt)};return X=requestAnimationFrame(bt),()=>cancelAnimationFrame(X)},[M,rt]);function ut(){k&&(M||(L>=rt&&C(0),I(!1),F(Xr)),v(!M))}Jt.useEffect(()=>{function X(bt){bt.key==="Escape"&&(Y?U(""):R(!1)),bt.code==="Space"&&bt.target===document.body&&k&&!document.querySelector("dialog[open]")&&(bt.preventDefault(),ut())}const pt=bt=>{bt.target.closest(".tools")||U("")};return document.addEventListener("keydown",X),document.addEventListener("pointerdown",pt),()=>{document.removeEventListener("keydown",X),document.removeEventListener("pointerdown",pt)}});function Z(X){U(Y===X?"":X)}function mt(X){i({...e,...X}),U("")}return z.jsxs("section",{ref:d,className:"stage "+(ct<1?"vertical ":"")+(E?"expanded":""),"aria-label":"Video preview",children:[z.jsxs("div",{className:"tools",children:[z.jsxs("div",{className:"pop",children:[z.jsxs("button",{className:"glass","aria-label":"Aspect ratio","aria-expanded":Y==="ratio",onClick:()=>Z("ratio"),children:[ct===1?z.jsx(PE,{}):ct>1?z.jsx(ME,{}):z.jsx(TE,{}),e.ratio,z.jsx(Au,{})]}),Y==="ratio"&&z.jsx("div",{className:"dropdown",children:["16:9","9:16","1:1"].map((X,pt)=>z.jsxs("button",{onClick:()=>mt({ratio:X}),children:[["Landscape","Portrait","Square"][pt]," ",X," ",e.ratio===X&&z.jsx(fl,{})]},X))})]}),z.jsxs("div",{className:"pop",children:[z.jsxs("button",{className:"glass","aria-label":"Video duration","aria-expanded":Y==="duration",onClick:()=>Z("duration"),children:[z.jsx(q1,{}),rt===60?"1 min":rt+"s",z.jsx(Au,{})]}),Y==="duration"&&z.jsx("div",{className:"dropdown durations",children:VE.map(X=>z.jsxs("button",{"aria-label":X+" seconds","aria-pressed":rt===X,onClick:()=>mt({seconds:X}),children:[X===60?"1 min":X+"s"," ",rt===X&&z.jsx(fl,{})]},X))})]}),z.jsxs("div",{className:"pop last",children:[z.jsxs("button",{className:"glass","aria-label":"Customize video","aria-expanded":Y==="style",onClick:()=>Z("style"),children:[z.jsx(NE,{}),z.jsx("span",{children:"Customize"})]}),Y==="style"&&z.jsxs("div",{className:"dropdown right settings",children:[z.jsx("b",{children:"Route color"}),z.jsx("div",{className:"colors",children:["#ffb438","#57d9ff","#fc6978","#63edb3","#ffffff"].map((X,pt)=>z.jsx("button",{"aria-label":["Gold","Ice","Coral","Mint","White"][pt],onClick:()=>i({...e,color:X}),style:{background:X},children:X===e.color&&z.jsx(fl,{})},X))}),z.jsxs("label",{children:["Local zoom",z.jsxs("select",{"aria-label":"Local zoom",value:e.detail,onChange:X=>i({...e,detail:Number(X.target.value)}),children:[z.jsx("option",{value:"0.65",children:"Wide"}),z.jsx("option",{value:"1",children:"Close"}),z.jsx("option",{value:"1.35",children:"Extra close"})]})]}),z.jsxs("label",{children:["3D terrain",z.jsx("input",{type:"checkbox",checked:e.terrain,onChange:()=>i({...e,terrain:!e.terrain})})]}),["labels","caption","summary"].map((X,pt)=>z.jsxs("label",{children:[["Place labels","Travel details","End card"][pt],z.jsx("input",{type:"checkbox",checked:e[X],onChange:()=>i({...e,[X]:!e[X]})})]},X)),e.summary&&z.jsx("input",{"aria-label":"End card title",value:e.title,maxLength:45,placeholder:"My journey",onChange:X=>i({...e,title:X.target.value})}),z.jsx("button",{className:"done",onClick:()=>U(""),children:"Done"})]})]})]}),z.jsx("canvas",{ref:f,"aria-label":"Animated globe. Drag to look around.",className:ct<1?"portrait":A&&ct>1?"poster":"",style:{width:p,height:y},onPointerDown:X=>{!k&&o.length>0||(v(!1),nt.current=[X.clientX,X.clientY],X.currentTarget.setPointerCapture(X.pointerId))},onLostPointerCapture:()=>nt.current=null,onPointerMove:X=>{if(!nt.current)return;const[pt,bt]=nt.current;nt.current=[X.clientX,X.clientY];const le=140/Math.min(p,y)/Number(X.currentTarget.dataset.zoom||1);F(O=>({...O,lon:O.lon-(X.clientX-pt)*le,lat:Math.min(145,Math.max(-145,O.lat+(X.clientY-bt)*le))}))}}),h&&D!==lt&&!l&&z.jsxs("div",{className:"terrain-status",children:[z.jsx(b_,{className:"spin"}),"Loading terrain"]}),(!h||m)&&z.jsx("div",{className:"loading",children:m||z.jsxs(z.Fragment,{children:[z.jsx(b_,{className:"spin"}),"Loading globe"]})}),(B!==Xr||!A&&!M)&&z.jsxs("button",{className:"glass reset",onClick:()=>{F(Xr),I(!0),v(!1),C(0)},children:[z.jsx(zx,{}),"Reset view"]}),z.jsxs("div",{className:"player",children:[z.jsx("button",{className:"play",onClick:ut,"aria-label":M?"Pause":"Play",disabled:!k,children:M?z.jsx(mE,{fill:"currentColor"}):z.jsx(xE,{fill:"currentColor"})}),z.jsxs("div",{className:"timer",children:[R_(L)," ",z.jsx("span",{children:"/"})," ",z.jsx("span",{children:R_(rt)})]}),z.jsx("input",{type:"range","aria-label":"Timeline",min:0,max:rt,step:1/30,value:L,disabled:!k,style:{background:"linear-gradient(90deg,white "+L/rt*100+"%,#ffffff40 0)"},onChange:X=>{v(!1),F(Xr),I(!1),C(+X.target.value)}}),z.jsx("button",{className:"icon","aria-label":E?"Exit full screen":"Full screen",onClick:()=>R(!E),children:E?z.jsx(hE,{}):z.jsx(fE,{})})]})]})}const wx=[vE,BE,P1,eE,DE,N1,D1],Ey="wayfare.editor.1";function M3(){try{const o=JSON.parse(localStorage.getItem(Ey)||"null");if(o&&Array.isArray(o.stops)&&o.stops.length<=pl)return o}catch{}return{stops:Ou,config:My}}const Dx=M3();function Ty({p:o}){const[e,i]=Jt.useState(!1);return o[1]&&!e?z.jsx("img",{className:"flag",alt:"",src:"./flags/"+o[1].toLowerCase()+".svg",onError:()=>i(!0)}):z.jsx(Ru,{className:"pin"})}function ul({title:o,children:e,close:i}){const s=Jt.useRef(null);return Jt.useEffect(()=>{s.current?.showModal(),s.current?.querySelector("[data-focus]")?.focus()},[]),z.jsx("dialog",{ref:s,onCancel:l=>{l.preventDefault(),i()},onClick:l=>{l.target===s.current&&i()},"aria-label":o,children:z.jsxs("div",{className:"modal",children:[z.jsxs("div",{className:"between",children:[z.jsx("h2",{children:o}),z.jsx("button",{className:"icon","aria-label":"Close",onClick:i,children:z.jsx(Px,{})})]}),e]})})}function E3({stop:o,choose:e,ready:i}){const[s,l]=Jt.useState(""),[f,d]=Jt.useState(o?.date||""),[h,g]=Jt.useState(0),[m,_]=Jt.useState(!!o&&dl(o.place)),[p,y]=Jt.useState(o?Du(o.place):""),[S,E]=Jt.useState(o?hl(o.place):""),[R,M]=Jt.useState(""),v=Jt.useRef(""),L=s?Vx(s):[...o?[o.place]:[],...Ou.map(A=>A.place).filter(A=>A[0]!==o?.place[0])],C=A=>e({place:A,date:f,mode:o?.mode||"Flight",speed:o?.speed??1});return z.jsxs(z.Fragment,{children:[z.jsxs("div",{className:"choice picker-choice",children:[z.jsxs("button",{className:m?"":"on","aria-pressed":!m,onClick:()=>_(!1),children:[z.jsx(A_,{}),"Search"]}),z.jsxs("button",{className:m?"on":"","aria-pressed":m,onClick:()=>{if(!m&&s.trim()&&s!==v.current){v.current=s;const A=L[0];if(A&&dl(A))y(Du(A)),E(hl(A));else{const[I,B]=s.split("@");y(I.trim()),E(B?.trim()||"")}M("")}_(!0)},children:[z.jsx(Ru,{}),"GPS coordinates"]})]}),m?z.jsxs("form",{className:"gps",onChange:()=>M(""),onSubmit:A=>{A.preventDefault();try{C(ep(p,S))}catch(I){M(I.message)}},children:[z.jsxs("label",{children:["Place name (optional)",z.jsx("input",{"data-focus":!0,autoFocus:!0,autoComplete:"off",value:p,onChange:A=>y(A.target.value),placeholder:"16th St. Mission, US"})]}),z.jsxs("label",{children:["Latitude, longitude",z.jsx("input",{required:!0,autoComplete:"off",value:S,onChange:A=>E(A.target.value),placeholder:"37.765062, -122.419694","aria-describedby":"gps-help"})]}),z.jsx("small",{id:"gps-help",children:"Paste decimal coordinates from a map. Use a minus sign for south or west."}),R&&z.jsx("p",{className:"error",role:"alert",children:R}),z.jsxs("label",{className:"datefield",children:["Arrival date (optional)",z.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),z.jsxs("button",{className:"primary wide",type:"submit",children:[z.jsx(Ru,{}),o?"Save changes":"Add GPS stop"]})]}):z.jsxs(z.Fragment,{children:[z.jsxs("div",{className:"search",children:[z.jsx(A_,{}),z.jsx("input",{"data-focus":!0,placeholder:"City, airport code or landmark",autoComplete:"off",value:s,"aria-label":"Search places",onChange:A=>{l(A.target.value),g(0)},onKeyDown:A=>{if(A.key==="Enter"&&L[h]&&C(L[h]),A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();const I=Math.max(0,Math.min(L.length-1,h+(A.key==="ArrowDown"?1:-1)));g(I),document.getElementById("hit"+I)?.scrollIntoView({block:"nearest"})}}})]}),z.jsxs("label",{className:"datefield",children:["Arrival date (optional)",z.jsx("input",{type:"date",value:f,onChange:A=>d(A.target.value)})]}),z.jsx("small",{children:s?"Search results":o?"Current stop and suggestions":"Suggestions"}),z.jsxs("div",{className:"results",children:[L.map((A,I)=>z.jsxs("button",{id:"hit"+I,className:h===I?"picked":"",onClick:()=>C(A),children:[z.jsx(Ty,{p:A},A[1]),z.jsxs("div",{children:[z.jsxs("strong",{children:[A[0]," ",A[5]&&" · "+A[5]]}),z.jsx("span",{children:dl(A)?hl(A):(A[6]?A[6]+", ":A[4]?A[4]+", ":"")+Zp(A[1])})]}),z.jsx(Ox,{})]},I+A[0])),!L.length&&z.jsx("p",{children:i==="loading"?"Loading cities…":i==="failed"?"The place index could not load. Reload or enter coordinates.":"No match. Choose GPS coordinates above to place this stop."})]}),z.jsxs("p",{className:"hint",children:["You can also paste a name and coordinates here, like ",z.jsx("b",{children:"Mt Fuji @ 35.36, 138.73"}),"."]})]})]})}function T3({renderer:o,stops:e,config:i,close:s}){const[l,f]=Jt.useState(1080),[d,h]=Jt.useState(-1),[g,m]=Jt.useState(""),[_,p]=Jt.useState(),y=Jt.useRef(null),S=Jt.useRef("");Jt.useEffect(()=>()=>{y.current?.abort(),URL.revokeObjectURL(S.current)},[]);async function E(){m(""),h(0);const v=new AbortController;y.current=v;try{await document.fonts.ready;const{renderMovie:L}=await l1(async()=>{const{renderMovie:I}=await import("./export-Cx9__Ial.js");return{renderMovie:I}},[],import.meta.url),{blob:C,type:A}=await L(o,e,i,l,v.signal,h);if(v.signal.aborted)return;S.current=URL.createObjectURL(C),p({url:S.current,type:A,size:C.size})}catch(L){v.signal.aborted||(m(L.message||"Export failed. Try 720p."),h(-1))}}const R=i.ratio==="16:9",M=l===1080?1920:1280;return z.jsxs(ul,{title:_?"Your video is ready":d<0?"Export video":"Creating your video",close:s,children:[z.jsxs("p",{children:[R?M:l," × ",i.ratio==="9:16"?M:l,"  ·  ",i.seconds," ","seconds  ·  30 fps"]}),_?z.jsxs(z.Fragment,{children:[z.jsx("video",{controls:!0,playsInline:!0,src:_.url}),z.jsxs("a",{className:"primary wide",download:"wayfare-"+l+"p."+_.type,href:_.url,children:[z.jsx(Lx,{})," Download ",_.type.toUpperCase()," · ",(_.size/1e6).toFixed(1)," MB"]})]}):d<0?z.jsxs(z.Fragment,{children:[z.jsx("div",{className:"choice",children:[1080,720].map(v=>z.jsxs("button",{onClick:()=>f(v),className:l===v?"on":"",children:[v,"p ",v===1080?"Full HD":"HD"]},v))}),z.jsx("p",{children:"Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your browser lacks H.264 encoding."}),g&&z.jsx("p",{className:"error",role:"alert",children:g}),z.jsxs("button",{className:"primary wide",onClick:E,children:["Create video ",z.jsx(Nx,{})]})]}):z.jsxs(z.Fragment,{children:[z.jsx("progress",{value:d,max:"1"}),z.jsxs("p",{"aria-live":"polite",children:[Math.floor(d*100),"% complete. Keep this tab open."]}),z.jsx("button",{className:"secondary wide",onClick:s,children:"Cancel export"})]})]})}function b3(){const[o,e]=Jt.useState(Dx.stops),[i,s]=Jt.useState({...My,...Dx.config}),l=Jt.useMemo(()=>Fx(o,i),[o,i.seconds,i.summary]),[f,d]=Jt.useState(),[h,g]=Jt.useState("loading"),[m,_]=Jt.useState(""),[p,y]=Jt.useState(""),[S,E]=Jt.useState(0),[R,M]=Jt.useState(!1),[v,L]=Jt.useState(""),[C,A]=Jt.useState(""),[I,B]=Jt.useState(""),F=Jt.useRef(-1),Y=Jt.useRef(null),[U,D]=Jt.useState(!0);Jt.useEffect(()=>{qE().then(()=>g("ok")).catch(()=>g("failed"))},[]),Jt.useEffect(()=>{try{localStorage.setItem(Ey,JSON.stringify({stops:o,config:i}))}catch{D(!1)}},[o,i]),Jt.useEffect(()=>{function X(bt){bt.target.closest("[data-popup]")||y("")}const pt=bt=>{bt.key==="Escape"&&y("")};return document.addEventListener("pointerdown",X),document.addEventListener("keydown",pt),()=>{document.removeEventListener("pointerdown",X),document.removeEventListener("keydown",pt)}},[]);function G(X=""){y(""),B(""),_(X)}function nt(X){y(p===X?"":X)}function lt(X){e(X),y(""),M(!1),A(""),L(""),G()}function ct(X){E(X),G("search")}function rt(X,pt){const bt=o.slice();bt[X]=pt,e(bt),y("")}function k(X,pt){if(X<0||pt<0||pt>=o.length||X===pt)return;const bt=[...o];bt.splice(pt,0,...bt.splice(X,1)),e(bt),y("")}async function ut(X){try{await navigator.clipboard.writeText(X),B("Copied"),setTimeout(()=>B(""),2200)}catch{document.querySelector("dialog textarea")?.select(),B("Selected — use Copy")}}const Z=z.jsxs("button",{className:"ai",onClick:()=>G("ai"),children:[z.jsx("span",{className:"magic",children:z.jsx(OE,{})}),z.jsxs("span",{children:[z.jsx("strong",{children:"Get AI prompt"}),z.jsx("small",{children:"Turn travel notes into an itinerary"})]}),z.jsx(H1,{})]}),mt=()=>G();return z.jsxs(z.Fragment,{children:[z.jsxs("header",{children:[z.jsxs("div",{className:"brand",children:[z.jsx("img",{src:"./mark.svg",alt:""}),"Wayfare"]}),z.jsxs("div",{className:"actions",children:[z.jsxs("button",{className:"help","aria-label":"How it works",onClick:()=>G("help"),children:[z.jsx(V1,{}),z.jsx("span",{children:"How it works"})]}),z.jsxs("button",{className:"primary export",disabled:!f||o.length<2,onClick:()=>G("export"),children:[z.jsx(Lx,{}),"Export video"]})]})]}),z.jsxs("main",{children:[z.jsxs("aside",{children:[z.jsxs("div",{className:"head",children:[z.jsxs("div",{className:"between",children:[z.jsx("h1",{children:"Your itinerary"}),z.jsxs("div",{className:"pop","data-popup":!0,children:[z.jsx("button",{className:"icon","aria-label":"Itinerary options",onClick:()=>nt("options"),children:z.jsx(Q1,{})}),p==="options"&&z.jsxs("div",{className:"dropdown right",children:[z.jsxs("button",{onClick:()=>G("text"),disabled:!o.length,children:[z.jsx($1,{}),"View as text"]}),z.jsxs("button",{onClick:()=>G("reset"),children:[z.jsx(zx,{}),"Restore example"]}),z.jsxs("button",{onClick:()=>G("clear"),disabled:!o.length,children:[z.jsx(HE,{}),"Clear itinerary"]})]})]})]}),z.jsxs("div",{className:"stats",children:[o.length," ",o.length===1?"stop":"stops",z.jsx("i",{}),tp(Bx(o))," km"]}),z.jsxs("div",{className:"choice",children:[z.jsxs("button",{className:R?"":"on",onClick:()=>M(!1),children:[z.jsx(oE,{}),"Manual"]}),z.jsxs("button",{className:R?"on":"",onClick:()=>M(!0),children:[z.jsx(X1,{}),"Paste itinerary"]})]})]}),z.jsx("div",{className:"scroll",ref:Y,children:R?z.jsxs("div",{className:"paste",children:[z.jsx("h3",{children:"Paste your route"}),z.jsxs("p",{children:["Enter cities or airport codes separated by arrows, or paste the output from the"," ",z.jsx("button",{className:"inline",onClick:()=>G("ai"),children:"AI prompt"}),"."]}),z.jsx("textarea",{autoFocus:!0,"aria-label":"Itinerary text",placeholder:`New York → London → Rome → Cairo

Or one stop per line
`+np,value:v,onChange:X=>{L(X.target.value),A("")}}),z.jsxs("div",{className:"between",children:[z.jsx("button",{className:"link",onClick:()=>{L(np),A("")},children:"Use example"}),z.jsx("button",{className:"link",onClick:()=>{L(Jc(o)),A("")},children:"Use current stops"})]}),C&&z.jsx("p",{className:"error",role:"alert",children:C}),z.jsxs("button",{className:"primary wide",disabled:!v.trim()||h==="loading",onClick:()=>{try{lt(WE(v))}catch(X){A(X.message)}},children:["Replace itinerary ",z.jsx(Nx,{})]}),z.jsxs("p",{className:"hint",children:["For a custom stop, use ",z.jsx("b",{children:"Name @ latitude, longitude"}),". For example",z.jsx("br",{}),z.jsx("b",{children:"| 16th St. Mission, US @ 37.765062, -122.419694 | Train"})]})]}):z.jsxs(z.Fragment,{children:[!o.length&&z.jsxs("div",{className:"empty",children:[z.jsx(Ru,{}),z.jsx("h3",{children:"Where are you starting?"}),z.jsx("p",{children:"Add a city or airport, then choose your next stop."})]}),z.jsx("div",{className:"route",children:o.map((X,pt)=>{const bt=X.place,le=wx[Cu.indexOf(X.mode)];return z.jsxs("div",{className:"stop",onDragOver:O=>O.preventDefault(),onDrop:O=>{O.preventDefault(),k(F.current,pt),F.current=-1},children:[pt>0&&z.jsxs("div",{className:"leg",children:[z.jsxs("div",{className:"pop","data-popup":!0,children:[z.jsxs("button",{className:"travel","aria-label":"Travel to "+bt[0],onClick:()=>nt("leg"+pt),children:[z.jsx(le,{}),X.mode,z.jsx(Au,{})]}),p==="leg"+pt&&z.jsx("div",{className:"dropdown methods "+(pt>=3?"up":""),children:Cu.map((O,ft)=>{const V=wx[ft];return z.jsxs("button",{onClick:()=>rt(pt,{...X,mode:O}),children:[z.jsx(V,{}),O,O===X.mode&&z.jsx(fl,{})]},O)})})]}),z.jsx("span",{className:"leg-divider"}),z.jsxs("label",{className:"speed "+((X.speed??1)!==1?"adjusted":""),title:"Speed relative to other legs. The total video length stays fixed.",children:[z.jsx(iE,{}),X.speed??1,"×",z.jsx(Au,{}),z.jsx("select",{"aria-label":"Speed to "+bt[0]+" (leg "+pt+")",value:X.speed??1,onChange:O=>rt(pt,{...X,speed:Number(O.target.value)}),children:Lu.map(O=>z.jsxs("option",{value:O,children:[O,"×"]},O))})]}),z.jsx("span",{className:"leg-time",title:l.frames[pt-1]+" frames at 30 fps",children:l.frames[pt-1]<3?l.frames[pt-1]+"f":(l.frames[pt-1]/30).toFixed(1)+"s"})]}),z.jsxs("div",{className:"entry",children:[z.jsxs("div",{className:"pop handle","data-popup":!0,children:[z.jsx("button",{draggable:!0,"aria-label":"Move "+bt[0],title:"Drag or move stop",onClick:()=>nt("move"+pt),onDragStart:O=>{F.current=pt,O.dataTransfer.setData("text/plain",String(pt))},onDragEnd:()=>F.current=-1,children:z.jsx(rE,{})}),p==="move"+pt&&z.jsxs("div",{className:"dropdown "+(pt>=3?"up":""),children:[z.jsxs("button",{disabled:!pt,onClick:()=>k(pt,pt-1),children:[z.jsx(C1,{}),"Move up"]}),z.jsxs("button",{disabled:pt===o.length-1,onClick:()=>k(pt,pt+1),children:[z.jsx(b1,{}),"Move down"]})]})]}),z.jsxs("button",{className:"place",onClick:()=>ct(pt),children:[z.jsx(Ty,{p:bt},bt[1]),z.jsxs("div",{children:[z.jsxs("strong",{children:[bt[0],bt[5]?" · "+bt[5]:""]}),z.jsx("span",{children:dl(bt)?hl(bt):Zp(bt[1])})]})]}),z.jsxs("label",{className:"date",title:"Edit arrival date",children:[z.jsx(O1,{}),Ix(X.date)||"Date",z.jsx("input",{type:"date",value:X.date,"aria-label":bt[0]+" date",onClick:O=>{try{O.currentTarget.showPicker()}catch{}},onChange:O=>rt(pt,{...X,date:O.target.value})})]}),z.jsx("button",{className:"icon remove","aria-label":"Remove "+bt[0],onClick:()=>e(o.filter((O,ft)=>pt!==ft)),children:z.jsx(Px,{})})]})]},pt)})}),z.jsxs("button",{className:"add",disabled:o.length>=pl,onClick:()=>ct(o.length),children:[z.jsx(Ox,{}),o.length>=pl?"120 stop limit":"Add stop"]})]})}),z.jsxs("div",{className:"foot",children:[Z,!U&&z.jsx("small",{children:"Local saving is unavailable in this browser."})]})]}),z.jsx(S3,{stops:o,config:i,setConfig:s,onReady:d,blocked:m==="export"})]}),m==="search"&&z.jsx(ul,{title:S===o.length?"Add stop":"Edit stop",close:mt,children:z.jsx(E3,{ready:h,stop:o[S],choose:X=>{const pt=S===o.length;rt(S,X),mt(),pt&&requestAnimationFrame(()=>Y.current?.scrollTo({top:Y.current.scrollHeight,behavior:"smooth"}))}})}),(m==="ai"||m==="text")&&z.jsxs(ul,{title:m==="ai"?"Get AI prompt":"Your itinerary as text",close:mt,children:[z.jsx("p",{children:m==="ai"?"Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.":"Save a copy of these lines to import your trip on another device."}),z.jsx("textarea",{readOnly:!0,className:"prompt","aria-label":"Copyable text",onClick:X=>X.currentTarget.select(),value:m==="ai"?w_:Jc(o)}),z.jsxs("div",{className:"buttons",children:[z.jsx("button",{className:"secondary",onClick:()=>{m==="text"&&L(Jc(o)),M(!0),mt(),requestAnimationFrame(()=>document.querySelector(".paste textarea")?.focus())},children:"Paste itinerary"}),z.jsxs("button",{className:"primary",onClick:()=>ut(m==="ai"?w_:Jc(o)),children:[I?z.jsx(fl,{}):z.jsx(W1,{}),I||(m==="ai"?"Copy prompt":"Copy text")]})]})]}),m==="help"&&z.jsxs(ul,{title:"How it works",close:mt,children:[z.jsx("h3",{children:"1. Build your route"}),z.jsx("p",{children:"Select a sample city to change it, or clear the example in the itinerary menu. Add dates, drag stops to reorder, and choose how you traveled between them. A slower speed gives that leg more time within the selected duration. Changing every speed by the same factor leaves the timing unchanged."}),z.jsxs("p",{children:["For a station, trailhead or other precise stop, choose ",z.jsx("b",{children:"GPS coordinates"})," when adding or editing a stop. You can also paste ",z.jsx("b",{children:"Name, US @ latitude, longitude"}),". The country code is optional. The coordinates stay in your browser and are included when you copy the itinerary."]}),z.jsx("h3",{children:"2. Preview your journey"}),z.jsx("p",{children:"Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your route during playback and export. Routes and distances use direct arcs, including ground travel. Short trips zoom in automatically. Adjust local zoom and 3D terrain in Customize."}),z.jsx("h3",{children:"3. Download your video"}),z.jsx("p",{children:"New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2 and WebCodecs."}),z.jsxs("p",{className:"privacy",children:[z.jsx(CE,{}),"Your edits are stored in this browser. Wayfare does not upload your route or video."]}),z.jsxs("small",{children:["Imagery by NASA Earth Observatory and modified Copernicus Sentinel data (2026). Terrain from NOAA ETOPO and Mapzen."," ",z.jsx("a",{href:"./notices.txt",target:"_blank",rel:"noreferrer",children:"Credits"}),". Locations from"," ",z.jsx("a",{href:"https://www.geonames.org/",target:"_blank",rel:"noreferrer",children:"GeoNames"})," ","(adapted under ",z.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",children:"CC BY 4.0"}),") and OurAirports."]}),z.jsx("button",{className:"primary wide",onClick:mt,children:"Got it"})]}),(m==="clear"||m==="reset")&&z.jsxs(ul,{title:m==="clear"?"Clear itinerary?":"Restore example?",close:mt,children:[z.jsx("p",{children:"This will replace all stops and any text you have pasted."}),z.jsxs("div",{className:"buttons",children:[z.jsx("button",{className:"secondary",onClick:mt,children:"Cancel"}),z.jsx("button",{className:"primary",onClick:()=>lt(m==="clear"?[]:Ou),children:m==="clear"?"Clear itinerary":"Restore example"})]})]}),m==="export"&&f&&z.jsx(T3,{renderer:f,config:i,stops:o,close:mt})]})}_1.createRoot(document.getElementById("root")).render(z.jsx(b3,{}));export{d3 as a,p3 as i};
