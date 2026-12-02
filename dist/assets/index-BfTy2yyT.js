var hd=Object.defineProperty;var xd=(e,t,n)=>t in e?hd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Na=(e,t,n)=>xd(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function gd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Uo={exports:{}},ql={},Qo={exports:{}},O={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yr=Symbol.for("react.element"),yd=Symbol.for("react.portal"),vd=Symbol.for("react.fragment"),wd=Symbol.for("react.strict_mode"),jd=Symbol.for("react.profiler"),kd=Symbol.for("react.provider"),bd=Symbol.for("react.context"),Nd=Symbol.for("react.forward_ref"),Sd=Symbol.for("react.suspense"),_d=Symbol.for("react.memo"),Cd=Symbol.for("react.lazy"),Sa=Symbol.iterator;function Ed(e){return e===null||typeof e!="object"?null:(e=Sa&&e[Sa]||e["@@iterator"],typeof e=="function"?e:null)}var Bo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wo=Object.assign,Ho={};function Cn(e,t,n){this.props=e,this.context=t,this.refs=Ho,this.updater=n||Bo}Cn.prototype.isReactComponent={};Cn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Cn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vo(){}Vo.prototype=Cn.prototype;function Ni(e,t,n){this.props=e,this.context=t,this.refs=Ho,this.updater=n||Bo}var Si=Ni.prototype=new Vo;Si.constructor=Ni;Wo(Si,Cn.prototype);Si.isPureReactComponent=!0;var _a=Array.isArray,Go=Object.prototype.hasOwnProperty,_i={current:null},Ko={key:!0,ref:!0,__self:!0,__source:!0};function Yo(e,t,n){var r,l={},i=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(i=""+t.key),t)Go.call(t,r)&&!Ko.hasOwnProperty(r)&&(l[r]=t[r]);var o=arguments.length-2;if(o===1)l.children=n;else if(1<o){for(var u=Array(o),c=0;c<o;c++)u[c]=arguments[c+2];l.children=u}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)l[r]===void 0&&(l[r]=o[r]);return{$$typeof:yr,type:e,key:i,ref:a,props:l,_owner:_i.current}}function Rd(e,t){return{$$typeof:yr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ci(e){return typeof e=="object"&&e!==null&&e.$$typeof===yr}function Id(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ca=/\/+/g;function Yl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Id(""+e.key):t.toString(36)}function Gr(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(i){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case yr:case yd:a=!0}}if(a)return a=e,l=l(a),e=r===""?"."+Yl(a,0):r,_a(l)?(n="",e!=null&&(n=e.replace(Ca,"$&/")+"/"),Gr(l,t,n,"",function(c){return c})):l!=null&&(Ci(l)&&(l=Rd(l,n+(!l.key||a&&a.key===l.key?"":(""+l.key).replace(Ca,"$&/")+"/")+e)),t.push(l)),1;if(a=0,r=r===""?".":r+":",_a(e))for(var o=0;o<e.length;o++){i=e[o];var u=r+Yl(i,o);a+=Gr(i,t,n,u,l)}else if(u=Ed(e),typeof u=="function")for(e=u.call(e),o=0;!(i=e.next()).done;)i=i.value,u=r+Yl(i,o++),a+=Gr(i,t,n,u,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function Sr(e,t,n){if(e==null)return e;var r=[],l=0;return Gr(e,r,"","",function(i){return t.call(n,i,l++)}),r}function qd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me={current:null},Kr={transition:null},Md={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:Kr,ReactCurrentOwner:_i};function Xo(){throw Error("act(...) is not supported in production builds of React.")}O.Children={map:Sr,forEach:function(e,t,n){Sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Sr(e,function(){t++}),t},toArray:function(e){return Sr(e,function(t){return t})||[]},only:function(e){if(!Ci(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};O.Component=Cn;O.Fragment=vd;O.Profiler=jd;O.PureComponent=Ni;O.StrictMode=wd;O.Suspense=Sd;O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Md;O.act=Xo;O.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Wo({},e.props),l=e.key,i=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,a=_i.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in t)Go.call(t,u)&&!Ko.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&o!==void 0?o[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){o=Array(u);for(var c=0;c<u;c++)o[c]=arguments[c+2];r.children=o}return{$$typeof:yr,type:e.type,key:l,ref:i,props:r,_owner:a}};O.createContext=function(e){return e={$$typeof:bd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:kd,_context:e},e.Consumer=e};O.createElement=Yo;O.createFactory=function(e){var t=Yo.bind(null,e);return t.type=e,t};O.createRef=function(){return{current:null}};O.forwardRef=function(e){return{$$typeof:Nd,render:e}};O.isValidElement=Ci;O.lazy=function(e){return{$$typeof:Cd,_payload:{_status:-1,_result:e},_init:qd}};O.memo=function(e,t){return{$$typeof:_d,type:e,compare:t===void 0?null:t}};O.startTransition=function(e){var t=Kr.transition;Kr.transition={};try{e()}finally{Kr.transition=t}};O.unstable_act=Xo;O.useCallback=function(e,t){return me.current.useCallback(e,t)};O.useContext=function(e){return me.current.useContext(e)};O.useDebugValue=function(){};O.useDeferredValue=function(e){return me.current.useDeferredValue(e)};O.useEffect=function(e,t){return me.current.useEffect(e,t)};O.useId=function(){return me.current.useId()};O.useImperativeHandle=function(e,t,n){return me.current.useImperativeHandle(e,t,n)};O.useInsertionEffect=function(e,t){return me.current.useInsertionEffect(e,t)};O.useLayoutEffect=function(e,t){return me.current.useLayoutEffect(e,t)};O.useMemo=function(e,t){return me.current.useMemo(e,t)};O.useReducer=function(e,t,n){return me.current.useReducer(e,t,n)};O.useRef=function(e){return me.current.useRef(e)};O.useState=function(e){return me.current.useState(e)};O.useSyncExternalStore=function(e,t,n){return me.current.useSyncExternalStore(e,t,n)};O.useTransition=function(){return me.current.useTransition()};O.version="18.3.1";Qo.exports=O;var b=Qo.exports;const Td=gd(b);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zd=b,Ld=Symbol.for("react.element"),Pd=Symbol.for("react.fragment"),Ad=Object.prototype.hasOwnProperty,Od=zd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Dd={key:!0,ref:!0,__self:!0,__source:!0};function Zo(e,t,n){var r,l={},i=null,a=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Ad.call(t,r)&&!Dd.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:Ld,type:e,key:i,ref:a,props:l,_owner:Od.current}}ql.Fragment=Pd;ql.jsx=Zo;ql.jsxs=Zo;Uo.exports=ql;var s=Uo.exports,Rs={},Jo={exports:{}},_e={},eu={exports:{}},tu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(R,T){var P=R.length;R.push(T);e:for(;0<P;){var X=P-1>>>1,ne=R[X];if(0<l(ne,T))R[X]=T,R[P]=ne,P=X;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var T=R[0],P=R.pop();if(P!==T){R[0]=P;e:for(var X=0,ne=R.length,br=ne>>>1;X<br;){var Mt=2*(X+1)-1,Kl=R[Mt],Tt=Mt+1,Nr=R[Tt];if(0>l(Kl,P))Tt<ne&&0>l(Nr,Kl)?(R[X]=Nr,R[Tt]=P,X=Tt):(R[X]=Kl,R[Mt]=P,X=Mt);else if(Tt<ne&&0>l(Nr,P))R[X]=Nr,R[Tt]=P,X=Tt;else break e}}return T}function l(R,T){var P=R.sortIndex-T.sortIndex;return P!==0?P:R.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var a=Date,o=a.now();e.unstable_now=function(){return a.now()-o}}var u=[],c=[],m=1,x=null,p=3,g=!1,v=!1,j=!1,S=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(R){for(var T=n(c);T!==null;){if(T.callback===null)r(c);else if(T.startTime<=R)r(c),T.sortIndex=T.expirationTime,t(u,T);else break;T=n(c)}}function w(R){if(j=!1,h(R),!v)if(n(u)!==null)v=!0,Pe(y);else{var T=n(c);T!==null&&Gl(w,T.startTime-R)}}function y(R,T){v=!1,j&&(j=!1,d(q),q=-1),g=!0;var P=p;try{for(h(T),x=n(u);x!==null&&(!(x.expirationTime>T)||R&&!A());){var X=x.callback;if(typeof X=="function"){x.callback=null,p=x.priorityLevel;var ne=X(x.expirationTime<=T);T=e.unstable_now(),typeof ne=="function"?x.callback=ne:x===n(u)&&r(u),h(T)}else r(u);x=n(u)}if(x!==null)var br=!0;else{var Mt=n(c);Mt!==null&&Gl(w,Mt.startTime-T),br=!1}return br}finally{x=null,p=P,g=!1}}var N=!1,I=null,q=-1,C=5,M=-1;function A(){return!(e.unstable_now()-M<C)}function _(){if(I!==null){var R=e.unstable_now();M=R;var T=!0;try{T=I(!0,R)}finally{T?L():(N=!1,I=null)}}else N=!1}var L;if(typeof f=="function")L=function(){f(_)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,Re=K.port2;K.port1.onmessage=_,L=function(){Re.postMessage(null)}}else L=function(){S(_,0)};function Pe(R){I=R,N||(N=!0,L())}function Gl(R,T){q=S(function(){R(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){v||g||(v=!0,Pe(y))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(R){switch(p){case 1:case 2:case 3:var T=3;break;default:T=p}var P=p;p=T;try{return R()}finally{p=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,T){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var P=p;p=R;try{return T()}finally{p=P}},e.unstable_scheduleCallback=function(R,T,P){var X=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?X+P:X):P=X,R){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=P+ne,R={id:m++,callback:T,priorityLevel:R,startTime:P,expirationTime:ne,sortIndex:-1},P>X?(R.sortIndex=P,t(c,R),n(u)===null&&R===n(c)&&(j?(d(q),q=-1):j=!0,Gl(w,P-X))):(R.sortIndex=ne,t(u,R),v||g||(v=!0,Pe(y))),R},e.unstable_shouldYield=A,e.unstable_wrapCallback=function(R){var T=p;return function(){var P=p;p=T;try{return R.apply(this,arguments)}finally{p=P}}}})(tu);eu.exports=tu;var $d=eu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fd=b,Se=$d;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nu=new Set,Xn={};function Vt(e,t){gn(e,t),gn(e+"Capture",t)}function gn(e,t){for(Xn[e]=t,e=0;e<t.length;e++)nu.add(t[e])}var it=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Is=Object.prototype.hasOwnProperty,Ud=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ea={},Ra={};function Qd(e){return Is.call(Ra,e)?!0:Is.call(Ea,e)?!1:Ud.test(e)?Ra[e]=!0:(Ea[e]=!0,!1)}function Bd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Wd(e,t,n,r){if(t===null||typeof t>"u"||Bd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function he(e,t,n,r,l,i,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=a}var ae={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ae[e]=new he(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ae[t]=new he(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ae[e]=new he(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ae[e]=new he(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ae[e]=new he(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ae[e]=new he(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ae[e]=new he(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ae[e]=new he(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ae[e]=new he(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ei=/[\-:]([a-z])/g;function Ri(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ei,Ri);ae[t]=new he(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ei,Ri);ae[t]=new he(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ei,Ri);ae[t]=new he(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ae[e]=new he(e,1,!1,e.toLowerCase(),null,!1,!1)});ae.xlinkHref=new he("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ae[e]=new he(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ii(e,t,n,r){var l=ae.hasOwnProperty(t)?ae[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Wd(t,n,l,r)&&(n=null),r||l===null?Qd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ct=Fd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_r=Symbol.for("react.element"),Xt=Symbol.for("react.portal"),Zt=Symbol.for("react.fragment"),qi=Symbol.for("react.strict_mode"),qs=Symbol.for("react.profiler"),ru=Symbol.for("react.provider"),lu=Symbol.for("react.context"),Mi=Symbol.for("react.forward_ref"),Ms=Symbol.for("react.suspense"),Ts=Symbol.for("react.suspense_list"),Ti=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),su=Symbol.for("react.offscreen"),Ia=Symbol.iterator;function In(e){return e===null||typeof e!="object"?null:(e=Ia&&e[Ia]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,Xl;function On(e){if(Xl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Xl=t&&t[1]||""}return`
`+Xl+e}var Zl=!1;function Jl(e,t){if(!e||Zl)return"";Zl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),i=r.stack.split(`
`),a=l.length-1,o=i.length-1;1<=a&&0<=o&&l[a]!==i[o];)o--;for(;1<=a&&0<=o;a--,o--)if(l[a]!==i[o]){if(a!==1||o!==1)do if(a--,o--,0>o||l[a]!==i[o]){var u=`
`+l[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=o);break}}}finally{Zl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?On(e):""}function Hd(e){switch(e.tag){case 5:return On(e.type);case 16:return On("Lazy");case 13:return On("Suspense");case 19:return On("SuspenseList");case 0:case 2:case 15:return e=Jl(e.type,!1),e;case 11:return e=Jl(e.type.render,!1),e;case 1:return e=Jl(e.type,!0),e;default:return""}}function zs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zt:return"Fragment";case Xt:return"Portal";case qs:return"Profiler";case qi:return"StrictMode";case Ms:return"Suspense";case Ts:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case lu:return(e.displayName||"Context")+".Consumer";case ru:return(e._context.displayName||"Context")+".Provider";case Mi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ti:return t=e.displayName||null,t!==null?t:zs(e.type)||"Memo";case ft:t=e._payload,e=e._init;try{return zs(e(t))}catch{}}return null}function Vd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return zs(t);case 8:return t===qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function _t(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function iu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Gd(e){var t=iu(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){e._valueTracker||(e._valueTracker=Gd(e))}function au(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=iu(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function il(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ls(e,t){var n=t.checked;return G({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function qa(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=_t(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ou(e,t){t=t.checked,t!=null&&Ii(e,"checked",t,!1)}function Ps(e,t){ou(e,t);var n=_t(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?As(e,t.type,n):t.hasOwnProperty("defaultValue")&&As(e,t.type,_t(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ma(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function As(e,t,n){(t!=="number"||il(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Dn=Array.isArray;function dn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+_t(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Os(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return G({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ta(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(Dn(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:_t(n)}}function uu(e,t){var n=_t(t.value),r=_t(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function za(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function cu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ds(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?cu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Er,du=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Er=Er||document.createElement("div"),Er.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Er.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Zn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Un={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Kd=["Webkit","ms","Moz","O"];Object.keys(Un).forEach(function(e){Kd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Un[t]=Un[e]})});function fu(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Un.hasOwnProperty(e)&&Un[e]?(""+t).trim():t+"px"}function pu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=fu(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Yd=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $s(e,t){if(t){if(Yd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function Fs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Us=null;function zi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qs=null,fn=null,pn=null;function La(e){if(e=jr(e)){if(typeof Qs!="function")throw Error(k(280));var t=e.stateNode;t&&(t=Pl(t),Qs(e.stateNode,e.type,t))}}function mu(e){fn?pn?pn.push(e):pn=[e]:fn=e}function hu(){if(fn){var e=fn,t=pn;if(pn=fn=null,La(e),t)for(e=0;e<t.length;e++)La(t[e])}}function xu(e,t){return e(t)}function gu(){}var es=!1;function yu(e,t,n){if(es)return e(t,n);es=!0;try{return xu(e,t,n)}finally{es=!1,(fn!==null||pn!==null)&&(gu(),hu())}}function Jn(e,t){var n=e.stateNode;if(n===null)return null;var r=Pl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var Bs=!1;if(it)try{var qn={};Object.defineProperty(qn,"passive",{get:function(){Bs=!0}}),window.addEventListener("test",qn,qn),window.removeEventListener("test",qn,qn)}catch{Bs=!1}function Xd(e,t,n,r,l,i,a,o,u){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Qn=!1,al=null,ol=!1,Ws=null,Zd={onError:function(e){Qn=!0,al=e}};function Jd(e,t,n,r,l,i,a,o,u){Qn=!1,al=null,Xd.apply(Zd,arguments)}function ef(e,t,n,r,l,i,a,o,u){if(Jd.apply(this,arguments),Qn){if(Qn){var c=al;Qn=!1,al=null}else throw Error(k(198));ol||(ol=!0,Ws=c)}}function Gt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function vu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Pa(e){if(Gt(e)!==e)throw Error(k(188))}function tf(e){var t=e.alternate;if(!t){if(t=Gt(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Pa(l),e;if(i===r)return Pa(l),t;i=i.sibling}throw Error(k(188))}if(n.return!==r.return)n=l,r=i;else{for(var a=!1,o=l.child;o;){if(o===n){a=!0,n=l,r=i;break}if(o===r){a=!0,r=l,n=i;break}o=o.sibling}if(!a){for(o=i.child;o;){if(o===n){a=!0,n=i,r=l;break}if(o===r){a=!0,r=i,n=l;break}o=o.sibling}if(!a)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function wu(e){return e=tf(e),e!==null?ju(e):null}function ju(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ju(e);if(t!==null)return t;e=e.sibling}return null}var ku=Se.unstable_scheduleCallback,Aa=Se.unstable_cancelCallback,nf=Se.unstable_shouldYield,rf=Se.unstable_requestPaint,Z=Se.unstable_now,lf=Se.unstable_getCurrentPriorityLevel,Li=Se.unstable_ImmediatePriority,bu=Se.unstable_UserBlockingPriority,ul=Se.unstable_NormalPriority,sf=Se.unstable_LowPriority,Nu=Se.unstable_IdlePriority,Ml=null,Xe=null;function af(e){if(Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(Ml,e,void 0,(e.current.flags&128)===128)}catch{}}var Fe=Math.clz32?Math.clz32:cf,of=Math.log,uf=Math.LN2;function cf(e){return e>>>=0,e===0?32:31-(of(e)/uf|0)|0}var Rr=64,Ir=4194304;function $n(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function cl(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,a=n&268435455;if(a!==0){var o=a&~l;o!==0?r=$n(o):(i&=a,i!==0&&(r=$n(i)))}else a=n&~l,a!==0?r=$n(a):i!==0&&(r=$n(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Fe(t),l=1<<n,r|=e[n],t&=~l;return r}function df(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ff(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-Fe(i),o=1<<a,u=l[a];u===-1?(!(o&n)||o&r)&&(l[a]=df(o,t)):u<=t&&(e.expiredLanes|=o),i&=~o}}function Hs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Su(){var e=Rr;return Rr<<=1,!(Rr&4194240)&&(Rr=64),e}function ts(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Fe(t),e[t]=n}function pf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Fe(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Pi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Fe(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var $=0;function _u(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Cu,Ai,Eu,Ru,Iu,Vs=!1,qr=[],yt=null,vt=null,wt=null,er=new Map,tr=new Map,mt=[],mf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Oa(e,t){switch(e){case"focusin":case"focusout":yt=null;break;case"dragenter":case"dragleave":vt=null;break;case"mouseover":case"mouseout":wt=null;break;case"pointerover":case"pointerout":er.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":tr.delete(t.pointerId)}}function Mn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=jr(t),t!==null&&Ai(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function hf(e,t,n,r,l){switch(t){case"focusin":return yt=Mn(yt,e,t,n,r,l),!0;case"dragenter":return vt=Mn(vt,e,t,n,r,l),!0;case"mouseover":return wt=Mn(wt,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return er.set(i,Mn(er.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,tr.set(i,Mn(tr.get(i)||null,e,t,n,r,l)),!0}return!1}function qu(e){var t=At(e.target);if(t!==null){var n=Gt(t);if(n!==null){if(t=n.tag,t===13){if(t=vu(n),t!==null){e.blockedOn=t,Iu(e.priority,function(){Eu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Gs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Us=r,n.target.dispatchEvent(r),Us=null}else return t=jr(n),t!==null&&Ai(t),e.blockedOn=n,!1;t.shift()}return!0}function Da(e,t,n){Yr(e)&&n.delete(t)}function xf(){Vs=!1,yt!==null&&Yr(yt)&&(yt=null),vt!==null&&Yr(vt)&&(vt=null),wt!==null&&Yr(wt)&&(wt=null),er.forEach(Da),tr.forEach(Da)}function Tn(e,t){e.blockedOn===t&&(e.blockedOn=null,Vs||(Vs=!0,Se.unstable_scheduleCallback(Se.unstable_NormalPriority,xf)))}function nr(e){function t(l){return Tn(l,e)}if(0<qr.length){Tn(qr[0],e);for(var n=1;n<qr.length;n++){var r=qr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(yt!==null&&Tn(yt,e),vt!==null&&Tn(vt,e),wt!==null&&Tn(wt,e),er.forEach(t),tr.forEach(t),n=0;n<mt.length;n++)r=mt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<mt.length&&(n=mt[0],n.blockedOn===null);)qu(n),n.blockedOn===null&&mt.shift()}var mn=ct.ReactCurrentBatchConfig,dl=!0;function gf(e,t,n,r){var l=$,i=mn.transition;mn.transition=null;try{$=1,Oi(e,t,n,r)}finally{$=l,mn.transition=i}}function yf(e,t,n,r){var l=$,i=mn.transition;mn.transition=null;try{$=4,Oi(e,t,n,r)}finally{$=l,mn.transition=i}}function Oi(e,t,n,r){if(dl){var l=Gs(e,t,n,r);if(l===null)ds(e,t,r,fl,n),Oa(e,r);else if(hf(l,e,t,n,r))r.stopPropagation();else if(Oa(e,r),t&4&&-1<mf.indexOf(e)){for(;l!==null;){var i=jr(l);if(i!==null&&Cu(i),i=Gs(e,t,n,r),i===null&&ds(e,t,r,fl,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else ds(e,t,r,null,n)}}var fl=null;function Gs(e,t,n,r){if(fl=null,e=zi(r),e=At(e),e!==null)if(t=Gt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=vu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fl=e,null}function Mu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lf()){case Li:return 1;case bu:return 4;case ul:case sf:return 16;case Nu:return 536870912;default:return 16}default:return 16}}var xt=null,Di=null,Xr=null;function Tu(){if(Xr)return Xr;var e,t=Di,n=t.length,r,l="value"in xt?xt.value:xt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===l[i-r];r++);return Xr=l.slice(e,1<r?1-r:void 0)}function Zr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mr(){return!0}function $a(){return!1}function Ce(e){function t(n,r,l,i,a){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Mr:$a,this.isPropagationStopped=$a,this}return G(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Mr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Mr)},persist:function(){},isPersistent:Mr}),t}var En={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$i=Ce(En),wr=G({},En,{view:0,detail:0}),vf=Ce(wr),ns,rs,zn,Tl=G({},wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zn&&(zn&&e.type==="mousemove"?(ns=e.screenX-zn.screenX,rs=e.screenY-zn.screenY):rs=ns=0,zn=e),ns)},movementY:function(e){return"movementY"in e?e.movementY:rs}}),Fa=Ce(Tl),wf=G({},Tl,{dataTransfer:0}),jf=Ce(wf),kf=G({},wr,{relatedTarget:0}),ls=Ce(kf),bf=G({},En,{animationName:0,elapsedTime:0,pseudoElement:0}),Nf=Ce(bf),Sf=G({},En,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_f=Ce(Sf),Cf=G({},En,{data:0}),Ua=Ce(Cf),Ef={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},If={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=If[e])?!!t[e]:!1}function Fi(){return qf}var Mf=G({},wr,{key:function(e){if(e.key){var t=Ef[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Zr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fi,charCode:function(e){return e.type==="keypress"?Zr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Tf=Ce(Mf),zf=G({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qa=Ce(zf),Lf=G({},wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fi}),Pf=Ce(Lf),Af=G({},En,{propertyName:0,elapsedTime:0,pseudoElement:0}),Of=Ce(Af),Df=G({},Tl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$f=Ce(Df),Ff=[9,13,27,32],Ui=it&&"CompositionEvent"in window,Bn=null;it&&"documentMode"in document&&(Bn=document.documentMode);var Uf=it&&"TextEvent"in window&&!Bn,zu=it&&(!Ui||Bn&&8<Bn&&11>=Bn),Ba=" ",Wa=!1;function Lu(e,t){switch(e){case"keyup":return Ff.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jt=!1;function Qf(e,t){switch(e){case"compositionend":return Pu(t);case"keypress":return t.which!==32?null:(Wa=!0,Ba);case"textInput":return e=t.data,e===Ba&&Wa?null:e;default:return null}}function Bf(e,t){if(Jt)return e==="compositionend"||!Ui&&Lu(e,t)?(e=Tu(),Xr=Di=xt=null,Jt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zu&&t.locale!=="ko"?null:t.data;default:return null}}var Wf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ha(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Wf[e.type]:t==="textarea"}function Au(e,t,n,r){mu(r),t=pl(t,"onChange"),0<t.length&&(n=new $i("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Wn=null,rr=null;function Hf(e){Gu(e,0)}function zl(e){var t=nn(e);if(au(t))return e}function Vf(e,t){if(e==="change")return t}var Ou=!1;if(it){var ss;if(it){var is="oninput"in document;if(!is){var Va=document.createElement("div");Va.setAttribute("oninput","return;"),is=typeof Va.oninput=="function"}ss=is}else ss=!1;Ou=ss&&(!document.documentMode||9<document.documentMode)}function Ga(){Wn&&(Wn.detachEvent("onpropertychange",Du),rr=Wn=null)}function Du(e){if(e.propertyName==="value"&&zl(rr)){var t=[];Au(t,rr,e,zi(e)),yu(Hf,t)}}function Gf(e,t,n){e==="focusin"?(Ga(),Wn=t,rr=n,Wn.attachEvent("onpropertychange",Du)):e==="focusout"&&Ga()}function Kf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zl(rr)}function Yf(e,t){if(e==="click")return zl(t)}function Xf(e,t){if(e==="input"||e==="change")return zl(t)}function Zf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Be=typeof Object.is=="function"?Object.is:Zf;function lr(e,t){if(Be(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Is.call(t,l)||!Be(e[l],t[l]))return!1}return!0}function Ka(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ya(e,t){var n=Ka(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ka(n)}}function $u(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$u(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fu(){for(var e=window,t=il();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=il(e.document)}return t}function Qi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Jf(e){var t=Fu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&$u(n.ownerDocument.documentElement,n)){if(r!==null&&Qi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Ya(n,i);var a=Ya(n,r);l&&a&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ep=it&&"documentMode"in document&&11>=document.documentMode,en=null,Ks=null,Hn=null,Ys=!1;function Xa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ys||en==null||en!==il(r)||(r=en,"selectionStart"in r&&Qi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Hn&&lr(Hn,r)||(Hn=r,r=pl(Ks,"onSelect"),0<r.length&&(t=new $i("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=en)))}function Tr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var tn={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionend:Tr("Transition","TransitionEnd")},as={},Uu={};it&&(Uu=document.createElement("div").style,"AnimationEvent"in window||(delete tn.animationend.animation,delete tn.animationiteration.animation,delete tn.animationstart.animation),"TransitionEvent"in window||delete tn.transitionend.transition);function Ll(e){if(as[e])return as[e];if(!tn[e])return e;var t=tn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Uu)return as[e]=t[n];return e}var Qu=Ll("animationend"),Bu=Ll("animationiteration"),Wu=Ll("animationstart"),Hu=Ll("transitionend"),Vu=new Map,Za="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rt(e,t){Vu.set(e,t),Vt(t,[e])}for(var os=0;os<Za.length;os++){var us=Za[os],tp=us.toLowerCase(),np=us[0].toUpperCase()+us.slice(1);Rt(tp,"on"+np)}Rt(Qu,"onAnimationEnd");Rt(Bu,"onAnimationIteration");Rt(Wu,"onAnimationStart");Rt("dblclick","onDoubleClick");Rt("focusin","onFocus");Rt("focusout","onBlur");Rt(Hu,"onTransitionEnd");gn("onMouseEnter",["mouseout","mouseover"]);gn("onMouseLeave",["mouseout","mouseover"]);gn("onPointerEnter",["pointerout","pointerover"]);gn("onPointerLeave",["pointerout","pointerover"]);Vt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Fn));function Ja(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,ef(r,t,void 0,e),e.currentTarget=null}function Gu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var a=r.length-1;0<=a;a--){var o=r[a],u=o.instance,c=o.currentTarget;if(o=o.listener,u!==i&&l.isPropagationStopped())break e;Ja(l,o,c),i=u}else for(a=0;a<r.length;a++){if(o=r[a],u=o.instance,c=o.currentTarget,o=o.listener,u!==i&&l.isPropagationStopped())break e;Ja(l,o,c),i=u}}}if(ol)throw e=Ws,ol=!1,Ws=null,e}function U(e,t){var n=t[ti];n===void 0&&(n=t[ti]=new Set);var r=e+"__bubble";n.has(r)||(Ku(t,e,2,!1),n.add(r))}function cs(e,t,n){var r=0;t&&(r|=4),Ku(n,e,r,t)}var zr="_reactListening"+Math.random().toString(36).slice(2);function sr(e){if(!e[zr]){e[zr]=!0,nu.forEach(function(n){n!=="selectionchange"&&(rp.has(n)||cs(n,!1,e),cs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zr]||(t[zr]=!0,cs("selectionchange",!1,t))}}function Ku(e,t,n,r){switch(Mu(t)){case 1:var l=gf;break;case 4:l=yf;break;default:l=Oi}n=l.bind(null,t,n,e),l=void 0,!Bs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ds(e,t,n,r,l){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var o=r.stateNode.containerInfo;if(o===l||o.nodeType===8&&o.parentNode===l)break;if(a===4)for(a=r.return;a!==null;){var u=a.tag;if((u===3||u===4)&&(u=a.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;a=a.return}for(;o!==null;){if(a=At(o),a===null)return;if(u=a.tag,u===5||u===6){r=i=a;continue e}o=o.parentNode}}r=r.return}yu(function(){var c=i,m=zi(n),x=[];e:{var p=Vu.get(e);if(p!==void 0){var g=$i,v=e;switch(e){case"keypress":if(Zr(n)===0)break e;case"keydown":case"keyup":g=Tf;break;case"focusin":v="focus",g=ls;break;case"focusout":v="blur",g=ls;break;case"beforeblur":case"afterblur":g=ls;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Fa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=jf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Pf;break;case Qu:case Bu:case Wu:g=Nf;break;case Hu:g=Of;break;case"scroll":g=vf;break;case"wheel":g=$f;break;case"copy":case"cut":case"paste":g=_f;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Qa}var j=(t&4)!==0,S=!j&&e==="scroll",d=j?p!==null?p+"Capture":null:p;j=[];for(var f=c,h;f!==null;){h=f;var w=h.stateNode;if(h.tag===5&&w!==null&&(h=w,d!==null&&(w=Jn(f,d),w!=null&&j.push(ir(f,w,h)))),S)break;f=f.return}0<j.length&&(p=new g(p,v,null,n,m),x.push({event:p,listeners:j}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",p&&n!==Us&&(v=n.relatedTarget||n.fromElement)&&(At(v)||v[at]))break e;if((g||p)&&(p=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=c,v=v?At(v):null,v!==null&&(S=Gt(v),v!==S||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=c),g!==v)){if(j=Fa,w="onMouseLeave",d="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(j=Qa,w="onPointerLeave",d="onPointerEnter",f="pointer"),S=g==null?p:nn(g),h=v==null?p:nn(v),p=new j(w,f+"leave",g,n,m),p.target=S,p.relatedTarget=h,w=null,At(m)===c&&(j=new j(d,f+"enter",v,n,m),j.target=h,j.relatedTarget=S,w=j),S=w,g&&v)t:{for(j=g,d=v,f=0,h=j;h;h=Yt(h))f++;for(h=0,w=d;w;w=Yt(w))h++;for(;0<f-h;)j=Yt(j),f--;for(;0<h-f;)d=Yt(d),h--;for(;f--;){if(j===d||d!==null&&j===d.alternate)break t;j=Yt(j),d=Yt(d)}j=null}else j=null;g!==null&&eo(x,p,g,j,!1),v!==null&&S!==null&&eo(x,S,v,j,!0)}}e:{if(p=c?nn(c):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var y=Vf;else if(Ha(p))if(Ou)y=Xf;else{y=Kf;var N=Gf}else(g=p.nodeName)&&g.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(y=Yf);if(y&&(y=y(e,c))){Au(x,y,n,m);break e}N&&N(e,p,c),e==="focusout"&&(N=p._wrapperState)&&N.controlled&&p.type==="number"&&As(p,"number",p.value)}switch(N=c?nn(c):window,e){case"focusin":(Ha(N)||N.contentEditable==="true")&&(en=N,Ks=c,Hn=null);break;case"focusout":Hn=Ks=en=null;break;case"mousedown":Ys=!0;break;case"contextmenu":case"mouseup":case"dragend":Ys=!1,Xa(x,n,m);break;case"selectionchange":if(ep)break;case"keydown":case"keyup":Xa(x,n,m)}var I;if(Ui)e:{switch(e){case"compositionstart":var q="onCompositionStart";break e;case"compositionend":q="onCompositionEnd";break e;case"compositionupdate":q="onCompositionUpdate";break e}q=void 0}else Jt?Lu(e,n)&&(q="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(q="onCompositionStart");q&&(zu&&n.locale!=="ko"&&(Jt||q!=="onCompositionStart"?q==="onCompositionEnd"&&Jt&&(I=Tu()):(xt=m,Di="value"in xt?xt.value:xt.textContent,Jt=!0)),N=pl(c,q),0<N.length&&(q=new Ua(q,e,null,n,m),x.push({event:q,listeners:N}),I?q.data=I:(I=Pu(n),I!==null&&(q.data=I)))),(I=Uf?Qf(e,n):Bf(e,n))&&(c=pl(c,"onBeforeInput"),0<c.length&&(m=new Ua("onBeforeInput","beforeinput",null,n,m),x.push({event:m,listeners:c}),m.data=I))}Gu(x,t)})}function ir(e,t,n){return{instance:e,listener:t,currentTarget:n}}function pl(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Jn(e,n),i!=null&&r.unshift(ir(e,i,l)),i=Jn(e,t),i!=null&&r.push(ir(e,i,l))),e=e.return}return r}function Yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function eo(e,t,n,r,l){for(var i=t._reactName,a=[];n!==null&&n!==r;){var o=n,u=o.alternate,c=o.stateNode;if(u!==null&&u===r)break;o.tag===5&&c!==null&&(o=c,l?(u=Jn(n,i),u!=null&&a.unshift(ir(n,u,o))):l||(u=Jn(n,i),u!=null&&a.push(ir(n,u,o)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var lp=/\r\n?/g,sp=/\u0000|\uFFFD/g;function to(e){return(typeof e=="string"?e:""+e).replace(lp,`
`).replace(sp,"")}function Lr(e,t,n){if(t=to(t),to(e)!==t&&n)throw Error(k(425))}function ml(){}var Xs=null,Zs=null;function Js(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ei=typeof setTimeout=="function"?setTimeout:void 0,ip=typeof clearTimeout=="function"?clearTimeout:void 0,no=typeof Promise=="function"?Promise:void 0,ap=typeof queueMicrotask=="function"?queueMicrotask:typeof no<"u"?function(e){return no.resolve(null).then(e).catch(op)}:ei;function op(e){setTimeout(function(){throw e})}function fs(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),nr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);nr(t)}function jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ro(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Rn=Math.random().toString(36).slice(2),Ke="__reactFiber$"+Rn,ar="__reactProps$"+Rn,at="__reactContainer$"+Rn,ti="__reactEvents$"+Rn,up="__reactListeners$"+Rn,cp="__reactHandles$"+Rn;function At(e){var t=e[Ke];if(t)return t;for(var n=e.parentNode;n;){if(t=n[at]||n[Ke]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ro(e);e!==null;){if(n=e[Ke])return n;e=ro(e)}return t}e=n,n=e.parentNode}return null}function jr(e){return e=e[Ke]||e[at],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function nn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function Pl(e){return e[ar]||null}var ni=[],rn=-1;function It(e){return{current:e}}function Q(e){0>rn||(e.current=ni[rn],ni[rn]=null,rn--)}function F(e,t){rn++,ni[rn]=e.current,e.current=t}var Ct={},de=It(Ct),ye=It(!1),Ut=Ct;function yn(e,t){var n=e.type.contextTypes;if(!n)return Ct;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ve(e){return e=e.childContextTypes,e!=null}function hl(){Q(ye),Q(de)}function lo(e,t,n){if(de.current!==Ct)throw Error(k(168));F(de,t),F(ye,n)}function Yu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(k(108,Vd(e)||"Unknown",l));return G({},n,r)}function xl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ct,Ut=de.current,F(de,e),F(ye,ye.current),!0}function so(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=Yu(e,t,Ut),r.__reactInternalMemoizedMergedChildContext=e,Q(ye),Q(de),F(de,e)):Q(ye),F(ye,n)}var tt=null,Al=!1,ps=!1;function Xu(e){tt===null?tt=[e]:tt.push(e)}function dp(e){Al=!0,Xu(e)}function qt(){if(!ps&&tt!==null){ps=!0;var e=0,t=$;try{var n=tt;for($=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tt=null,Al=!1}catch(l){throw tt!==null&&(tt=tt.slice(e+1)),ku(Li,qt),l}finally{$=t,ps=!1}}return null}var ln=[],sn=0,gl=null,yl=0,Ie=[],qe=0,Qt=null,nt=1,rt="";function zt(e,t){ln[sn++]=yl,ln[sn++]=gl,gl=e,yl=t}function Zu(e,t,n){Ie[qe++]=nt,Ie[qe++]=rt,Ie[qe++]=Qt,Qt=e;var r=nt;e=rt;var l=32-Fe(r)-1;r&=~(1<<l),n+=1;var i=32-Fe(t)+l;if(30<i){var a=l-l%5;i=(r&(1<<a)-1).toString(32),r>>=a,l-=a,nt=1<<32-Fe(t)+l|n<<l|r,rt=i+e}else nt=1<<i|n<<l|r,rt=e}function Bi(e){e.return!==null&&(zt(e,1),Zu(e,1,0))}function Wi(e){for(;e===gl;)gl=ln[--sn],ln[sn]=null,yl=ln[--sn],ln[sn]=null;for(;e===Qt;)Qt=Ie[--qe],Ie[qe]=null,rt=Ie[--qe],Ie[qe]=null,nt=Ie[--qe],Ie[qe]=null}var Ne=null,be=null,W=!1,$e=null;function Ju(e,t){var n=Me(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function io(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ne=e,be=jt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ne=e,be=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Qt!==null?{id:nt,overflow:rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Me(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ne=e,be=null,!0):!1;default:return!1}}function ri(e){return(e.mode&1)!==0&&(e.flags&128)===0}function li(e){if(W){var t=be;if(t){var n=t;if(!io(e,t)){if(ri(e))throw Error(k(418));t=jt(n.nextSibling);var r=Ne;t&&io(e,t)?Ju(r,n):(e.flags=e.flags&-4097|2,W=!1,Ne=e)}}else{if(ri(e))throw Error(k(418));e.flags=e.flags&-4097|2,W=!1,Ne=e}}}function ao(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ne=e}function Pr(e){if(e!==Ne)return!1;if(!W)return ao(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Js(e.type,e.memoizedProps)),t&&(t=be)){if(ri(e))throw ec(),Error(k(418));for(;t;)Ju(e,t),t=jt(t.nextSibling)}if(ao(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){be=jt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}be=null}}else be=Ne?jt(e.stateNode.nextSibling):null;return!0}function ec(){for(var e=be;e;)e=jt(e.nextSibling)}function vn(){be=Ne=null,W=!1}function Hi(e){$e===null?$e=[e]:$e.push(e)}var fp=ct.ReactCurrentBatchConfig;function Ln(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(a){var o=l.refs;a===null?delete o[i]:o[i]=a},t._stringRef=i,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function Ar(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function oo(e){var t=e._init;return t(e._payload)}function tc(e){function t(d,f){if(e){var h=d.deletions;h===null?(d.deletions=[f],d.flags|=16):h.push(f)}}function n(d,f){if(!e)return null;for(;f!==null;)t(d,f),f=f.sibling;return null}function r(d,f){for(d=new Map;f!==null;)f.key!==null?d.set(f.key,f):d.set(f.index,f),f=f.sibling;return d}function l(d,f){return d=St(d,f),d.index=0,d.sibling=null,d}function i(d,f,h){return d.index=h,e?(h=d.alternate,h!==null?(h=h.index,h<f?(d.flags|=2,f):h):(d.flags|=2,f)):(d.flags|=1048576,f)}function a(d){return e&&d.alternate===null&&(d.flags|=2),d}function o(d,f,h,w){return f===null||f.tag!==6?(f=ws(h,d.mode,w),f.return=d,f):(f=l(f,h),f.return=d,f)}function u(d,f,h,w){var y=h.type;return y===Zt?m(d,f,h.props.children,w,h.key):f!==null&&(f.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===ft&&oo(y)===f.type)?(w=l(f,h.props),w.ref=Ln(d,f,h),w.return=d,w):(w=sl(h.type,h.key,h.props,null,d.mode,w),w.ref=Ln(d,f,h),w.return=d,w)}function c(d,f,h,w){return f===null||f.tag!==4||f.stateNode.containerInfo!==h.containerInfo||f.stateNode.implementation!==h.implementation?(f=js(h,d.mode,w),f.return=d,f):(f=l(f,h.children||[]),f.return=d,f)}function m(d,f,h,w,y){return f===null||f.tag!==7?(f=Ft(h,d.mode,w,y),f.return=d,f):(f=l(f,h),f.return=d,f)}function x(d,f,h){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ws(""+f,d.mode,h),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case _r:return h=sl(f.type,f.key,f.props,null,d.mode,h),h.ref=Ln(d,null,f),h.return=d,h;case Xt:return f=js(f,d.mode,h),f.return=d,f;case ft:var w=f._init;return x(d,w(f._payload),h)}if(Dn(f)||In(f))return f=Ft(f,d.mode,h,null),f.return=d,f;Ar(d,f)}return null}function p(d,f,h,w){var y=f!==null?f.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return y!==null?null:o(d,f,""+h,w);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case _r:return h.key===y?u(d,f,h,w):null;case Xt:return h.key===y?c(d,f,h,w):null;case ft:return y=h._init,p(d,f,y(h._payload),w)}if(Dn(h)||In(h))return y!==null?null:m(d,f,h,w,null);Ar(d,h)}return null}function g(d,f,h,w,y){if(typeof w=="string"&&w!==""||typeof w=="number")return d=d.get(h)||null,o(f,d,""+w,y);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case _r:return d=d.get(w.key===null?h:w.key)||null,u(f,d,w,y);case Xt:return d=d.get(w.key===null?h:w.key)||null,c(f,d,w,y);case ft:var N=w._init;return g(d,f,h,N(w._payload),y)}if(Dn(w)||In(w))return d=d.get(h)||null,m(f,d,w,y,null);Ar(f,w)}return null}function v(d,f,h,w){for(var y=null,N=null,I=f,q=f=0,C=null;I!==null&&q<h.length;q++){I.index>q?(C=I,I=null):C=I.sibling;var M=p(d,I,h[q],w);if(M===null){I===null&&(I=C);break}e&&I&&M.alternate===null&&t(d,I),f=i(M,f,q),N===null?y=M:N.sibling=M,N=M,I=C}if(q===h.length)return n(d,I),W&&zt(d,q),y;if(I===null){for(;q<h.length;q++)I=x(d,h[q],w),I!==null&&(f=i(I,f,q),N===null?y=I:N.sibling=I,N=I);return W&&zt(d,q),y}for(I=r(d,I);q<h.length;q++)C=g(I,d,q,h[q],w),C!==null&&(e&&C.alternate!==null&&I.delete(C.key===null?q:C.key),f=i(C,f,q),N===null?y=C:N.sibling=C,N=C);return e&&I.forEach(function(A){return t(d,A)}),W&&zt(d,q),y}function j(d,f,h,w){var y=In(h);if(typeof y!="function")throw Error(k(150));if(h=y.call(h),h==null)throw Error(k(151));for(var N=y=null,I=f,q=f=0,C=null,M=h.next();I!==null&&!M.done;q++,M=h.next()){I.index>q?(C=I,I=null):C=I.sibling;var A=p(d,I,M.value,w);if(A===null){I===null&&(I=C);break}e&&I&&A.alternate===null&&t(d,I),f=i(A,f,q),N===null?y=A:N.sibling=A,N=A,I=C}if(M.done)return n(d,I),W&&zt(d,q),y;if(I===null){for(;!M.done;q++,M=h.next())M=x(d,M.value,w),M!==null&&(f=i(M,f,q),N===null?y=M:N.sibling=M,N=M);return W&&zt(d,q),y}for(I=r(d,I);!M.done;q++,M=h.next())M=g(I,d,q,M.value,w),M!==null&&(e&&M.alternate!==null&&I.delete(M.key===null?q:M.key),f=i(M,f,q),N===null?y=M:N.sibling=M,N=M);return e&&I.forEach(function(_){return t(d,_)}),W&&zt(d,q),y}function S(d,f,h,w){if(typeof h=="object"&&h!==null&&h.type===Zt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case _r:e:{for(var y=h.key,N=f;N!==null;){if(N.key===y){if(y=h.type,y===Zt){if(N.tag===7){n(d,N.sibling),f=l(N,h.props.children),f.return=d,d=f;break e}}else if(N.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===ft&&oo(y)===N.type){n(d,N.sibling),f=l(N,h.props),f.ref=Ln(d,N,h),f.return=d,d=f;break e}n(d,N);break}else t(d,N);N=N.sibling}h.type===Zt?(f=Ft(h.props.children,d.mode,w,h.key),f.return=d,d=f):(w=sl(h.type,h.key,h.props,null,d.mode,w),w.ref=Ln(d,f,h),w.return=d,d=w)}return a(d);case Xt:e:{for(N=h.key;f!==null;){if(f.key===N)if(f.tag===4&&f.stateNode.containerInfo===h.containerInfo&&f.stateNode.implementation===h.implementation){n(d,f.sibling),f=l(f,h.children||[]),f.return=d,d=f;break e}else{n(d,f);break}else t(d,f);f=f.sibling}f=js(h,d.mode,w),f.return=d,d=f}return a(d);case ft:return N=h._init,S(d,f,N(h._payload),w)}if(Dn(h))return v(d,f,h,w);if(In(h))return j(d,f,h,w);Ar(d,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,f!==null&&f.tag===6?(n(d,f.sibling),f=l(f,h),f.return=d,d=f):(n(d,f),f=ws(h,d.mode,w),f.return=d,d=f),a(d)):n(d,f)}return S}var wn=tc(!0),nc=tc(!1),vl=It(null),wl=null,an=null,Vi=null;function Gi(){Vi=an=wl=null}function Ki(e){var t=vl.current;Q(vl),e._currentValue=t}function si(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function hn(e,t){wl=e,Vi=an=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ge=!0),e.firstContext=null)}function ze(e){var t=e._currentValue;if(Vi!==e)if(e={context:e,memoizedValue:t,next:null},an===null){if(wl===null)throw Error(k(308));an=e,wl.dependencies={lanes:0,firstContext:e}}else an=an.next=e;return t}var Ot=null;function Yi(e){Ot===null?Ot=[e]:Ot.push(e)}function rc(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Yi(t)):(n.next=l.next,l.next=n),t.interleaved=n,ot(e,r)}function ot(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var pt=!1;function Xi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function kt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,D&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,ot(e,n)}return l=r.interleaved,l===null?(t.next=t,Yi(r)):(t.next=l.next,l.next=t),r.interleaved=t,ot(e,n)}function Jr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Pi(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function jl(e,t,n,r){var l=e.updateQueue;pt=!1;var i=l.firstBaseUpdate,a=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var u=o,c=u.next;u.next=null,a===null?i=c:a.next=c,a=u;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==a&&(o===null?m.firstBaseUpdate=c:o.next=c,m.lastBaseUpdate=u))}if(i!==null){var x=l.baseState;a=0,m=c=u=null,o=i;do{var p=o.lane,g=o.eventTime;if((r&p)===p){m!==null&&(m=m.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=e,j=o;switch(p=t,g=n,j.tag){case 1:if(v=j.payload,typeof v=="function"){x=v.call(g,x,p);break e}x=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=j.payload,p=typeof v=="function"?v.call(g,x,p):v,p==null)break e;x=G({},x,p);break e;case 2:pt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[o]:p.push(o))}else g={eventTime:g,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(c=m=g,u=x):m=m.next=g,a|=p;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(m===null&&(u=x),l.baseState=u,l.firstBaseUpdate=c,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do a|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Wt|=a,e.lanes=a,e.memoizedState=x}}function co(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(k(191,l));l.call(r)}}}var kr={},Ze=It(kr),or=It(kr),ur=It(kr);function Dt(e){if(e===kr)throw Error(k(174));return e}function Zi(e,t){switch(F(ur,t),F(or,e),F(Ze,kr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ds(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ds(t,e)}Q(Ze),F(Ze,t)}function jn(){Q(Ze),Q(or),Q(ur)}function sc(e){Dt(ur.current);var t=Dt(Ze.current),n=Ds(t,e.type);t!==n&&(F(or,e),F(Ze,n))}function Ji(e){or.current===e&&(Q(Ze),Q(or))}var H=It(0);function kl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ms=[];function ea(){for(var e=0;e<ms.length;e++)ms[e]._workInProgressVersionPrimary=null;ms.length=0}var el=ct.ReactCurrentDispatcher,hs=ct.ReactCurrentBatchConfig,Bt=0,V=null,ee=null,re=null,bl=!1,Vn=!1,cr=0,pp=0;function oe(){throw Error(k(321))}function ta(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Be(e[n],t[n]))return!1;return!0}function na(e,t,n,r,l,i){if(Bt=i,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,el.current=e===null||e.memoizedState===null?gp:yp,e=n(r,l),Vn){i=0;do{if(Vn=!1,cr=0,25<=i)throw Error(k(301));i+=1,re=ee=null,t.updateQueue=null,el.current=vp,e=n(r,l)}while(Vn)}if(el.current=Nl,t=ee!==null&&ee.next!==null,Bt=0,re=ee=V=null,bl=!1,t)throw Error(k(300));return e}function ra(){var e=cr!==0;return cr=0,e}function Ge(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return re===null?V.memoizedState=re=e:re=re.next=e,re}function Le(){if(ee===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=ee.next;var t=re===null?V.memoizedState:re.next;if(t!==null)re=t,ee=e;else{if(e===null)throw Error(k(310));ee=e,e={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},re===null?V.memoizedState=re=e:re=re.next=e}return re}function dr(e,t){return typeof t=="function"?t(e):t}function xs(e){var t=Le(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=ee,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var a=l.next;l.next=i.next,i.next=a}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var o=a=null,u=null,c=i;do{var m=c.lane;if((Bt&m)===m)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var x={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(o=u=x,a=r):u=u.next=x,V.lanes|=m,Wt|=m}c=c.next}while(c!==null&&c!==i);u===null?a=r:u.next=o,Be(r,t.memoizedState)||(ge=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,V.lanes|=i,Wt|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function gs(e){var t=Le(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var a=l=l.next;do i=e(i,a.action),a=a.next;while(a!==l);Be(i,t.memoizedState)||(ge=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function ic(){}function ac(e,t){var n=V,r=Le(),l=t(),i=!Be(r.memoizedState,l);if(i&&(r.memoizedState=l,ge=!0),r=r.queue,la(cc.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||re!==null&&re.memoizedState.tag&1){if(n.flags|=2048,fr(9,uc.bind(null,n,r,l,t),void 0,null),le===null)throw Error(k(349));Bt&30||oc(n,t,l)}return l}function oc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function uc(e,t,n,r){t.value=n,t.getSnapshot=r,dc(t)&&fc(e)}function cc(e,t,n){return n(function(){dc(t)&&fc(e)})}function dc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Be(e,n)}catch{return!0}}function fc(e){var t=ot(e,1);t!==null&&Ue(t,e,1,-1)}function fo(e){var t=Ge();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t.queue=e,e=e.dispatch=xp.bind(null,V,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function pc(){return Le().memoizedState}function tl(e,t,n,r){var l=Ge();V.flags|=e,l.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function Ol(e,t,n,r){var l=Le();r=r===void 0?null:r;var i=void 0;if(ee!==null){var a=ee.memoizedState;if(i=a.destroy,r!==null&&ta(r,a.deps)){l.memoizedState=fr(t,n,i,r);return}}V.flags|=e,l.memoizedState=fr(1|t,n,i,r)}function po(e,t){return tl(8390656,8,e,t)}function la(e,t){return Ol(2048,8,e,t)}function mc(e,t){return Ol(4,2,e,t)}function hc(e,t){return Ol(4,4,e,t)}function xc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gc(e,t,n){return n=n!=null?n.concat([e]):null,Ol(4,4,xc.bind(null,t,e),n)}function sa(){}function yc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ta(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ta(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function wc(e,t,n){return Bt&21?(Be(n,t)||(n=Su(),V.lanes|=n,Wt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ge=!0),e.memoizedState=n)}function mp(e,t){var n=$;$=n!==0&&4>n?n:4,e(!0);var r=hs.transition;hs.transition={};try{e(!1),t()}finally{$=n,hs.transition=r}}function jc(){return Le().memoizedState}function hp(e,t,n){var r=Nt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},kc(e))bc(t,n);else if(n=rc(e,t,n,r),n!==null){var l=pe();Ue(n,e,r,l),Nc(n,t,r)}}function xp(e,t,n){var r=Nt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(kc(e))bc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var a=t.lastRenderedState,o=i(a,n);if(l.hasEagerState=!0,l.eagerState=o,Be(o,a)){var u=t.interleaved;u===null?(l.next=l,Yi(t)):(l.next=u.next,u.next=l),t.interleaved=l;return}}catch{}finally{}n=rc(e,t,l,r),n!==null&&(l=pe(),Ue(n,e,r,l),Nc(n,t,r))}}function kc(e){var t=e.alternate;return e===V||t!==null&&t===V}function bc(e,t){Vn=bl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Nc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Pi(e,n)}}var Nl={readContext:ze,useCallback:oe,useContext:oe,useEffect:oe,useImperativeHandle:oe,useInsertionEffect:oe,useLayoutEffect:oe,useMemo:oe,useReducer:oe,useRef:oe,useState:oe,useDebugValue:oe,useDeferredValue:oe,useTransition:oe,useMutableSource:oe,useSyncExternalStore:oe,useId:oe,unstable_isNewReconciler:!1},gp={readContext:ze,useCallback:function(e,t){return Ge().memoizedState=[e,t===void 0?null:t],e},useContext:ze,useEffect:po,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,tl(4194308,4,xc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return tl(4194308,4,e,t)},useInsertionEffect:function(e,t){return tl(4,2,e,t)},useMemo:function(e,t){var n=Ge();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ge();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=hp.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Ge();return e={current:e},t.memoizedState=e},useState:fo,useDebugValue:sa,useDeferredValue:function(e){return Ge().memoizedState=e},useTransition:function(){var e=fo(!1),t=e[0];return e=mp.bind(null,e[1]),Ge().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,l=Ge();if(W){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),le===null)throw Error(k(349));Bt&30||oc(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,po(cc.bind(null,r,i,e),[e]),r.flags|=2048,fr(9,uc.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Ge(),t=le.identifierPrefix;if(W){var n=rt,r=nt;n=(r&~(1<<32-Fe(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=cr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=pp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},yp={readContext:ze,useCallback:yc,useContext:ze,useEffect:la,useImperativeHandle:gc,useInsertionEffect:mc,useLayoutEffect:hc,useMemo:vc,useReducer:xs,useRef:pc,useState:function(){return xs(dr)},useDebugValue:sa,useDeferredValue:function(e){var t=Le();return wc(t,ee.memoizedState,e)},useTransition:function(){var e=xs(dr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:ic,useSyncExternalStore:ac,useId:jc,unstable_isNewReconciler:!1},vp={readContext:ze,useCallback:yc,useContext:ze,useEffect:la,useImperativeHandle:gc,useInsertionEffect:mc,useLayoutEffect:hc,useMemo:vc,useReducer:gs,useRef:pc,useState:function(){return gs(dr)},useDebugValue:sa,useDeferredValue:function(e){var t=Le();return ee===null?t.memoizedState=e:wc(t,ee.memoizedState,e)},useTransition:function(){var e=gs(dr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:ic,useSyncExternalStore:ac,useId:jc,unstable_isNewReconciler:!1};function Oe(e,t){if(e&&e.defaultProps){t=G({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ii(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:G({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Dl={isMounted:function(e){return(e=e._reactInternals)?Gt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pe(),l=Nt(e),i=lt(r,l);i.payload=t,n!=null&&(i.callback=n),t=kt(e,i,l),t!==null&&(Ue(t,e,l,r),Jr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pe(),l=Nt(e),i=lt(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=kt(e,i,l),t!==null&&(Ue(t,e,l,r),Jr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pe(),r=Nt(e),l=lt(n,r);l.tag=2,t!=null&&(l.callback=t),t=kt(e,l,r),t!==null&&(Ue(t,e,r,n),Jr(t,e,r))}};function mo(e,t,n,r,l,i,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,a):t.prototype&&t.prototype.isPureReactComponent?!lr(n,r)||!lr(l,i):!0}function Sc(e,t,n){var r=!1,l=Ct,i=t.contextType;return typeof i=="object"&&i!==null?i=ze(i):(l=ve(t)?Ut:de.current,r=t.contextTypes,i=(r=r!=null)?yn(e,l):Ct),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Dl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function ho(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Dl.enqueueReplaceState(t,t.state,null)}function ai(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Xi(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=ze(i):(i=ve(t)?Ut:de.current,l.context=yn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ii(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Dl.enqueueReplaceState(l,l.state,null),jl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function kn(e,t){try{var n="",r=t;do n+=Hd(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function ys(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function oi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var wp=typeof WeakMap=="function"?WeakMap:Map;function _c(e,t,n){n=lt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){_l||(_l=!0,yi=r),oi(e,t)},n}function Cc(e,t,n){n=lt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){oi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){oi(e,t),typeof r!="function"&&(bt===null?bt=new Set([this]):bt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function xo(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new wp;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=zp.bind(null,e,t,n),t.then(e,e))}function go(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function yo(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=lt(-1,1),t.tag=2,kt(n,t,1))),n.lanes|=1),e)}var jp=ct.ReactCurrentOwner,ge=!1;function fe(e,t,n,r){t.child=e===null?nc(t,null,n,r):wn(t,e.child,n,r)}function vo(e,t,n,r,l){n=n.render;var i=t.ref;return hn(t,l),r=na(e,t,n,r,i,l),n=ra(),e!==null&&!ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,ut(e,t,l)):(W&&n&&Bi(t),t.flags|=1,fe(e,t,r,l),t.child)}function wo(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!pa(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Ec(e,t,i,r,l)):(e=sl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:lr,n(a,r)&&e.ref===t.ref)return ut(e,t,l)}return t.flags|=1,e=St(i,r),e.ref=t.ref,e.return=t,t.child=e}function Ec(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(lr(i,r)&&e.ref===t.ref)if(ge=!1,t.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(ge=!0);else return t.lanes=e.lanes,ut(e,t,l)}return ui(e,t,n,r,l)}function Rc(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(un,je),je|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(un,je),je|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,F(un,je),je|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,F(un,je),je|=r;return fe(e,t,l,n),t.child}function Ic(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ui(e,t,n,r,l){var i=ve(n)?Ut:de.current;return i=yn(t,i),hn(t,l),n=na(e,t,n,r,i,l),r=ra(),e!==null&&!ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,ut(e,t,l)):(W&&r&&Bi(t),t.flags|=1,fe(e,t,n,l),t.child)}function jo(e,t,n,r,l){if(ve(n)){var i=!0;xl(t)}else i=!1;if(hn(t,l),t.stateNode===null)nl(e,t),Sc(t,n,r),ai(t,n,r,l),r=!0;else if(e===null){var a=t.stateNode,o=t.memoizedProps;a.props=o;var u=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=ze(c):(c=ve(n)?Ut:de.current,c=yn(t,c));var m=n.getDerivedStateFromProps,x=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function";x||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==r||u!==c)&&ho(t,a,r,c),pt=!1;var p=t.memoizedState;a.state=p,jl(t,r,a,l),u=t.memoizedState,o!==r||p!==u||ye.current||pt?(typeof m=="function"&&(ii(t,n,m,r),u=t.memoizedState),(o=pt||mo(t,n,o,r,p,u,c))?(x||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),a.props=r,a.state=u,a.context=c,r=o):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,lc(e,t),o=t.memoizedProps,c=t.type===t.elementType?o:Oe(t.type,o),a.props=c,x=t.pendingProps,p=a.context,u=n.contextType,typeof u=="object"&&u!==null?u=ze(u):(u=ve(n)?Ut:de.current,u=yn(t,u));var g=n.getDerivedStateFromProps;(m=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==x||p!==u)&&ho(t,a,r,u),pt=!1,p=t.memoizedState,a.state=p,jl(t,r,a,l);var v=t.memoizedState;o!==x||p!==v||ye.current||pt?(typeof g=="function"&&(ii(t,n,g,r),v=t.memoizedState),(c=pt||mo(t,n,c,r,p,v,u)||!1)?(m||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,v,u),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,v,u)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),a.props=r,a.state=v,a.context=u,r=c):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return ci(e,t,n,r,i,l)}function ci(e,t,n,r,l,i){Ic(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return l&&so(t,n,!1),ut(e,t,i);r=t.stateNode,jp.current=t;var o=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=wn(t,e.child,null,i),t.child=wn(t,null,o,i)):fe(e,t,o,i),t.memoizedState=r.state,l&&so(t,n,!0),t.child}function qc(e){var t=e.stateNode;t.pendingContext?lo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&lo(e,t.context,!1),Zi(e,t.containerInfo)}function ko(e,t,n,r,l){return vn(),Hi(l),t.flags|=256,fe(e,t,n,r),t.child}var di={dehydrated:null,treeContext:null,retryLane:0};function fi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mc(e,t,n){var r=t.pendingProps,l=H.current,i=!1,a=(t.flags&128)!==0,o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:(l&2)!==0),o?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),F(H,l&1),e===null)return li(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,i?(r=t.mode,i=t.child,a={mode:"hidden",children:a},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=a):i=Ul(a,r,0,null),e=Ft(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=fi(n),t.memoizedState=di,e):ia(t,a));if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null))return kp(e,t,a,r,o,l,n);if(i){i=r.fallback,a=t.mode,l=e.child,o=l.sibling;var u={mode:"hidden",children:r.children};return!(a&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=St(l,u),r.subtreeFlags=l.subtreeFlags&14680064),o!==null?i=St(o,i):(i=Ft(i,a,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,a=e.child.memoizedState,a=a===null?fi(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=e.childLanes&~n,t.memoizedState=di,r}return i=e.child,e=i.sibling,r=St(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ia(e,t){return t=Ul({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Or(e,t,n,r){return r!==null&&Hi(r),wn(t,e.child,null,n),e=ia(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kp(e,t,n,r,l,i,a){if(n)return t.flags&256?(t.flags&=-257,r=ys(Error(k(422))),Or(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=Ul({mode:"visible",children:r.children},l,0,null),i=Ft(i,l,a,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&wn(t,e.child,null,a),t.child.memoizedState=fi(a),t.memoizedState=di,i);if(!(t.mode&1))return Or(e,t,a,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var o=r.dgst;return r=o,i=Error(k(419)),r=ys(i,r,void 0),Or(e,t,a,r)}if(o=(a&e.childLanes)!==0,ge||o){if(r=le,r!==null){switch(a&-a){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|a)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,ot(e,l),Ue(r,e,l,-1))}return fa(),r=ys(Error(k(421))),Or(e,t,a,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Lp.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,be=jt(l.nextSibling),Ne=t,W=!0,$e=null,e!==null&&(Ie[qe++]=nt,Ie[qe++]=rt,Ie[qe++]=Qt,nt=e.id,rt=e.overflow,Qt=t),t=ia(t,r.children),t.flags|=4096,t)}function bo(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),si(e.return,t,n)}function vs(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Tc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(fe(e,t,r.children,n),r=H.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bo(e,n,t);else if(e.tag===19)bo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(H,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&kl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),vs(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&kl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}vs(t,!0,n,null,i);break;case"together":vs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function nl(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ut(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=St(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=St(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bp(e,t,n){switch(t.tag){case 3:qc(t),vn();break;case 5:sc(t);break;case 1:ve(t.type)&&xl(t);break;case 4:Zi(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;F(vl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(H,H.current&1),t.flags|=128,null):n&t.child.childLanes?Mc(e,t,n):(F(H,H.current&1),e=ut(e,t,n),e!==null?e.sibling:null);F(H,H.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Tc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),F(H,H.current),r)break;return null;case 22:case 23:return t.lanes=0,Rc(e,t,n)}return ut(e,t,n)}var zc,pi,Lc,Pc;zc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};pi=function(){};Lc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Dt(Ze.current);var i=null;switch(n){case"input":l=Ls(e,l),r=Ls(e,r),i=[];break;case"select":l=G({},l,{value:void 0}),r=G({},r,{value:void 0}),i=[];break;case"textarea":l=Os(e,l),r=Os(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ml)}$s(n,r);var a;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var o=l[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Xn.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var u=r[c];if(o=l!=null?l[c]:void 0,r.hasOwnProperty(c)&&u!==o&&(u!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||u&&u.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in u)u.hasOwnProperty(a)&&o[a]!==u[a]&&(n||(n={}),n[a]=u[a])}else n||(i||(i=[]),i.push(c,n)),n=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(i=i||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Xn.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&U("scroll",e),i||o===u||(i=[])):(i=i||[]).push(c,u))}n&&(i=i||[]).push("style",n);var c=i;(t.updateQueue=c)&&(t.flags|=4)}};Pc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Pn(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Np(e,t,n){var r=t.pendingProps;switch(Wi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ue(t),null;case 1:return ve(t.type)&&hl(),ue(t),null;case 3:return r=t.stateNode,jn(),Q(ye),Q(de),ea(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Pr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,$e!==null&&(ji($e),$e=null))),pi(e,t),ue(t),null;case 5:Ji(t);var l=Dt(ur.current);if(n=t.type,e!==null&&t.stateNode!=null)Lc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return ue(t),null}if(e=Dt(Ze.current),Pr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Ke]=t,r[ar]=i,e=(t.mode&1)!==0,n){case"dialog":U("cancel",r),U("close",r);break;case"iframe":case"object":case"embed":U("load",r);break;case"video":case"audio":for(l=0;l<Fn.length;l++)U(Fn[l],r);break;case"source":U("error",r);break;case"img":case"image":case"link":U("error",r),U("load",r);break;case"details":U("toggle",r);break;case"input":qa(r,i),U("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},U("invalid",r);break;case"textarea":Ta(r,i),U("invalid",r)}$s(n,i),l=null;for(var a in i)if(i.hasOwnProperty(a)){var o=i[a];a==="children"?typeof o=="string"?r.textContent!==o&&(i.suppressHydrationWarning!==!0&&Lr(r.textContent,o,e),l=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(i.suppressHydrationWarning!==!0&&Lr(r.textContent,o,e),l=["children",""+o]):Xn.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&U("scroll",r)}switch(n){case"input":Cr(r),Ma(r,i,!0);break;case"textarea":Cr(r),za(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=ml)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[Ke]=t,e[ar]=r,zc(e,t,!1,!1),t.stateNode=e;e:{switch(a=Fs(n,r),n){case"dialog":U("cancel",e),U("close",e),l=r;break;case"iframe":case"object":case"embed":U("load",e),l=r;break;case"video":case"audio":for(l=0;l<Fn.length;l++)U(Fn[l],e);l=r;break;case"source":U("error",e),l=r;break;case"img":case"image":case"link":U("error",e),U("load",e),l=r;break;case"details":U("toggle",e),l=r;break;case"input":qa(e,r),l=Ls(e,r),U("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=G({},r,{value:void 0}),U("invalid",e);break;case"textarea":Ta(e,r),l=Os(e,r),U("invalid",e);break;default:l=r}$s(n,l),o=l;for(i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="style"?pu(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&du(e,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Zn(e,u):typeof u=="number"&&Zn(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Xn.hasOwnProperty(i)?u!=null&&i==="onScroll"&&U("scroll",e):u!=null&&Ii(e,i,u,a))}switch(n){case"input":Cr(e),Ma(e,r,!1);break;case"textarea":Cr(e),za(e);break;case"option":r.value!=null&&e.setAttribute("value",""+_t(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?dn(e,!!r.multiple,i,!1):r.defaultValue!=null&&dn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ml)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ue(t),null;case 6:if(e&&t.stateNode!=null)Pc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Dt(ur.current),Dt(Ze.current),Pr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ke]=t,(i=r.nodeValue!==n)&&(e=Ne,e!==null))switch(e.tag){case 3:Lr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Lr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ke]=t,t.stateNode=r}return ue(t),null;case 13:if(Q(H),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&be!==null&&t.mode&1&&!(t.flags&128))ec(),vn(),t.flags|=98560,i=!1;else if(i=Pr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(k(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(k(317));i[Ke]=t}else vn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ue(t),i=!1}else $e!==null&&(ji($e),$e=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||H.current&1?te===0&&(te=3):fa())),t.updateQueue!==null&&(t.flags|=4),ue(t),null);case 4:return jn(),pi(e,t),e===null&&sr(t.stateNode.containerInfo),ue(t),null;case 10:return Ki(t.type._context),ue(t),null;case 17:return ve(t.type)&&hl(),ue(t),null;case 19:if(Q(H),i=t.memoizedState,i===null)return ue(t),null;if(r=(t.flags&128)!==0,a=i.rendering,a===null)if(r)Pn(i,!1);else{if(te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=kl(e),a!==null){for(t.flags|=128,Pn(i,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,e=a.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(H,H.current&1|2),t.child}e=e.sibling}i.tail!==null&&Z()>bn&&(t.flags|=128,r=!0,Pn(i,!1),t.lanes=4194304)}else{if(!r)if(e=kl(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Pn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!W)return ue(t),null}else 2*Z()-i.renderingStartTime>bn&&n!==1073741824&&(t.flags|=128,r=!0,Pn(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(n=i.last,n!==null?n.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Z(),t.sibling=null,n=H.current,F(H,r?n&1|2:n&1),t):(ue(t),null);case 22:case 23:return da(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?je&1073741824&&(ue(t),t.subtreeFlags&6&&(t.flags|=8192)):ue(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function Sp(e,t){switch(Wi(t),t.tag){case 1:return ve(t.type)&&hl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(),Q(ye),Q(de),ea(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ji(t),null;case 13:if(Q(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));vn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(H),null;case 4:return jn(),null;case 10:return Ki(t.type._context),null;case 22:case 23:return da(),null;case 24:return null;default:return null}}var Dr=!1,ce=!1,_p=typeof WeakSet=="function"?WeakSet:Set,E=null;function on(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Y(e,t,r)}else n.current=null}function mi(e,t,n){try{n()}catch(r){Y(e,t,r)}}var No=!1;function Cp(e,t){if(Xs=dl,e=Fu(),Qi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,o=-1,u=-1,c=0,m=0,x=e,p=null;t:for(;;){for(var g;x!==n||l!==0&&x.nodeType!==3||(o=a+l),x!==i||r!==0&&x.nodeType!==3||(u=a+r),x.nodeType===3&&(a+=x.nodeValue.length),(g=x.firstChild)!==null;)p=x,x=g;for(;;){if(x===e)break t;if(p===n&&++c===l&&(o=a),p===i&&++m===r&&(u=a),(g=x.nextSibling)!==null)break;x=p,p=x.parentNode}x=g}n=o===-1||u===-1?null:{start:o,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Zs={focusedElem:e,selectionRange:n},dl=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var j=v.memoizedProps,S=v.memoizedState,d=t.stateNode,f=d.getSnapshotBeforeUpdate(t.elementType===t.type?j:Oe(t.type,j),S);d.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(w){Y(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return v=No,No=!1,v}function Gn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&mi(t,n,i)}l=l.next}while(l!==r)}}function $l(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function hi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ac(e){var t=e.alternate;t!==null&&(e.alternate=null,Ac(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ke],delete t[ar],delete t[ti],delete t[up],delete t[cp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Oc(e){return e.tag===5||e.tag===3||e.tag===4}function So(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Oc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ml));else if(r!==4&&(e=e.child,e!==null))for(xi(e,t,n),e=e.sibling;e!==null;)xi(e,t,n),e=e.sibling}function gi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(gi(e,t,n),e=e.sibling;e!==null;)gi(e,t,n),e=e.sibling}var se=null,De=!1;function dt(e,t,n){for(n=n.child;n!==null;)Dc(e,t,n),n=n.sibling}function Dc(e,t,n){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(Ml,n)}catch{}switch(n.tag){case 5:ce||on(n,t);case 6:var r=se,l=De;se=null,dt(e,t,n),se=r,De=l,se!==null&&(De?(e=se,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):se.removeChild(n.stateNode));break;case 18:se!==null&&(De?(e=se,n=n.stateNode,e.nodeType===8?fs(e.parentNode,n):e.nodeType===1&&fs(e,n),nr(e)):fs(se,n.stateNode));break;case 4:r=se,l=De,se=n.stateNode.containerInfo,De=!0,dt(e,t,n),se=r,De=l;break;case 0:case 11:case 14:case 15:if(!ce&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,a=i.destroy;i=i.tag,a!==void 0&&(i&2||i&4)&&mi(n,t,a),l=l.next}while(l!==r)}dt(e,t,n);break;case 1:if(!ce&&(on(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(o){Y(n,t,o)}dt(e,t,n);break;case 21:dt(e,t,n);break;case 22:n.mode&1?(ce=(r=ce)||n.memoizedState!==null,dt(e,t,n),ce=r):dt(e,t,n);break;default:dt(e,t,n)}}function _o(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new _p),t.forEach(function(r){var l=Pp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Ae(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,a=t,o=a;e:for(;o!==null;){switch(o.tag){case 5:se=o.stateNode,De=!1;break e;case 3:se=o.stateNode.containerInfo,De=!0;break e;case 4:se=o.stateNode.containerInfo,De=!0;break e}o=o.return}if(se===null)throw Error(k(160));Dc(i,a,l),se=null,De=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(c){Y(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)$c(t,e),t=t.sibling}function $c(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ae(t,e),Ve(e),r&4){try{Gn(3,e,e.return),$l(3,e)}catch(j){Y(e,e.return,j)}try{Gn(5,e,e.return)}catch(j){Y(e,e.return,j)}}break;case 1:Ae(t,e),Ve(e),r&512&&n!==null&&on(n,n.return);break;case 5:if(Ae(t,e),Ve(e),r&512&&n!==null&&on(n,n.return),e.flags&32){var l=e.stateNode;try{Zn(l,"")}catch(j){Y(e,e.return,j)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,a=n!==null?n.memoizedProps:i,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&i.type==="radio"&&i.name!=null&&ou(l,i),Fs(o,a);var c=Fs(o,i);for(a=0;a<u.length;a+=2){var m=u[a],x=u[a+1];m==="style"?pu(l,x):m==="dangerouslySetInnerHTML"?du(l,x):m==="children"?Zn(l,x):Ii(l,m,x,c)}switch(o){case"input":Ps(l,i);break;case"textarea":uu(l,i);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var g=i.value;g!=null?dn(l,!!i.multiple,g,!1):p!==!!i.multiple&&(i.defaultValue!=null?dn(l,!!i.multiple,i.defaultValue,!0):dn(l,!!i.multiple,i.multiple?[]:"",!1))}l[ar]=i}catch(j){Y(e,e.return,j)}}break;case 6:if(Ae(t,e),Ve(e),r&4){if(e.stateNode===null)throw Error(k(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(j){Y(e,e.return,j)}}break;case 3:if(Ae(t,e),Ve(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{nr(t.containerInfo)}catch(j){Y(e,e.return,j)}break;case 4:Ae(t,e),Ve(e);break;case 13:Ae(t,e),Ve(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(ua=Z())),r&4&&_o(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ce=(c=ce)||m,Ae(t,e),ce=c):Ae(t,e),Ve(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(E=e,m=e.child;m!==null;){for(x=E=m;E!==null;){switch(p=E,g=p.child,p.tag){case 0:case 11:case 14:case 15:Gn(4,p,p.return);break;case 1:on(p,p.return);var v=p.stateNode;if(typeof v.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(j){Y(r,n,j)}}break;case 5:on(p,p.return);break;case 22:if(p.memoizedState!==null){Eo(x);continue}}g!==null?(g.return=p,E=g):Eo(x)}m=m.sibling}e:for(m=null,x=e;;){if(x.tag===5){if(m===null){m=x;try{l=x.stateNode,c?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=x.stateNode,u=x.memoizedProps.style,a=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=fu("display",a))}catch(j){Y(e,e.return,j)}}}else if(x.tag===6){if(m===null)try{x.stateNode.nodeValue=c?"":x.memoizedProps}catch(j){Y(e,e.return,j)}}else if((x.tag!==22&&x.tag!==23||x.memoizedState===null||x===e)&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===e)break e;for(;x.sibling===null;){if(x.return===null||x.return===e)break e;m===x&&(m=null),x=x.return}m===x&&(m=null),x.sibling.return=x.return,x=x.sibling}}break;case 19:Ae(t,e),Ve(e),r&4&&_o(e);break;case 21:break;default:Ae(t,e),Ve(e)}}function Ve(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Oc(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Zn(l,""),r.flags&=-33);var i=So(e);gi(e,i,l);break;case 3:case 4:var a=r.stateNode.containerInfo,o=So(e);xi(e,o,a);break;default:throw Error(k(161))}}catch(u){Y(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ep(e,t,n){E=e,Fc(e)}function Fc(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var l=E,i=l.child;if(l.tag===22&&r){var a=l.memoizedState!==null||Dr;if(!a){var o=l.alternate,u=o!==null&&o.memoizedState!==null||ce;o=Dr;var c=ce;if(Dr=a,(ce=u)&&!c)for(E=l;E!==null;)a=E,u=a.child,a.tag===22&&a.memoizedState!==null?Ro(l):u!==null?(u.return=a,E=u):Ro(l);for(;i!==null;)E=i,Fc(i),i=i.sibling;E=l,Dr=o,ce=c}Co(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,E=i):Co(e)}}function Co(e){for(;E!==null;){var t=E;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ce||$l(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ce)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Oe(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&co(t,i,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}co(t,a,n)}break;case 5:var o=t.stateNode;if(n===null&&t.flags&4){n=o;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var x=m.dehydrated;x!==null&&nr(x)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}ce||t.flags&512&&hi(t)}catch(p){Y(t,t.return,p)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function Eo(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function Ro(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{$l(4,t)}catch(u){Y(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(u){Y(t,l,u)}}var i=t.return;try{hi(t)}catch(u){Y(t,i,u)}break;case 5:var a=t.return;try{hi(t)}catch(u){Y(t,a,u)}}}catch(u){Y(t,t.return,u)}if(t===e){E=null;break}var o=t.sibling;if(o!==null){o.return=t.return,E=o;break}E=t.return}}var Rp=Math.ceil,Sl=ct.ReactCurrentDispatcher,aa=ct.ReactCurrentOwner,Te=ct.ReactCurrentBatchConfig,D=0,le=null,J=null,ie=0,je=0,un=It(0),te=0,pr=null,Wt=0,Fl=0,oa=0,Kn=null,xe=null,ua=0,bn=1/0,et=null,_l=!1,yi=null,bt=null,$r=!1,gt=null,Cl=0,Yn=0,vi=null,rl=-1,ll=0;function pe(){return D&6?Z():rl!==-1?rl:rl=Z()}function Nt(e){return e.mode&1?D&2&&ie!==0?ie&-ie:fp.transition!==null?(ll===0&&(ll=Su()),ll):(e=$,e!==0||(e=window.event,e=e===void 0?16:Mu(e.type)),e):1}function Ue(e,t,n,r){if(50<Yn)throw Yn=0,vi=null,Error(k(185));vr(e,n,r),(!(D&2)||e!==le)&&(e===le&&(!(D&2)&&(Fl|=n),te===4&&ht(e,ie)),we(e,r),n===1&&D===0&&!(t.mode&1)&&(bn=Z()+500,Al&&qt()))}function we(e,t){var n=e.callbackNode;ff(e,t);var r=cl(e,e===le?ie:0);if(r===0)n!==null&&Aa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Aa(n),t===1)e.tag===0?dp(Io.bind(null,e)):Xu(Io.bind(null,e)),ap(function(){!(D&6)&&qt()}),n=null;else{switch(_u(r)){case 1:n=Li;break;case 4:n=bu;break;case 16:n=ul;break;case 536870912:n=Nu;break;default:n=ul}n=Kc(n,Uc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Uc(e,t){if(rl=-1,ll=0,D&6)throw Error(k(327));var n=e.callbackNode;if(xn()&&e.callbackNode!==n)return null;var r=cl(e,e===le?ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=El(e,r);else{t=r;var l=D;D|=2;var i=Bc();(le!==e||ie!==t)&&(et=null,bn=Z()+500,$t(e,t));do try{Mp();break}catch(o){Qc(e,o)}while(!0);Gi(),Sl.current=i,D=l,J!==null?t=0:(le=null,ie=0,t=te)}if(t!==0){if(t===2&&(l=Hs(e),l!==0&&(r=l,t=wi(e,l))),t===1)throw n=pr,$t(e,0),ht(e,r),we(e,Z()),n;if(t===6)ht(e,r);else{if(l=e.current.alternate,!(r&30)&&!Ip(l)&&(t=El(e,r),t===2&&(i=Hs(e),i!==0&&(r=i,t=wi(e,i))),t===1))throw n=pr,$t(e,0),ht(e,r),we(e,Z()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:Lt(e,xe,et);break;case 3:if(ht(e,r),(r&130023424)===r&&(t=ua+500-Z(),10<t)){if(cl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){pe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ei(Lt.bind(null,e,xe,et),t);break}Lt(e,xe,et);break;case 4:if(ht(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var a=31-Fe(r);i=1<<a,a=t[a],a>l&&(l=a),r&=~i}if(r=l,r=Z()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Rp(r/1960))-r,10<r){e.timeoutHandle=ei(Lt.bind(null,e,xe,et),r);break}Lt(e,xe,et);break;case 5:Lt(e,xe,et);break;default:throw Error(k(329))}}}return we(e,Z()),e.callbackNode===n?Uc.bind(null,e):null}function wi(e,t){var n=Kn;return e.current.memoizedState.isDehydrated&&($t(e,t).flags|=256),e=El(e,t),e!==2&&(t=xe,xe=n,t!==null&&ji(t)),e}function ji(e){xe===null?xe=e:xe.push.apply(xe,e)}function Ip(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Be(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ht(e,t){for(t&=~oa,t&=~Fl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Fe(t),r=1<<n;e[n]=-1,t&=~r}}function Io(e){if(D&6)throw Error(k(327));xn();var t=cl(e,0);if(!(t&1))return we(e,Z()),null;var n=El(e,t);if(e.tag!==0&&n===2){var r=Hs(e);r!==0&&(t=r,n=wi(e,r))}if(n===1)throw n=pr,$t(e,0),ht(e,t),we(e,Z()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Lt(e,xe,et),we(e,Z()),null}function ca(e,t){var n=D;D|=1;try{return e(t)}finally{D=n,D===0&&(bn=Z()+500,Al&&qt())}}function Ht(e){gt!==null&&gt.tag===0&&!(D&6)&&xn();var t=D;D|=1;var n=Te.transition,r=$;try{if(Te.transition=null,$=1,e)return e()}finally{$=r,Te.transition=n,D=t,!(D&6)&&qt()}}function da(){je=un.current,Q(un)}function $t(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,ip(n)),J!==null)for(n=J.return;n!==null;){var r=n;switch(Wi(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&hl();break;case 3:jn(),Q(ye),Q(de),ea();break;case 5:Ji(r);break;case 4:jn();break;case 13:Q(H);break;case 19:Q(H);break;case 10:Ki(r.type._context);break;case 22:case 23:da()}n=n.return}if(le=e,J=e=St(e.current,null),ie=je=t,te=0,pr=null,oa=Fl=Wt=0,xe=Kn=null,Ot!==null){for(t=0;t<Ot.length;t++)if(n=Ot[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=l,r.next=a}n.pending=r}Ot=null}return e}function Qc(e,t){do{var n=J;try{if(Gi(),el.current=Nl,bl){for(var r=V.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}bl=!1}if(Bt=0,re=ee=V=null,Vn=!1,cr=0,aa.current=null,n===null||n.return===null){te=1,pr=t,J=null;break}e:{var i=e,a=n.return,o=n,u=t;if(t=ie,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,m=o,x=m.tag;if(!(m.mode&1)&&(x===0||x===11||x===15)){var p=m.alternate;p?(m.updateQueue=p.updateQueue,m.memoizedState=p.memoizedState,m.lanes=p.lanes):(m.updateQueue=null,m.memoizedState=null)}var g=go(a);if(g!==null){g.flags&=-257,yo(g,a,o,i,t),g.mode&1&&xo(i,c,t),t=g,u=c;var v=t.updateQueue;if(v===null){var j=new Set;j.add(u),t.updateQueue=j}else v.add(u);break e}else{if(!(t&1)){xo(i,c,t),fa();break e}u=Error(k(426))}}else if(W&&o.mode&1){var S=go(a);if(S!==null){!(S.flags&65536)&&(S.flags|=256),yo(S,a,o,i,t),Hi(kn(u,o));break e}}i=u=kn(u,o),te!==4&&(te=2),Kn===null?Kn=[i]:Kn.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=_c(i,u,t);uo(i,d);break e;case 1:o=u;var f=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof f.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(bt===null||!bt.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var w=Cc(i,o,t);uo(i,w);break e}}i=i.return}while(i!==null)}Hc(n)}catch(y){t=y,J===n&&n!==null&&(J=n=n.return);continue}break}while(!0)}function Bc(){var e=Sl.current;return Sl.current=Nl,e===null?Nl:e}function fa(){(te===0||te===3||te===2)&&(te=4),le===null||!(Wt&268435455)&&!(Fl&268435455)||ht(le,ie)}function El(e,t){var n=D;D|=2;var r=Bc();(le!==e||ie!==t)&&(et=null,$t(e,t));do try{qp();break}catch(l){Qc(e,l)}while(!0);if(Gi(),D=n,Sl.current=r,J!==null)throw Error(k(261));return le=null,ie=0,te}function qp(){for(;J!==null;)Wc(J)}function Mp(){for(;J!==null&&!nf();)Wc(J)}function Wc(e){var t=Gc(e.alternate,e,je);e.memoizedProps=e.pendingProps,t===null?Hc(e):J=t,aa.current=null}function Hc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Sp(n,t),n!==null){n.flags&=32767,J=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{te=6,J=null;return}}else if(n=Np(n,t,je),n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);te===0&&(te=5)}function Lt(e,t,n){var r=$,l=Te.transition;try{Te.transition=null,$=1,Tp(e,t,n,r)}finally{Te.transition=l,$=r}return null}function Tp(e,t,n,r){do xn();while(gt!==null);if(D&6)throw Error(k(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(pf(e,i),e===le&&(J=le=null,ie=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||$r||($r=!0,Kc(ul,function(){return xn(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Te.transition,Te.transition=null;var a=$;$=1;var o=D;D|=4,aa.current=null,Cp(e,n),$c(n,e),Jf(Zs),dl=!!Xs,Zs=Xs=null,e.current=n,Ep(n),rf(),D=o,$=a,Te.transition=i}else e.current=n;if($r&&($r=!1,gt=e,Cl=l),i=e.pendingLanes,i===0&&(bt=null),af(n.stateNode),we(e,Z()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(_l)throw _l=!1,e=yi,yi=null,e;return Cl&1&&e.tag!==0&&xn(),i=e.pendingLanes,i&1?e===vi?Yn++:(Yn=0,vi=e):Yn=0,qt(),null}function xn(){if(gt!==null){var e=_u(Cl),t=Te.transition,n=$;try{if(Te.transition=null,$=16>e?16:e,gt===null)var r=!1;else{if(e=gt,gt=null,Cl=0,D&6)throw Error(k(331));var l=D;for(D|=4,E=e.current;E!==null;){var i=E,a=i.child;if(E.flags&16){var o=i.deletions;if(o!==null){for(var u=0;u<o.length;u++){var c=o[u];for(E=c;E!==null;){var m=E;switch(m.tag){case 0:case 11:case 15:Gn(8,m,i)}var x=m.child;if(x!==null)x.return=m,E=x;else for(;E!==null;){m=E;var p=m.sibling,g=m.return;if(Ac(m),m===c){E=null;break}if(p!==null){p.return=g,E=p;break}E=g}}}var v=i.alternate;if(v!==null){var j=v.child;if(j!==null){v.child=null;do{var S=j.sibling;j.sibling=null,j=S}while(j!==null)}}E=i}}if(i.subtreeFlags&2064&&a!==null)a.return=i,E=a;else e:for(;E!==null;){if(i=E,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Gn(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,E=d;break e}E=i.return}}var f=e.current;for(E=f;E!==null;){a=E;var h=a.child;if(a.subtreeFlags&2064&&h!==null)h.return=a,E=h;else e:for(a=f;E!==null;){if(o=E,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:$l(9,o)}}catch(y){Y(o,o.return,y)}if(o===a){E=null;break e}var w=o.sibling;if(w!==null){w.return=o.return,E=w;break e}E=o.return}}if(D=l,qt(),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(Ml,e)}catch{}r=!0}return r}finally{$=n,Te.transition=t}}return!1}function qo(e,t,n){t=kn(n,t),t=_c(e,t,1),e=kt(e,t,1),t=pe(),e!==null&&(vr(e,1,t),we(e,t))}function Y(e,t,n){if(e.tag===3)qo(e,e,n);else for(;t!==null;){if(t.tag===3){qo(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(bt===null||!bt.has(r))){e=kn(n,e),e=Cc(t,e,1),t=kt(t,e,1),e=pe(),t!==null&&(vr(t,1,e),we(t,e));break}}t=t.return}}function zp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=pe(),e.pingedLanes|=e.suspendedLanes&n,le===e&&(ie&n)===n&&(te===4||te===3&&(ie&130023424)===ie&&500>Z()-ua?$t(e,0):oa|=n),we(e,t)}function Vc(e,t){t===0&&(e.mode&1?(t=Ir,Ir<<=1,!(Ir&130023424)&&(Ir=4194304)):t=1);var n=pe();e=ot(e,t),e!==null&&(vr(e,t,n),we(e,n))}function Lp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Vc(e,n)}function Pp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),Vc(e,n)}var Gc;Gc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ye.current)ge=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ge=!1,bp(e,t,n);ge=!!(e.flags&131072)}else ge=!1,W&&t.flags&1048576&&Zu(t,yl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;nl(e,t),e=t.pendingProps;var l=yn(t,de.current);hn(t,n),l=na(null,t,r,e,l,n);var i=ra();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ve(r)?(i=!0,xl(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Xi(t),l.updater=Dl,t.stateNode=l,l._reactInternals=t,ai(t,r,e,n),t=ci(null,t,r,!0,i,n)):(t.tag=0,W&&i&&Bi(t),fe(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(nl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Op(r),e=Oe(r,e),l){case 0:t=ui(null,t,r,e,n);break e;case 1:t=jo(null,t,r,e,n);break e;case 11:t=vo(null,t,r,e,n);break e;case 14:t=wo(null,t,r,Oe(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Oe(r,l),ui(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Oe(r,l),jo(e,t,r,l,n);case 3:e:{if(qc(t),e===null)throw Error(k(387));r=t.pendingProps,i=t.memoizedState,l=i.element,lc(e,t),jl(t,r,null,n);var a=t.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=kn(Error(k(423)),t),t=ko(e,t,r,n,l);break e}else if(r!==l){l=kn(Error(k(424)),t),t=ko(e,t,r,n,l);break e}else for(be=jt(t.stateNode.containerInfo.firstChild),Ne=t,W=!0,$e=null,n=nc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(vn(),r===l){t=ut(e,t,n);break e}fe(e,t,r,n)}t=t.child}return t;case 5:return sc(t),e===null&&li(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,a=l.children,Js(r,l)?a=null:i!==null&&Js(r,i)&&(t.flags|=32),Ic(e,t),fe(e,t,a,n),t.child;case 6:return e===null&&li(t),null;case 13:return Mc(e,t,n);case 4:return Zi(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=wn(t,null,r,n):fe(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Oe(r,l),vo(e,t,r,l,n);case 7:return fe(e,t,t.pendingProps,n),t.child;case 8:return fe(e,t,t.pendingProps.children,n),t.child;case 12:return fe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,a=l.value,F(vl,r._currentValue),r._currentValue=a,i!==null)if(Be(i.value,a)){if(i.children===l.children&&!ye.current){t=ut(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){a=i.child;for(var u=o.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=lt(-1,n&-n),u.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?u.next=u:(u.next=m.next,m.next=u),c.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),si(i.return,n,t),o.lanes|=n;break}u=u.next}}else if(i.tag===10)a=i.type===t.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(k(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),si(a,n,t),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===t){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}fe(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,hn(t,n),l=ze(l),r=r(l),t.flags|=1,fe(e,t,r,n),t.child;case 14:return r=t.type,l=Oe(r,t.pendingProps),l=Oe(r.type,l),wo(e,t,r,l,n);case 15:return Ec(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Oe(r,l),nl(e,t),t.tag=1,ve(r)?(e=!0,xl(t)):e=!1,hn(t,n),Sc(t,r,l),ai(t,r,l,n),ci(null,t,r,!0,e,n);case 19:return Tc(e,t,n);case 22:return Rc(e,t,n)}throw Error(k(156,t.tag))};function Kc(e,t){return ku(e,t)}function Ap(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Me(e,t,n,r){return new Ap(e,t,n,r)}function pa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Op(e){if(typeof e=="function")return pa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Mi)return 11;if(e===Ti)return 14}return 2}function St(e,t){var n=e.alternate;return n===null?(n=Me(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function sl(e,t,n,r,l,i){var a=2;if(r=e,typeof e=="function")pa(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case Zt:return Ft(n.children,l,i,t);case qi:a=8,l|=8;break;case qs:return e=Me(12,n,t,l|2),e.elementType=qs,e.lanes=i,e;case Ms:return e=Me(13,n,t,l),e.elementType=Ms,e.lanes=i,e;case Ts:return e=Me(19,n,t,l),e.elementType=Ts,e.lanes=i,e;case su:return Ul(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ru:a=10;break e;case lu:a=9;break e;case Mi:a=11;break e;case Ti:a=14;break e;case ft:a=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Me(a,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function Ft(e,t,n,r){return e=Me(7,e,r,t),e.lanes=n,e}function Ul(e,t,n,r){return e=Me(22,e,r,t),e.elementType=su,e.lanes=n,e.stateNode={isHidden:!1},e}function ws(e,t,n){return e=Me(6,e,null,t),e.lanes=n,e}function js(e,t,n){return t=Me(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Dp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ts(0),this.expirationTimes=ts(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ts(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function ma(e,t,n,r,l,i,a,o,u){return e=new Dp(e,t,n,o,u),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Me(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xi(i),e}function $p(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Xt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Yc(e){if(!e)return Ct;e=e._reactInternals;e:{if(Gt(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ve(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(ve(n))return Yu(e,n,t)}return t}function Xc(e,t,n,r,l,i,a,o,u){return e=ma(n,r,!0,e,l,i,a,o,u),e.context=Yc(null),n=e.current,r=pe(),l=Nt(n),i=lt(r,l),i.callback=t??null,kt(n,i,l),e.current.lanes=l,vr(e,l,r),we(e,r),e}function Ql(e,t,n,r){var l=t.current,i=pe(),a=Nt(l);return n=Yc(n),t.context===null?t.context=n:t.pendingContext=n,t=lt(i,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=kt(l,t,a),e!==null&&(Ue(e,l,a,i),Jr(e,l,a)),a}function Rl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Mo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ha(e,t){Mo(e,t),(e=e.alternate)&&Mo(e,t)}function Fp(){return null}var Zc=typeof reportError=="function"?reportError:function(e){console.error(e)};function xa(e){this._internalRoot=e}Bl.prototype.render=xa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));Ql(e,t,null,null)};Bl.prototype.unmount=xa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ht(function(){Ql(null,e,null,null)}),t[at]=null}};function Bl(e){this._internalRoot=e}Bl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ru();e={blockedOn:null,target:e,priority:t};for(var n=0;n<mt.length&&t!==0&&t<mt[n].priority;n++);mt.splice(n,0,e),n===0&&qu(e)}};function ga(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function To(){}function Up(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var c=Rl(a);i.call(c)}}var a=Xc(t,r,e,0,null,!1,!1,"",To);return e._reactRootContainer=a,e[at]=a.current,sr(e.nodeType===8?e.parentNode:e),Ht(),a}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var o=r;r=function(){var c=Rl(u);o.call(c)}}var u=ma(e,0,!1,null,null,!1,!1,"",To);return e._reactRootContainer=u,e[at]=u.current,sr(e.nodeType===8?e.parentNode:e),Ht(function(){Ql(t,u,n,r)}),u}function Hl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var a=i;if(typeof l=="function"){var o=l;l=function(){var u=Rl(a);o.call(u)}}Ql(t,a,e,l)}else a=Up(n,t,e,l,r);return Rl(a)}Cu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=$n(t.pendingLanes);n!==0&&(Pi(t,n|1),we(t,Z()),!(D&6)&&(bn=Z()+500,qt()))}break;case 13:Ht(function(){var r=ot(e,1);if(r!==null){var l=pe();Ue(r,e,1,l)}}),ha(e,1)}};Ai=function(e){if(e.tag===13){var t=ot(e,134217728);if(t!==null){var n=pe();Ue(t,e,134217728,n)}ha(e,134217728)}};Eu=function(e){if(e.tag===13){var t=Nt(e),n=ot(e,t);if(n!==null){var r=pe();Ue(n,e,t,r)}ha(e,t)}};Ru=function(){return $};Iu=function(e,t){var n=$;try{return $=e,t()}finally{$=n}};Qs=function(e,t,n){switch(t){case"input":if(Ps(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Pl(r);if(!l)throw Error(k(90));au(r),Ps(r,l)}}}break;case"textarea":uu(e,n);break;case"select":t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}};xu=ca;gu=Ht;var Qp={usingClientEntryPoint:!1,Events:[jr,nn,Pl,mu,hu,ca]},An={findFiberByHostInstance:At,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Bp={bundleType:An.bundleType,version:An.version,rendererPackageName:An.rendererPackageName,rendererConfig:An.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ct.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=wu(e),e===null?null:e.stateNode},findFiberByHostInstance:An.findFiberByHostInstance||Fp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fr.isDisabled&&Fr.supportsFiber)try{Ml=Fr.inject(Bp),Xe=Fr}catch{}}_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qp;_e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ga(t))throw Error(k(200));return $p(e,t,null,n)};_e.createRoot=function(e,t){if(!ga(e))throw Error(k(299));var n=!1,r="",l=Zc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=ma(e,1,!1,null,null,n,!1,r,l),e[at]=t.current,sr(e.nodeType===8?e.parentNode:e),new xa(t)};_e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=wu(t),e=e===null?null:e.stateNode,e};_e.flushSync=function(e){return Ht(e)};_e.hydrate=function(e,t,n){if(!Wl(t))throw Error(k(200));return Hl(null,e,t,!0,n)};_e.hydrateRoot=function(e,t,n){if(!ga(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",a=Zc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=Xc(t,null,e,1,n??null,l,!1,i,a),e[at]=t.current,sr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Bl(t)};_e.render=function(e,t,n){if(!Wl(t))throw Error(k(200));return Hl(null,e,t,!1,n)};_e.unmountComponentAtNode=function(e){if(!Wl(e))throw Error(k(40));return e._reactRootContainer?(Ht(function(){Hl(null,null,e,!1,function(){e._reactRootContainer=null,e[at]=null})}),!0):!1};_e.unstable_batchedUpdates=ca;_e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Wl(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return Hl(e,t,n,!1,r)};_e.version="18.3.1-next-f1338f8080-20240426";function Jc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jc)}catch(e){console.error(e)}}Jc(),Jo.exports=_e;var Wp=Jo.exports,zo=Wp;Rs.createRoot=zo.createRoot,Rs.hydrateRoot=zo.hydrateRoot;/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ed=(...e)=>e.filter((t,n,r)=>!!t&&r.indexOf(t)===n).join(" ");/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=b.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:i,iconNode:a,...o},u)=>b.createElement("svg",{ref:u,...Vp,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:ed("lucide",l),...o},[...a.map(([c,m])=>b.createElement(c,m)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=(e,t)=>{const n=b.forwardRef(({className:r,...l},i)=>b.createElement(Gp,{ref:i,iconNode:t,className:ed(`lucide-${Hp(e)}`,r),...l}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lo=z("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=z("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=z("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=z("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ya=z("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=z("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=z("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=z("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const va=z("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=z("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=z("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=z("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=z("ClipboardPaste",[["path",{d:"M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z",key:"1pp7kr"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10",key:"2ik1ml"}],["path",{d:"m17 10 4 4-4 4",key:"vp2hj1"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=z("CloudUpload",[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M12 12v9",key:"192myk"}],["path",{d:"m16 16-4-4-4 4",key:"119tzi"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=z("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=z("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=z("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=z("FlaskConical",[["path",{d:"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2",key:"pzvekw"}],["path",{d:"M8.5 2h7",key:"csnxdl"}],["path",{d:"M7 16h10",key:"wp8him"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=z("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=z("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=z("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=z("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=z("ListTree",[["path",{d:"M21 12h-8",key:"1bmf0i"}],["path",{d:"M21 6H8",key:"1pqkrb"}],["path",{d:"M21 18h-8",key:"1tm79t"}],["path",{d:"M3 6v4c0 1.1.9 2 2 2h3",key:"1ywdgy"}],["path",{d:"M3 10v6c0 1.1.9 2 2 2h3",key:"2wc746"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mr=z("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=z("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Il=z("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=z("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=z("ScanSearch",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hr=z("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=z("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=z("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=z("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=z("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=z("TestTubeDiagonal",[["path",{d:"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3",key:"1ub6xw"}],["path",{d:"m16 2 6 6",key:"1gw87d"}],["path",{d:"M12 16H4",key:"1cjfip"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=z("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=z("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xr=z("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=z("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=z("Waypoints",[["circle",{cx:"12",cy:"4.5",r:"2.5",key:"r5ysbb"}],["path",{d:"m10.2 6.3-3.9 3.9",key:"1nzqf6"}],["circle",{cx:"4.5",cy:"12",r:"2.5",key:"jydg6v"}],["path",{d:"M7 12h10",key:"b7w52i"}],["circle",{cx:"19.5",cy:"12",r:"2.5",key:"1piiel"}],["path",{d:"m13.8 17.7 3.9-3.9",key:"1wyg1y"}],["circle",{cx:"12",cy:"19.5",r:"2.5",key:"13o1pw"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=z("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.400.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=z("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),pm=[{key:"overview",label:"Dashboard",icon:lm},{key:"requirements",label:"Requirements",icon:sm},{key:"analysis",label:"AI Analysis",icon:am},{key:"stories",label:"User Stories",icon:nd},{key:"traceability",label:"Traceability",icon:od},{key:"analytics",label:"Analytics",icon:ya}];function mm({active:e,onNavigate:t,flaggedCount:n,onAnalyze:r}){return s.jsxs("aside",{className:"fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col border-r border-line bg-[#090f1e]/90 md:flex backdrop-blur-2xl",children:[s.jsxs("div",{className:"flex h-16 items-center gap-3 border-b border-line px-5",children:[s.jsxs("div",{className:"relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-teal-400 to-sky-500 shadow-glow",children:[s.jsx(wa,{className:"h-5 w-5 text-[#070c18]"}),s.jsx("span",{className:"absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-300 ring-2 ring-[#090f1e]"})]}),s.jsxs("div",{children:[s.jsx("div",{className:"text-[15px] font-bold tracking-tight text-white flex items-center gap-1.5",children:"RequireClear"}),s.jsx("div",{className:"font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-400 font-medium",children:"Intelligence Engine"})]})]}),s.jsx("div",{className:"px-4 pt-4",children:s.jsxs("button",{onClick:r,className:"group flex w-full items-center gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.08] px-3.5 py-2.5 text-left text-xs font-semibold text-cyan-300 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-500/[0.14] hover:shadow-[0_0_20px_rgba(6,182,212,0.18)]",children:[s.jsx("div",{className:"flex h-5 w-5 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-300 group-hover:scale-110 transition-transform",children:s.jsx(Il,{className:"h-3.5 w-3.5"})}),s.jsx("span",{className:"flex-1 font-medium",children:"Analyze Document"}),s.jsx(We,{className:"h-3.5 w-3.5 text-teal-400 animate-pulse"})]})}),s.jsx("nav",{className:"mt-4 flex-1 space-y-1 px-3",children:pm.map(l=>{const i=e===l.key,a=l.icon;return s.jsxs("button",{onClick:()=>t(l.key),className:`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150 ${i?"bg-cyan-500/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] border border-cyan-500/25":"text-muted hover:bg-white/[0.04] hover:text-ink"}`,children:[i&&s.jsx("span",{className:"absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"}),s.jsx(a,{className:`h-4 w-4 transition-colors ${i?"text-cyan-400":"text-faint group-hover:text-cyan-300"}`}),s.jsx("span",{className:"flex-1",children:l.label}),l.key==="requirements"&&n>0&&s.jsx("span",{className:"rounded-full bg-bad/15 border border-bad/30 px-2 py-0.5 font-mono text-[10px] text-bad font-semibold",children:n})]},l.key)})}),s.jsx("div",{className:"border-t border-line p-3.5",children:s.jsxs("div",{className:"flex items-center gap-3 rounded-xl bg-white/[0.02] border border-line/60 px-3 py-2.5",children:[s.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-600 to-teal-700 text-[11px] font-bold text-white shadow-sm",children:"RC"}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("p",{className:"truncate text-xs font-semibold text-ink flex items-center gap-1",children:["Requirements Lead",s.jsx(id,{className:"h-3 w-3 text-teal-400 inline"})]}),s.jsx("p",{className:"truncate text-[10px] text-faint font-mono",children:"Platform v2.0 · Live"})]})]})})]})}const hm={landing:"",analyze:"Intake & Analyze",overview:"Dashboard Overview",requirements:"Requirements Repository",analysis:"AI Specification Review",stories:"User Stories & Criteria",traceability:"Traceability Matrix",analytics:"Quality Analytics","new-requirement":"New Requirement"};function xm({page:e,onMenuClick:t,onSearchClick:n,onNewRequirement:r}){return s.jsxs("header",{className:"sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-[#070c18]/85 px-4 backdrop-blur-xl md:px-8",children:[s.jsx("button",{onClick:t,className:"rounded-xl p-2 text-muted hover:bg-white/[0.06] hover:text-ink md:hidden transition","aria-label":"Open navigation menu",children:s.jsx(im,{className:"h-5 w-5"})}),s.jsxs("div",{className:"flex items-center gap-2.5 text-xs",children:[s.jsx("span",{className:"text-faint font-medium",children:"RequireClear"}),s.jsx("span",{className:"text-faint/60",children:"/"}),s.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-lg bg-surface2/60 border border-line px-2.5 py-1 text-xs font-semibold text-cyan-300",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"}),hm[e]]})]}),s.jsxs("div",{className:"ml-auto flex items-center gap-2.5",children:[s.jsxs("button",{onClick:n,className:"group hidden items-center gap-2.5 rounded-xl border border-line bg-surface/70 px-3.5 py-2 text-xs text-muted transition hover:border-cyan-500/40 hover:bg-surface2 sm:flex shadow-sm",children:[s.jsx(hr,{className:"h-3.5 w-3.5 text-faint group-hover:text-cyan-400 transition-colors"}),s.jsx("span",{children:"Quick search"}),s.jsx("div",{className:"flex items-center gap-1 ml-1 text-faint font-mono text-[10px]",children:s.jsx("span",{className:"rounded border border-line bg-paper/60 px-1.5 py-0.5",children:"/"})})]}),s.jsxs("button",{className:"rounded-xl p-2 text-faint hover:bg-white/[0.05] hover:text-muted transition relative","aria-label":"Notifications",children:[s.jsx(Yp,{className:"h-4 w-4"}),s.jsx("span",{className:"absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400"})]}),s.jsxs("button",{onClick:r,className:"flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-4 py-2 text-xs font-bold text-[#070c18] transition-all duration-200 hover:from-cyan-400 hover:to-teal-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02]",children:[s.jsx(Il,{className:"h-3.5 w-3.5 stroke-[2.5]"}),s.jsx("span",{children:"New requirement"})]})]})]})}function gm({page:e,onNavigate:t,flaggedCount:n,onSearchClick:r,onNewRequirement:l,onAnalyze:i,children:a}){const[o,u]=b.useState(!1),c=[{key:"overview",label:"Dashboard"},{key:"requirements",label:"Requirements"},{key:"analysis",label:"AI Analysis"},{key:"stories",label:"User Stories"},{key:"traceability",label:"Traceability"},{key:"analytics",label:"Analytics"}];return s.jsxs("div",{className:"relative min-h-screen overflow-hidden bg-[#070c18] text-ink font-sans",children:[s.jsx("div",{className:"pointer-events-none fixed inset-0 -z-10 mesh-bg"}),s.jsx("div",{className:"pointer-events-none fixed inset-0 -z-10 grid-bg opacity-30"}),s.jsx("div",{className:"pointer-events-none fixed left-[15%] top-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.08] blur-[100px]"}),s.jsx("div",{className:"pointer-events-none fixed right-[8%] top-[15%] -z-10 h-[32rem] w-[32rem] rounded-full bg-teal-500/[0.07] blur-[120px]"}),s.jsx("div",{className:"pointer-events-none fixed left-[35%] bottom-[5%] -z-10 h-80 w-80 rounded-full bg-sky-500/[0.05] blur-[90px]"}),s.jsx(mm,{active:e,onNavigate:t,flaggedCount:n,onAnalyze:i}),o&&s.jsxs("div",{className:"fixed inset-0 z-50 md:hidden animate-fade-in",children:[s.jsx("div",{className:"absolute inset-0 bg-[#070c18]/80 backdrop-blur-md",onClick:()=>u(!1)}),s.jsxs("div",{className:"absolute inset-y-0 left-0 w-[280px] border-r border-line bg-surface/95 backdrop-blur-xl p-4 flex flex-col justify-between shadow-soft",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"mb-6 flex items-center justify-between px-2 pt-2 pb-4 border-b border-line",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-paper shadow-glow font-bold",children:s.jsx(wa,{className:"h-5 w-5 text-[#070c18]"})}),s.jsxs("div",{children:[s.jsx("span",{className:"text-base font-bold tracking-tight text-white block",children:"RequireClear"}),s.jsx("span",{className:"text-[10px] uppercase font-mono tracking-widest text-cyan-400",children:"Intelligence"})]})]}),s.jsx("button",{onClick:()=>u(!1),className:"rounded-lg p-1.5 text-faint hover:text-ink hover:bg-white/[0.05] transition",children:s.jsx(ud,{className:"h-4 w-4"})})]}),s.jsx("nav",{className:"space-y-1",children:c.map(m=>{const x=e===m.key;return s.jsxs("button",{onClick:()=>{t(m.key),u(!1)},className:`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${x?"bg-cyan-500/[0.12] text-cyan-300 border border-cyan-500/30":"text-muted hover:bg-white/[0.04] hover:text-ink"}`,children:[s.jsx("span",{children:m.label}),m.key==="requirements"&&n>0&&s.jsx("span",{className:"rounded-full bg-bad/[0.15] border border-bad/30 px-2 py-0.5 font-mono text-[10px] text-bad",children:n})]},m.key)})})]}),s.jsx("div",{className:"border-t border-line pt-4 px-2",children:s.jsxs("div",{className:"flex items-center gap-2 text-xs text-faint",children:[s.jsx(Et,{className:"h-3.5 w-3.5 text-teal-400"}),s.jsx("span",{children:"RequireClear v2.0 Workspace"})]})})]})]}),s.jsxs("div",{className:"md:pl-[256px]",children:[s.jsx(xm,{page:e,onMenuClick:()=>u(!0),onSearchClick:r,onNewRequirement:l}),s.jsx("main",{className:"min-h-[calc(100vh-64px)] px-4 py-6 md:px-8 md:py-8 max-w-7xl mx-auto",children:a})]})]})}const Nn=[{id:"r1",refId:"REQ-014",title:"Order cancellation window",text:"The system should allow users to cancel an order within a reasonable time frame after purchase.",module:"Checkout",type:"functional",priority:"high",status:"flagged",qualityScore:42,author:"M. Okafor",updatedAt:"2026-08-24",linkedStoryIds:["s1"]},{id:"r2",refId:"REQ-021",title:"Password complexity",text:"Passwords must be at least 10 characters and include one uppercase letter, one number, and one special character.",module:"Authentication",type:"non-functional",priority:"critical",status:"approved",qualityScore:91,author:"D. Kessler",updatedAt:"2026-08-20",linkedStoryIds:["s2"]},{id:"r3",refId:"REQ-033",title:"Inventory sync latency",text:"The inventory service should sync warehouse stock counts fast enough that customers rarely see stale availability.",module:"Inventory",type:"non-functional",priority:"medium",status:"flagged",qualityScore:38,author:"A. Reyes",updatedAt:"2026-08-27",linkedStoryIds:[]},{id:"r4",refId:"REQ-007",title:"Guest checkout eligibility",text:"Users who have not created an account shall be able to complete checkout using a valid email and shipping address, without being prompted to register at any step.",module:"Checkout",type:"functional",priority:"high",status:"approved",qualityScore:88,author:"M. Okafor",updatedAt:"2026-08-12",linkedStoryIds:["s3"]},{id:"r5",refId:"REQ-045",title:"Refund processing time",text:"Refunds should be processed quickly and the customer should be notified appropriately.",module:"Payments",type:"functional",priority:"high",status:"flagged",qualityScore:29,author:"S. Patel",updatedAt:"2026-08-28",linkedStoryIds:[]},{id:"r6",refId:"REQ-052",title:"Two-factor authentication enrollment",text:"The system shall allow a user to enroll in two-factor authentication via an authenticator app, and shall require re-verification if the enrolled device is removed.",module:"Authentication",type:"functional",priority:"critical",status:"approved",qualityScore:94,author:"D. Kessler",updatedAt:"2026-08-18",linkedStoryIds:["s4","s5"]},{id:"r7",refId:"REQ-060",title:"Search result relevance",text:"Search results should be relevant to what the user is looking for and should load without noticeable delay.",module:"Catalog",type:"non-functional",priority:"medium",status:"flagged",qualityScore:35,author:"A. Reyes",updatedAt:"2026-08-25",linkedStoryIds:[]},{id:"r8",refId:"REQ-018",title:"Cart persistence across sessions",text:"A signed-in user’s cart contents shall persist for 30 days across devices and sessions, and shall be merged (not overwritten) with any items added while signed out.",module:"Checkout",type:"functional",priority:"medium",status:"improved",qualityScore:76,author:"M. Okafor",updatedAt:"2026-08-22",linkedStoryIds:["s6"]},{id:"r9",refId:"REQ-071",title:"Admin bulk export",text:"Admins need a way to export stuff for reporting purposes.",module:"Admin",type:"functional",priority:"low",status:"flagged",qualityScore:21,author:"S. Patel",updatedAt:"2026-08-29",linkedStoryIds:[]},{id:"r10",refId:"REQ-039",title:"Tax calculation by region",text:"The system shall calculate applicable sales tax based on the shipping address’s jurisdiction at the time the order is placed, using rates from the tax provider integration.",module:"Payments",type:"functional",priority:"critical",status:"approved",qualityScore:90,author:"S. Patel",updatedAt:"2026-08-15",linkedStoryIds:["s7"]},{id:"r11",refId:"REQ-084",title:"Notification preferences",text:"Users should be able to manage their notification preferences somewhere in settings.",module:"Notifications",type:"functional",priority:"low",status:"unreviewed",qualityScore:46,author:"A. Reyes",updatedAt:"2026-08-30",linkedStoryIds:[]},{id:"r12",refId:"REQ-029",title:"Order history pagination",text:"The order history view shall load 20 orders per page and shall fetch the next page when the user scrolls within 200px of the bottom, without a full page reload.",module:"Account",type:"functional",priority:"medium",status:"approved",qualityScore:85,author:"D. Kessler",updatedAt:"2026-08-19",linkedStoryIds:["s8"]},{id:"r13",refId:"REQ-096",title:"Wishlist item limit",text:"There might be a limit on how many items a user can add to their wishlist, TBD.",module:"Catalog",type:"functional",priority:"low",status:"unreviewed",qualityScore:18,author:"M. Okafor",updatedAt:"2026-08-31",linkedStoryIds:[]},{id:"r14",refId:"REQ-057",title:"Session timeout",text:"An authenticated session shall expire after 30 minutes of inactivity, and the user shall be redirected to the sign-in page with their previous location preserved.",module:"Authentication",type:"non-functional",priority:"high",status:"approved",qualityScore:89,author:"D. Kessler",updatedAt:"2026-08-16",linkedStoryIds:["s9"]},{id:"r15",refId:"REQ-063",title:"Promo code stacking",text:"The checkout should handle promo codes in a sensible way when a user tries to use more than one.",module:"Checkout",type:"functional",priority:"medium",status:"flagged",qualityScore:31,author:"S. Patel",updatedAt:"2026-08-26",linkedStoryIds:[]}];Array.from(new Set(Nn.map(e=>e.module))).sort();function cd(e){return e>=75?"good":e>=50?"warn":"bad"}const ym={good:"text-emerald-400",warn:"text-amber-400",bad:"text-rose-400"},vm={good:"bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]",warn:"bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]",bad:"bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]"};function wm({score:e}){const t=cd(e);return s.jsx("span",{className:`inline-block h-2 w-2 shrink-0 rounded-full ${vm[t]}`})}function dd({score:e}){const t=cd(e);return s.jsxs("span",{className:`inline-flex items-center gap-2 rounded-lg bg-surface2/60 border border-line px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${ym[t]}`,children:[s.jsx(wm,{score:e}),e]})}const jm="/api".replace(/\/$/,""),ki="requireclear.local.requirements.v4",bi="requireclear.local.analyses.v4";async function Ee(e,t,n=3e4){const r=new AbortController,l=window.setTimeout(()=>r.abort(),n);try{const i=await fetch(`${jm}${e}`,{...t,signal:r.signal,headers:(t==null?void 0:t.body)instanceof FormData?{...t.headers||{}}:{"Content-Type":"application/json",...(t==null?void 0:t.headers)||{}}});if(!i.ok){let a="";try{const o=await i.json();a=(o==null?void 0:o.detail)||""}catch{}throw new Error(`${i.status} ${a||i.statusText}`)}return await i.json()}catch(i){throw i instanceof DOMException&&i.name==="AbortError"?new Error("Request timed out. Please try again."):i}finally{window.clearTimeout(l)}}function He(){try{const e=localStorage.getItem(ki);if(e)return JSON.parse(e);const t=localStorage.getItem("requireclear.local.requirements.v2");if(t){const n=JSON.parse(t);return localStorage.setItem(ki,JSON.stringify(n)),n}return[]}catch{return[]}}function Sn(e){localStorage.setItem(ki,JSON.stringify(e))}function Qe(){try{const e=localStorage.getItem(bi);if(e)return JSON.parse(e);const t=localStorage.getItem("requireclear.local.analyses.v2");if(t){const n=JSON.parse(t);return localStorage.setItem(bi,JSON.stringify(n)),n}return{}}catch{return{}}}function _n(e){localStorage.setItem(bi,JSON.stringify(e))}function fd(e,t="Untitled requirement"){const n=e.trim(),r=n.toLowerCase(),l=n.split(/\s+/).filter(Boolean).length,a=["reasonable","quickly","fast","soon","appropriate","appropriately","easy","user-friendly","etc","somehow","optimal","seamless","few","many","simple","efficient"].filter(v=>r.includes(v)),o=[];a.length>0&&o.push({id:"ISS-001",severity:a.length>=2?"critical":"warning",category:"Ambiguity",description:`Subjective wording detected: ${a.slice(0,4).join(", ")}. These terms can be interpreted differently by developers and testers.`,span:a[0]}),l<12&&o.push({id:"ISS-002",severity:"warning",category:"Completeness",description:"The requirement is too short to clearly define the actor, trigger, behavior, outcome and relevant boundaries.",span:null}),/\b(shall|must|should|will)\b/i.test(n)||o.push({id:"ISS-003",severity:"warning",category:"Testability",description:"The requirement does not clearly express an enforceable system behavior.",span:null}),/\b(when|if|after|before|within|once|upon|until)\b/i.test(n)||o.push({id:"ISS-004",severity:"minor",category:"Completeness",description:"No explicit trigger, timing condition or boundary is defined.",span:null}),/\b(user|customer|admin|system|service|operator)\b/i.test(n)||o.push({id:"ISS-005",severity:"minor",category:"Completeness",description:"The responsible actor or system component is not explicitly identified.",span:null}),/\b(\d+|seconds?|minutes?|hours?|days?|percent|percentage|milliseconds?|max(?:imum)?|min(?:imum)?|limit)\b/i.test(n)||o.push({id:"ISS-006",severity:"minor",category:"Measurability",description:"The requirement does not contain an obvious measurable threshold, limit or target.",span:null});let u=90;u-=a.length*13,l<12?u-=18:l<25&&(u-=8),u-=Math.min(o.length*3,18),u=Math.max(20,Math.min(96,u));const c=Math.max(20,Math.min(98,u+4)),m=Math.max(20,Math.min(98,u-2)),x=Math.max(20,Math.min(98,u-4)),p=Math.max(20,Math.min(98,u+6));let g=n.replace(/[.\s]+$/,"");return o.length>0&&(g+=". The system shall explicitly define the responsible actor, triggering condition, measurable threshold or time limit, expected outcome, and relevant boundary or failure behavior so the requirement can be objectively verified."),{quality_score:u,sub_scores:[{label:"Clarity",value:c,description:"How precise and understandable the requirement is."},{label:"Completeness",value:m,description:"Whether actors, behavior, outcomes and boundaries are specified."},{label:"Testability",value:x,description:"Whether the requirement can be verified with objective tests."},{label:"Consistency",value:p,description:"Whether the wording avoids conflicting interpretations."}],issues:o,improved_text:g,rationale:["Detects subjective or underspecified language before implementation.","Makes the expected behavior easier for engineering and QA teams to verify.","Adds measurable conditions without changing the original business intent."],story:{persona:"user",action:`complete the behavior described by "${t}"`,benefit:"the expected system behavior is predictable and testable",acceptanceCriteria:[{id:"AC-01",given:"the required preconditions are satisfied",when:"the user triggers the requirement behavior",then:"the system produces the specified outcome"},{id:"AC-02",given:"an invalid or boundary condition occurs",when:"the user attempts the behavior",then:"the system responds according to the defined requirement rules"},{id:"AC-03",given:"the requirement is evaluated by QA",when:"the defined success criteria are tested",then:"the behavior can be objectively verified"}]},ai_mode:"local-fallback",model:"RequireClear Quality Engine"}}async function km(){try{return await Ee("/health",void 0,5e3)}catch{return{status:"offline",database:"local",ai:"local-fallback"}}}async function Kt(){const e=He();try{const t=await Ee("/requirements"),n=new Set(t.map(l=>l.ref_id));return[...t,...e.filter(l=>!n.has(l.ref_id))].sort((l,i)=>l.ref_id.localeCompare(i.ref_id,void 0,{numeric:!0}))}catch{return e.sort((t,n)=>t.ref_id.localeCompare(n.ref_id,void 0,{numeric:!0}))}}async function bm(e){try{return await Ee(`/requirements/${encodeURIComponent(String(e))}`)}catch{const t=He().find(n=>String(n.id)===String(e));if(!t)throw new Error("Requirement not found");return t}}async function Nm(e){try{return await Ee(`/requirements/by-ref/${encodeURIComponent(e)}`)}catch{const t=He().find(n=>n.ref_id===e);if(!t)throw new Error("Requirement not found");return t}}async function ja(e){try{const t=await Ee("/requirements",{method:"POST",body:JSON.stringify(e)}),n=He();return Sn([...n.filter(r=>r.ref_id!==t.ref_id),t]),t}catch{const t=He(),n=t.map(i=>Number(i.ref_id.replace(/\D/g,""))).filter(Number.isFinite),r=Math.max(0,...n)+1,l={id:Date.now(),ref_id:`REQ-${String(r).padStart(3,"0")}`,title:e.title.trim(),text:e.text.trim(),module:e.module||"General",type:e.type||"functional",priority:e.priority||"medium",status:"unreviewed",quality_score:0,author:e.author||"Product Team",updated_at:new Date().toISOString()};return Sn([...t,l]),l}}async function Sm(e){try{const t=await Ee(`/requirements/${encodeURIComponent(String(e))}`,{method:"DELETE"}),n=He();Sn(n.filter(l=>String(l.id)!==String(e)));const r=Qe();return delete r[String(e)],_n(r),t}catch{const t=He(),n=t.filter(r=>String(r.id)!==String(e));if(n.length!==t.length){Sn(n);const r=Qe();return delete r[String(e)],_n(r),{ok:!0,deleted_id:Number(e)}}throw new Error("Requirement not found")}}async function Oo(e){try{const t=await Ee(`/requirements/${encodeURIComponent(String(e))}/analysis`),n=Qe();return n[String(e)]=t,_n(n),t}catch{const t=Qe()[String(e)];if(t)return t;const n=await bm(e),r=fd(n.text,n.title);r.requirement_id=n.id;const l=Qe();return l[String(n.id)]=r,_n(l),r}}async function gr(e){let t=e.requirement_id;if(!t&&e.refId)try{t=(await Nm(e.refId)).id}catch{}try{const n=await Ee("/requirements/analyze",{method:"POST",body:JSON.stringify({requirement_id:t,ref_id:e.refId,title:e.title,text:e.text})},3e4);if(!n||typeof n.quality_score!="number")throw new Error("Invalid AI response");if(n.requirement_id=t??n.requirement_id??null,t){const r=Qe();r[String(t)]=n,_n(r);const l=He(),i=l.findIndex(a=>String(a.id)===String(t));i>=0&&(l[i]={...l[i],quality_score:n.quality_score,status:n.quality_score<50?"flagged":n.quality_score<70?"needs-review":"approved",updated_at:new Date().toISOString()},Sn(l))}return n}catch{const n=fd(e.text,e.title||"Untitled requirement");if(n.requirement_id=t??null,t){const r=He(),l=r.findIndex(a=>String(a.id)===String(t));l>=0&&(r[l]={...r[l],quality_score:n.quality_score,status:n.quality_score<50?"flagged":n.quality_score<70?"needs-review":"approved",updated_at:new Date().toISOString()},Sn(r));const i=Qe();i[String(t)]=n,_n(i)}return n}}async function pd(){try{return await Ee("/stories")}catch{const e=He(),t=Qe();return Object.entries(t).map(([n,r])=>{var i,a,o,u;const l=e.find(c=>String(c.id)===String(n));return{id:n,requirement_id:r.requirement_id??Number(n),requirement_ref_id:l==null?void 0:l.ref_id,requirement_title:l==null?void 0:l.title,persona:(i=r.story)==null?void 0:i.persona,action:(a=r.story)==null?void 0:a.action,benefit:(o=r.story)==null?void 0:o.benefit,acceptance_criteria:((u=r.story)==null?void 0:u.acceptanceCriteria)||[]}})}}async function _m(){try{return await Ee("/traceability")}catch{const e=He(),t=Qe();return e.map(n=>{const r=t[String(n.id)];return{requirement:n,analysis:r||null,issues:(r==null?void 0:r.issues)||[],recommendation:(r==null?void 0:r.improved_text)||null,story:(r==null?void 0:r.story)||null,engineering_impact:r?["Implementation should use measurable acceptance criteria.","QA can derive test cases from the generated scenarios.","Ambiguous wording should be resolved before development."]:[]}})}}async function ka(){try{const e=await Ee("/analytics/summary");return{...e,requirements:Number(e.requirements??e.totalRequirements??0),average_score:Number(e.average_score??e.avgScore??e.avg_score??0),flagged:Number(e.flagged??e.flaggedRequirements??0),coverage:Number(e.coverage??0),quality_distribution:Array.isArray(e.quality_distribution)?e.quality_distribution.map(t=>({label:(t==null?void 0:t.label)??(t==null?void 0:t.name)??"Unknown",value:Number((t==null?void 0:t.value)??(t==null?void 0:t.count)??0)})):[],issue_breakdown:Array.isArray(e.issue_breakdown)?e.issue_breakdown.map(t=>({label:(t==null?void 0:t.label)??(t==null?void 0:t.category)??"Other",value:Number((t==null?void 0:t.value)??(t==null?void 0:t.count)??0)})):[],quality_trend:Array.isArray(e.quality_trend)?e.quality_trend.map(t=>({label:(t==null?void 0:t.label)??(t==null?void 0:t.week)??(t==null?void 0:t.name)??"Review",value:Number((t==null?void 0:t.value)??(t==null?void 0:t.score)??(t==null?void 0:t.avgScore)??(t==null?void 0:t.avg_score)??0)})):[]}}catch{const e=await Kt(),t=Qe(),n=e.map(c=>{var m;return Number(((m=t[String(c.id)])==null?void 0:m.quality_score)??c.quality_score??0)}),r=n.filter(c=>c>0),l=Math.round(r.reduce((c,m)=>c+m,0)/Math.max(1,r.length)),i=e.filter(c=>{var m;return c.status==="flagged"||(((m=t[String(c.id)])==null?void 0:m.issues)||[]).some(x=>x.severity==="critical"||x.severity==="warning")}).length,a=[{label:"Excellent",value:n.filter(c=>c>=80).length},{label:"Good",value:n.filter(c=>c>=65&&c<80).length},{label:"Review",value:n.filter(c=>c>=50&&c<65).length},{label:"Critical",value:n.filter(c=>c>0&&c<50).length}],o={};Object.values(t).forEach(c=>{(c.issues||[]).forEach(m=>{const x=(m==null?void 0:m.category)||"Other";o[x]=(o[x]||0)+1})});const u=e.slice().sort((c,m)=>c.updated_at.localeCompare(m.updated_at)).slice(-10).map(c=>{var m;return{label:c.ref_id,value:Number(((m=t[String(c.id)])==null?void 0:m.quality_score)??c.quality_score??0)}});return{requirements:e.length,average_score:l,flagged:i,coverage:Math.round(e.filter(c=>!!t[String(c.id)]).length/Math.max(1,e.length)*100),quality_distribution:a,issue_breakdown:Object.entries(o).map(([c,m])=>({label:c,value:m})).sort((c,m)=>m.value-c.value),quality_trend:u.length?u:[{label:"Current",value:l}]}}}async function Cm(){try{return(await Ee("/analytics/modules")).map(t=>({...t,module:(t==null?void 0:t.module)??(t==null?void 0:t.name)??"General",totalRequirements:Number((t==null?void 0:t.totalRequirements)??(t==null?void 0:t.requirements)??(t==null?void 0:t.count)??0),avgScore:Number((t==null?void 0:t.avgScore)??(t==null?void 0:t.avg_score)??(t==null?void 0:t.average_score)??0),flagged:Number((t==null?void 0:t.flagged)??0)}))}catch{const e=await Kt(),t=Qe();return Array.from(new Set(e.map(r=>r.module||"General"))).map(r=>{const l=e.filter(o=>(o.module||"General")===r),a=l.map(o=>{var u;return Number(((u=t[String(o.id)])==null?void 0:u.quality_score)??o.quality_score??0)}).filter(o=>o>0);return{module:r,totalRequirements:l.length,avgScore:Math.round(a.reduce((o,u)=>o+u,0)/Math.max(1,a.length)),flagged:l.filter(o=>o.status==="flagged").length}})}}async function Em(e){const t=new FormData;t.append("file",e);try{return await Ee("/requirements/upload",{method:"POST",body:t},6e4)}catch{const n=await e.text(),r=e.name.replace(/\.[^/.]+$/,"").replace(/[-_]/g," "),l=await ja({title:r,text:n}),i=await gr({requirement_id:l.id,refId:l.ref_id,title:l.title,text:l.text});return{requirement:l,analysis:i}}}function Rm({onClose:e,onSelect:t}){const[n,r]=b.useState(""),[l,i]=b.useState(Nn),[a,o]=b.useState(!0);b.useEffect(()=>{Kt().then(c=>i(c.map(m=>({...m,id:String(m.id),refId:m.ref_id,qualityScore:m.quality_score,updatedAt:m.updated_at,linkedStoryIds:[]})))).catch(()=>{}).finally(()=>o(!1))},[]);const u=b.useMemo(()=>{const c=n.trim().toLowerCase();return(c?l.filter(m=>m.title.toLowerCase().includes(c)||m.refId.toLowerCase().includes(c)||m.text.toLowerCase().includes(c)):l).slice(0,8)},[n,l]);return s.jsx("div",{className:"fixed inset-0 z-50 flex items-start justify-center bg-[#070c18]/80 px-4 pt-20 backdrop-blur-md animate-fade-in",onClick:e,children:s.jsxs("div",{className:"w-full max-w-xl animate-rise-in overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0d162b] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)]",onClick:c=>c.stopPropagation(),children:[s.jsxs("div",{className:"flex items-center gap-3 border-b border-line px-5 py-3.5 bg-surface/80",children:[s.jsx(hr,{className:"h-4 w-4 text-cyan-400 shrink-0"}),s.jsx("input",{autoFocus:!0,value:n,onChange:c=>r(c.target.value),placeholder:"Search requirements by title, reference ID, or content…",className:"flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"}),s.jsx("kbd",{className:"hidden rounded-md border border-line bg-paper/60 px-2 py-0.5 font-mono text-[10px] text-faint sm:block",children:"ESC"}),s.jsx("button",{onClick:e,className:"rounded-lg p-1 text-faint hover:text-ink hover:bg-white/[0.06] transition",children:s.jsx(ud,{className:"h-4 w-4"})})]}),s.jsxs("ul",{className:"max-h-[360px] overflow-y-auto py-2 divide-y divide-line/40",children:[a&&s.jsxs("li",{className:"flex items-center justify-center gap-2 px-4 py-10 text-xs text-muted",children:[s.jsx(mr,{className:"h-4 w-4 animate-spin text-cyan-400"}),"Loading requirements repository…"]}),!a&&u.length===0&&s.jsx("li",{className:"px-4 py-10 text-center text-xs text-muted",children:"No matching requirements found."}),u.map(c=>s.jsx("li",{children:s.jsxs("button",{onClick:()=>t(c.id),className:"group flex w-full items-center gap-3.5 px-5 py-3 text-left transition hover:bg-cyan-500/[0.08]",children:[s.jsx("div",{className:"flex h-7 w-7 items-center justify-center rounded-lg bg-surface2 border border-line text-cyan-400 group-hover:border-cyan-500/40",children:s.jsx(Ye,{className:"h-3.5 w-3.5"})}),s.jsx("span",{className:"font-mono text-xs font-semibold text-cyan-300/80",children:c.refId}),s.jsx("span",{className:"min-w-0 flex-1 truncate text-xs font-medium text-ink group-hover:text-cyan-200",children:c.title}),s.jsx(dd,{score:c.qualityScore}),s.jsx(Je,{className:"h-3.5 w-3.5 text-faint opacity-0 group-hover:opacity-100 group-hover:text-cyan-400 transition"})]})},c.id))]}),s.jsxs("div",{className:"flex items-center justify-between border-t border-line bg-surface/90 px-5 py-2.5 text-2xs text-faint",children:[s.jsxs("span",{children:["Tip: Press ",s.jsx("kbd",{className:"font-mono text-cyan-400 font-bold bg-surface2 px-1.5 py-0.5 rounded border border-line",children:"/"})," anywhere to search"]}),s.jsx("span",{className:"font-mono text-faint/80",children:"RequireClear Workspace"})]})]})})}function Im(){return s.jsxs("div",{className:"relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-teal-400 to-sky-500 shadow-glow",children:[s.jsx(wa,{className:"h-5 w-5 text-[#070c18]"}),s.jsx("span",{className:"absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-300 ring-2 ring-[#070c18]"})]})}const qm=[{n:"01",t:"Ingest",d:"Upload or paste requirements in seconds.",icon:Ye},{n:"02",t:"Inspect",d:"Score clarity, completeness, testability and consistency.",icon:fm},{n:"03",t:"Improve",d:"Generate precise recommendations and acceptance criteria.",icon:We},{n:"04",t:"Trace",d:"Connect requirements to stories and verification.",icon:ld}],Mm=[{icon:id,t:"Grounded analysis",d:"AI suggestions stay tied to the requirement text instead of inventing product facts."},{icon:ld,t:"Real traceability",d:"Follow requirement → issue → recommendation → engineering impact."},{icon:ya,t:"Quality intelligence",d:"See patterns across teams, modules, issue types, and quality scores."}];function Tm({onAnalyze:e,onDemo:t}){return s.jsxs("div",{className:"mesh-bg min-h-screen overflow-hidden text-ink font-sans",children:[s.jsx("div",{className:"pointer-events-none fixed inset-0 grid-bg opacity-30"}),s.jsx("div",{className:"pointer-events-none absolute left-[12%] top-20 h-80 w-80 animate-float rounded-full bg-cyan-500/[0.08] blur-[100px]"}),s.jsx("div",{className:"pointer-events-none absolute right-[10%] top-36 h-96 w-96 animate-float rounded-full bg-teal-500/[0.08] blur-[120px]",style:{animationDelay:"-3s"}}),s.jsxs("header",{className:"relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(Im,{}),s.jsxs("div",{children:[s.jsx("div",{className:"text-base font-bold tracking-tight text-white",children:"RequireClear"}),s.jsx("div",{className:"font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-400 font-medium",children:"Requirements intelligence"})]})]}),s.jsxs("div",{className:"hidden items-center gap-6 text-xs font-semibold text-muted sm:flex",children:[s.jsx("a",{href:"#workflow",className:"hover:text-cyan-300 transition-colors",children:"How it works"}),s.jsx("a",{href:"#features",className:"hover:text-cyan-300 transition-colors",children:"Features"}),s.jsx("button",{onClick:t,className:"rounded-xl border border-line bg-surface/70 px-4 py-2 text-ink hover:border-cyan-500/40 hover:bg-surface2 transition shadow-sm",children:"View demo"})]})]}),s.jsxs("main",{className:"relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-16 lg:px-8 lg:pt-24",children:[s.jsxs("div",{className:"mx-auto max-w-4xl text-center",children:[s.jsxs("div",{className:"mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/[0.08] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300 shadow-sm",children:[s.jsx(We,{className:"h-3.5 w-3.5 text-teal-400"}),"AI-Assisted Requirements Engineering"]}),s.jsxs("h1",{className:"text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl text-white",children:[s.jsx("span",{className:"gradient-text",children:"Turn messy requirements"}),s.jsx("br",{}),s.jsx("span",{children:"into engineering-ready specs."})]}),s.jsx("p",{className:"mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg",children:"RequireClear finds ambiguity, missing detail, and testability gaps—then turns the signal into clearer requirements, user stories, acceptance criteria, and traceable engineering work."}),s.jsxs("div",{className:"mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row",children:[s.jsxs("button",{onClick:e,className:"group flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3.5 text-sm font-bold text-[#070c18] shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:scale-[1.02]",children:["Analyze requirements",s.jsx(Je,{className:"h-4 w-4 transition-transform group-hover:translate-x-1"})]}),s.jsx("button",{onClick:t,className:"rounded-xl border border-line bg-surface/80 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-cyan-500/40 hover:bg-surface2",children:"Explore workspace"})]})]}),s.jsx("div",{className:"mx-auto mt-20 max-w-5xl",children:s.jsx("div",{className:"glass rounded-3xl p-2.5 border border-cyan-500/25 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(6,182,212,0.12)]",children:s.jsxs("div",{className:"rounded-[22px] border border-line bg-[#0a1224] p-5 sm:p-7",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-line pb-4",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("span",{className:"h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]"}),s.jsx("span",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-400",children:"Live Quality Workspace"})]}),s.jsx("span",{className:"font-mono text-[11px] text-faint",children:"42 requirements indexed"})]}),s.jsxs("div",{className:"grid gap-3 pt-5 sm:grid-cols-4",children:[s.jsx(Ur,{label:"Total requirements",value:"42"}),s.jsx(Ur,{label:"Verified clear",value:"31",good:!0}),s.jsx(Ur,{label:"Ambiguity flagged",value:"7",warn:!0}),s.jsx(Ur,{label:"Critical risk",value:"4",bad:!0})]}),s.jsxs("div",{className:"mt-4 grid gap-3 lg:grid-cols-[1.4fr_.6fr]",children:[s.jsxs("div",{className:"rounded-2xl border border-line bg-surface/50 p-5",children:[s.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-sm font-bold text-white",children:"REQ-023 · User Authentication"}),s.jsx("div",{className:"mt-1 text-xs text-muted",children:"Needs clarification · High priority"})]}),s.jsx("div",{className:"font-mono text-lg font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-lg",children:"56"})]}),s.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-surface2 border border-line",children:s.jsx("div",{className:"h-full w-[56%] rounded-full bg-gradient-to-r from-amber-400 to-orange-400"})}),s.jsxs("div",{className:"mt-5 grid gap-2.5 sm:grid-cols-3",children:[s.jsx(ks,{title:"Problem",text:"Session expiration is unspecified."}),s.jsx(ks,{title:"Impact",text:"Inconsistent session handling."}),s.jsx(ks,{title:"Recommendation",text:"Define timeout + refresh behavior."})]})]}),s.jsxs("div",{className:"rounded-2xl border border-line bg-gradient-to-br from-cyan-500/[0.08] to-teal-500/[0.08] p-5 flex flex-col justify-between",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[s.jsx("span",{className:"text-xs font-bold text-white",children:"Quality Distribution"}),s.jsx(ya,{className:"h-4 w-4 text-cyan-400"})]}),s.jsx("div",{className:"flex h-28 items-end gap-2 pt-2",children:[38,62,82,54,92,70,44,58,76,88,66,48].map((n,r)=>s.jsx("div",{className:"flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/20 to-teal-400/80 transition hover:to-cyan-300",style:{height:`${n}%`}},r))})]}),s.jsxs("div",{className:"mt-3 flex justify-between text-[10px] text-faint font-mono",children:[s.jsx("span",{children:"Low quality"}),s.jsx("span",{children:"High quality"})]})]})]})]})})}),s.jsxs("section",{id:"workflow",className:"mx-auto mt-32 max-w-6xl",children:[s.jsxs("div",{className:"mb-12 text-center",children:[s.jsx("p",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.18em] text-cyan-400",children:"One workflow, four signals"}),s.jsx("h2",{className:"mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl",children:"From raw text to engineering clarity."})]}),s.jsx("div",{className:"grid gap-4 md:grid-cols-4",children:qm.map(n=>{const r=n.icon;return s.jsxs("div",{className:"rounded-2xl border border-line bg-surface/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-surface2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"font-mono text-xs font-bold text-cyan-400",children:n.n}),s.jsx(r,{className:"h-4 w-4 text-cyan-400"})]}),s.jsx("h3",{className:"mt-8 text-sm font-bold text-white",children:n.t}),s.jsx("p",{className:"mt-2 text-xs leading-5 text-muted",children:n.d})]},n.n)})})]}),s.jsx("section",{id:"features",className:"mx-auto mt-28 max-w-6xl",children:s.jsx("div",{className:"grid gap-4 lg:grid-cols-3",children:Mm.map(n=>{const r=n.icon;return s.jsxs("div",{className:"rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-200 hover:border-cyan-500/30 hover:bg-surface2",children:[s.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/[0.1] border border-cyan-500/20 text-cyan-400",children:s.jsx(r,{className:"h-5 w-5"})}),s.jsx("h3",{className:"mt-5 text-base font-bold text-white",children:n.t}),s.jsx("p",{className:"mt-2 text-sm leading-6 text-muted",children:n.d}),s.jsxs("div",{className:"mt-6 flex items-center gap-2 text-xs font-semibold text-emerald-400",children:[s.jsx(Xp,{className:"h-3.5 w-3.5"}),"Built for engineering review"]})]},n.t)})})}),s.jsxs("div",{className:"mx-auto mt-28 max-w-4xl rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] via-surface to-teal-500/[0.05] p-8 text-center sm:p-12 shadow-card",children:[s.jsx("p",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.18em] text-cyan-400",children:"Ready when requirements are messy"}),s.jsx("h2",{className:"mt-3 text-3xl font-extrabold tracking-tight text-white",children:"Make ambiguity visible."}),s.jsx("p",{className:"mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted",children:"Give your team a requirement they can build, test, and trace—not another paragraph to interpret."}),s.jsxs("button",{onClick:e,className:"mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3.5 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:scale-[1.02]",children:["Start analyzing ",s.jsx(Je,{className:"h-4 w-4"})]})]})]})]})}function Ur({label:e,value:t,good:n,warn:r,bad:l}){return s.jsxs("div",{className:"rounded-xl border border-line bg-surface/60 p-4",children:[s.jsx("div",{className:"text-[11px] font-medium text-faint",children:e}),s.jsx("div",{className:`mt-2 text-2xl font-extrabold ${n?"text-emerald-400":r?"text-amber-400":l?"text-rose-400":"text-white"}`,children:t})]})}function ks({title:e,text:t}){return s.jsxs("div",{className:"rounded-xl border border-line/60 bg-surface2/60 p-3",children:[s.jsx("div",{className:"text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400/90",children:e}),s.jsx("div",{className:"mt-1.5 text-xs leading-snug text-muted",children:t})]})}function zm({onNavigate:e}){const t=b.useRef(null),[n,r]=b.useState(""),[l,i]=b.useState(""),[a,o]=b.useState(null),[u,c]=b.useState(!1),[m,x]=b.useState(""),[p,g]=b.useState(null),[v,j]=b.useState(""),[S,d]=b.useState([]);async function f(){if(n.trim()){c(!0),j(""),g(null);for(const y of["Parsing document…","Extracting requirement…","Checking ambiguity…","Generating engineering insights…"])x(y),await new Promise(N=>setTimeout(N,400));try{const y=await gr({title:l||"Untitled requirement",text:n.trim()});g(y)}catch(y){j(y instanceof Error?y.message:"Analysis failed.")}finally{c(!1),x("")}}}async function h(y){o(y),j("");try{const N=await Em(y);d(N.requirements||[]),(N.requirements||[]).length===1&&r(N.requirements[0])}catch(N){j(N instanceof Error?N.message:"Could not parse this document.")}}async function w(){if(!(!p||!n.trim()))try{const y=await ja({title:l||"Imported requirement",text:n.trim(),module:"General",type:"functional",priority:"medium",author:"RequireClear"});await gr({requirement_id:y.id,title:y.title,text:y.text}),e("analysis",String(y.id))}catch(y){j(y instanceof Error?y.message:"Could not save requirement.")}}return s.jsxs("div",{className:"mx-auto max-w-6xl animate-fade-up",children:[s.jsxs("div",{className:"mb-8 max-w-3xl",children:[s.jsxs("div",{className:"mb-2.5 inline-flex items-center gap-2 rounded-md bg-cyan-500/[0.1] border border-cyan-500/25 px-2.5 py-1",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-cyan-400"}),s.jsx("p",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-300",children:"Intake Workspace"})]}),s.jsx("h1",{className:"text-3xl font-extrabold tracking-tight text-white md:text-4xl",children:"Analyze requirements"}),s.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-muted",children:"Drop a requirements document or paste a statement. RequireClear extracts the engineering signal, identifies ambiguity, and proposes a testable specification."})]}),s.jsxs("div",{className:"grid gap-6 lg:grid-cols-[1.1fr_.9fr]",children:[s.jsxs("div",{className:"space-y-4",children:[s.jsxs("button",{onClick:()=>{var y;return(y=t.current)==null?void 0:y.click()},className:"group flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-500/30 bg-[#0d162a]/70 p-8 text-center transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-500/[0.04] shadow-card",children:[s.jsx("input",{ref:t,type:"file",accept:".pdf,.docx,.txt,.md,.markdown",className:"hidden",onChange:y=>{var N;return((N=y.target.files)==null?void 0:N[0])&&h(y.target.files[0])}}),s.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.15)]",children:s.jsx(em,{className:"h-6 w-6"})}),s.jsx("div",{className:"mt-4 text-sm font-bold text-white",children:a?a.name:"Drop requirements document here"}),s.jsx("div",{className:"mt-1 text-xs text-muted",children:"PDF, DOCX, TXT, Markdown · Click to browse local files"}),a&&s.jsxs("div",{className:"mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300",children:[s.jsx(Et,{className:"h-3.5 w-3.5"}),"Document parsed successfully"]})]}),S.length>1&&s.jsxs("div",{className:"rounded-2xl border border-line bg-[#0d162a]/90 p-5 shadow-card",children:[s.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[s.jsx("span",{className:"text-xs font-bold text-white uppercase tracking-wider",children:"Extracted Requirements"}),s.jsxs("span",{className:"font-mono text-xs text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold",children:[S.length," found"]})]}),s.jsx("div",{className:"max-h-48 space-y-1.5 overflow-auto pr-1",children:S.map((y,N)=>s.jsxs("button",{onClick:()=>r(y),className:"w-full rounded-xl p-2.5 text-left text-xs text-muted hover:bg-cyan-500/[0.08] hover:text-white transition flex items-start gap-2 border border-transparent hover:border-cyan-500/20",children:[s.jsx("span",{className:"font-mono text-[10px] text-cyan-400 font-bold mt-0.5",children:String(N+1).padStart(2,"0")}),s.jsx("span",{className:"line-clamp-2",children:y})]},N))})]}),s.jsxs("div",{className:"rounded-2xl border border-line bg-[#0d162a]/90 p-5 shadow-card",children:[s.jsxs("div",{className:"mb-3 flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider",children:[s.jsx(Jp,{className:"h-4 w-4 text-cyan-400"}),"Or paste statement directly"]}),s.jsx("input",{value:l,onChange:y=>i(y.target.value),placeholder:"Requirement title (optional)",className:"mb-3 w-full rounded-xl border border-line bg-surface2/80 px-3.5 py-2.5 text-xs font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"}),s.jsx("textarea",{value:n,onChange:y=>r(y.target.value),rows:8,placeholder:"The system shall…",className:"w-full resize-y rounded-xl border border-line bg-surface2/80 px-3.5 py-3 text-xs leading-relaxed font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"}),s.jsx("button",{disabled:u||!n.trim(),onClick:f,className:"mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.25)] transition hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] disabled:cursor-not-allowed disabled:opacity-40",children:u?s.jsxs(s.Fragment,{children:[s.jsx(mr,{className:"h-4 w-4 animate-spin"}),m]}):s.jsxs(s.Fragment,{children:["Analyze with RequireClear ",s.jsx(Je,{className:"h-4 w-4"})]})})]})]}),s.jsxs("div",{className:"rounded-2xl border border-line bg-[#0d162a]/90 p-6 shadow-card flex flex-col justify-between",children:[v&&s.jsxs("div",{className:"mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-300 flex items-center gap-2",children:[s.jsx(rd,{className:"h-4 w-4 shrink-0 text-rose-400"}),v]}),!p&&!u?s.jsxs("div",{className:"flex h-full min-h-[460px] flex-col justify-between",children:[s.jsxs("div",{children:[s.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]",children:s.jsx(We,{className:"h-5 w-5"})}),s.jsx("h2",{className:"mt-6 text-lg font-bold text-white",children:"What you’ll get"}),s.jsx("div",{className:"mt-5 space-y-4",children:["Quality score across four engineering dimensions","Concrete ambiguity, completeness and testability issues","A rewritten, measurable requirement","User story + acceptance criteria","Traceable engineering impact"].map(y=>s.jsxs("div",{className:"flex gap-3 text-xs leading-relaxed text-slate-300 font-medium",children:[s.jsx(Et,{className:"mt-0.5 h-4 w-4 shrink-0 text-emerald-400"}),y]},y))})]}),s.jsxs("div",{className:"rounded-xl border border-line bg-surface/50 p-4",children:[s.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold text-slate-300",children:[s.jsx(Ye,{className:"h-4 w-4 text-cyan-400"}),"Grounded Output Guarantee"]}),s.jsx("p",{className:"mt-2 text-xs leading-relaxed text-muted",children:"Suggestions are generated from the supplied requirement text and are designed to be reviewed by an engineer."})]})]}):u?s.jsxs("div",{className:"flex h-full min-h-[460px] flex-col items-center justify-center text-center",children:[s.jsxs("div",{className:"relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/[0.08] shadow-[0_0_30px_rgba(6,182,212,0.2)]",children:[s.jsx("div",{className:"absolute inset-1.5 rounded-full border border-cyan-400/30 animate-pulse-line"}),s.jsx(We,{className:"h-8 w-8 text-cyan-400 animate-pulse"})]}),s.jsx("h2",{className:"mt-6 text-lg font-bold text-white",children:"Analyzing your requirement"}),s.jsx("p",{className:"mt-2 text-xs font-medium text-cyan-300 font-mono",children:m})]}):s.jsxs("div",{className:"animate-fade-up",children:[s.jsxs("div",{className:"flex items-start justify-between border-b border-line pb-4",children:[s.jsxs("div",{children:[s.jsx("p",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-400",children:"Analysis Complete"}),s.jsx("h2",{className:"mt-1 text-xl font-extrabold text-white",children:"Engineering Quality"})]}),s.jsxs("div",{className:"text-right",children:[s.jsx("div",{className:"text-4xl font-extrabold text-cyan-400 tracking-tight",children:p.quality_score}),s.jsx("div",{className:"text-[10px] text-faint font-mono",children:"out of 100"})]})]}),s.jsx("div",{className:"mt-5 grid grid-cols-2 gap-2.5",children:(p.sub_scores||[]).map(y=>s.jsxs("div",{className:"rounded-xl border border-line bg-surface2/60 p-3",children:[s.jsxs("div",{className:"flex justify-between text-xs font-semibold",children:[s.jsx("span",{className:"text-slate-300",children:y.label}),s.jsx("span",{className:"font-mono text-cyan-300",children:y.value})]}),s.jsx("div",{className:"mt-2 h-1.5 overflow-hidden rounded-full bg-surface",children:s.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-400",style:{width:`${y.value}%`}})})]},y.label))}),s.jsxs("div",{className:"mt-5 rounded-xl border border-line bg-surface/60 p-4",children:[s.jsx("div",{className:"text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400",children:"Improved Requirement"}),s.jsx("p",{className:"mt-2 text-xs leading-relaxed font-medium text-slate-200",children:p.improved_text})]}),s.jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:(p.issues||[]).slice(0,4).map(y=>s.jsx("span",{className:"rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300",children:y.category},y.id))}),s.jsxs("button",{onClick:w,className:"mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 text-sm font-bold text-[#070c18] shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:scale-[1.02]",children:["Save & open full analysis ",s.jsx(Je,{className:"h-4 w-4"})]})]})]})]})]})}const Qr=[{label:"Jun W1",avgScore:58,reviewed:9},{label:"Jun W3",avgScore:61,reviewed:12},{label:"Jul W1",avgScore:64,reviewed:14},{label:"Jul W3",avgScore:63,reviewed:11},{label:"Aug W1",avgScore:67,reviewed:15},{label:"Aug W3",avgScore:70,reviewed:18},{label:"Aug W5",avgScore:66,reviewed:15}],Lm=[{module:"Checkout",totalRequirements:4,avgScore:59,flagged:2},{module:"Authentication",totalRequirements:3,avgScore:91,flagged:0},{module:"Payments",totalRequirements:2,avgScore:60,flagged:1},{module:"Catalog",totalRequirements:2,avgScore:27,flagged:1},{module:"Inventory",totalRequirements:1,avgScore:38,flagged:1},{module:"Admin",totalRequirements:1,avgScore:21,flagged:1},{module:"Account",totalRequirements:1,avgScore:85,flagged:0},{module:"Notifications",totalRequirements:1,avgScore:46,flagged:0}];function Pm({children:e,className:t="",disabled:n=!1}){const r=b.useRef(null),[l,i]=b.useState("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)");function a(o){if(n||!r.current)return;const u=r.current.getBoundingClientRect(),c=(o.clientX-u.left)/u.width-.5,m=(o.clientY-u.top)/u.height-.5;i(`perspective(1000px) rotateX(${(-m*2.5).toFixed(2)}deg) rotateY(${(c*2.5).toFixed(2)}deg) translateZ(2px)`)}return s.jsx("div",{ref:r,onMouseMove:a,onMouseLeave:()=>i("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)"),style:{transform:l,transition:"transform 180ms ease-out"},className:`tilt ${t}`,children:e})}function B({children:e,className:t="",glass:n=!1,tilt:r=!1}){const l=`${n?"glass":"bg-[#0d162a]/90 border border-line shadow-card"} rounded-2xl transition-all duration-200 ${t}`;return r?s.jsx(Pm,{className:l,children:e}):s.jsx("div",{className:l,children:e})}function ke({title:e,subtitle:t,action:n}){return s.jsxs("div",{className:"flex items-start justify-between gap-4 border-b border-line px-5 py-4 bg-surface/40",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"text-sm font-bold text-white tracking-tight",children:e}),t&&s.jsx("p",{className:"mt-1 text-xs text-muted",children:t})]}),n]})}function st({eyebrow:e,title:t,description:n,action:r}){return s.jsxs("div",{className:"mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",children:[s.jsxs("div",{children:[e&&s.jsxs("div",{className:"mb-2.5 inline-flex items-center gap-2 rounded-md bg-cyan-500/[0.1] border border-cyan-500/25 px-2.5 py-1",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-cyan-400"}),s.jsx("p",{className:"font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-300",children:e})]}),s.jsx("h1",{className:"text-3xl font-extrabold tracking-tight text-white md:text-4xl",children:t}),n&&s.jsx("p",{className:"mt-2.5 max-w-2xl text-sm leading-relaxed text-muted",children:n})]}),r]})}function Am({value:e,onChange:t,placeholder:n="Search…",className:r=""}){return s.jsxs("div",{className:`relative ${r}`,children:[s.jsx(hr,{className:"pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"}),s.jsx("input",{value:e,onChange:l=>t(l.target.value),placeholder:n,className:"w-full rounded-xl border border-line bg-surface2/80 px-3.5 py-2.5 pl-10 text-xs font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"})]})}function Om({title:e,description:t,icon:n}){return s.jsxs("div",{className:"flex flex-col items-center justify-center px-6 py-16 text-center",children:[s.jsx("div",{className:"mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.08] text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]",children:n??s.jsx(rm,{className:"h-5 w-5"})}),s.jsx("p",{className:"text-sm font-bold text-white",children:e}),s.jsx("p",{className:"mt-1.5 max-w-sm text-xs leading-5 text-muted",children:t})]})}function ba({className:e}){return s.jsx("span",{className:`h-1.5 w-1.5 rounded-full ${e}`})}const Vl="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors";function Dm({status:e}){const t={unreviewed:{label:"Unreviewed",cls:"border-line text-slate-400 bg-surface2/60",dot:"bg-slate-500"},flagged:{label:"Flagged",cls:"border-bad/30 text-rose-400 bg-bad/10",dot:"bg-rose-500 shadow-[0_0_8px_#f43f5e]"},improved:{label:"Improved",cls:"border-cyan-500/30 text-cyan-300 bg-cyan-500/10",dot:"bg-cyan-400 shadow-[0_0_8px_#06b6d4]"},approved:{label:"Approved",cls:"border-good/30 text-emerald-300 bg-good/10",dot:"bg-emerald-400 shadow-[0_0_8px_#10b981]"}},n=t[e]??t.unreviewed;return s.jsxs("span",{className:`${Vl} ${n.cls}`,children:[s.jsx(ba,{className:n.dot}),n.label]})}function $m({priority:e}){const t={low:"text-slate-400 border-line bg-surface2/60",medium:"text-cyan-300 border-cyan-500/25 bg-cyan-500/[0.08]",high:"text-amber-300 border-warn/30 bg-warn/10",critical:"text-rose-400 border-bad/30 bg-bad/10 font-bold"};return s.jsx("span",{className:`${Vl} ${t[e]??t.medium} capitalize`,children:e})}function Fm({status:e}){const t={draft:{label:"Draft",cls:"border-line text-slate-400 bg-surface2/60",dot:"bg-slate-500"},ready:{label:"Ready",cls:"border-cyan-500/30 text-cyan-300 bg-cyan-500/10",dot:"bg-cyan-400 shadow-[0_0_8px_#06b6d4]"},"in-progress":{label:"In progress",cls:"border-warn/30 text-amber-300 bg-warn/10",dot:"bg-amber-400 shadow-[0_0_8px_#f59e0b]"},done:{label:"Done",cls:"border-good/30 text-emerald-300 bg-good/10",dot:"bg-emerald-400 shadow-[0_0_8px_#10b981]"}},n=t[e]??t.draft;return s.jsxs("span",{className:`${Vl} ${n.cls}`,children:[s.jsx(ba,{className:n.dot}),n.label]})}function Um({state:e}){const t={covered:{label:"Covered",cls:"border-good/30 text-emerald-300 bg-good/10",dot:"bg-emerald-400 shadow-[0_0_8px_#10b981]"},partial:{label:"Partial",cls:"border-warn/30 text-amber-300 bg-warn/10",dot:"bg-amber-400 shadow-[0_0_8px_#f59e0b]"},missing:{label:"Missing",cls:"border-bad/30 text-rose-400 bg-bad/10",dot:"bg-rose-500 shadow-[0_0_8px_#f43f5e]"}},n=t[e]??t.missing;return s.jsxs("span",{className:`${Vl} ${n.cls}`,children:[s.jsx(ba,{className:n.dot}),n.label]})}function Qm({data:e,points:t,width:n=120,height:r=34,className:l=""}){const i=b.useMemo(()=>{const g=(e||t||[]).map(v=>typeof v=="number"?Number.isFinite(v)?v:0:Number.isFinite(Number(v==null?void 0:v.value))?Number(v.value):0).slice(-20);return g.length>0?g:[42,46,44,51,48,57,61]},[e]),a=Math.min(...i),o=Math.max(...i),u=Math.max(1,o-a),c=3,m=i.map((p,g)=>{const v=i.length===1?n/2:c+g/(i.length-1)*(n-c*2),j=r-c-(p-a)/u*(r-c*2);return{x:v,y:j}}),x=m.map((p,g)=>`${g===0?"M":"L"} ${p.x} ${p.y}`).join(" ");return s.jsxs("svg",{viewBox:`0 0 ${n} ${r}`,preserveAspectRatio:"none",className:`h-full w-full overflow-visible ${l}`,"aria-hidden":"true",children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:"sparklineGradient",x1:"0",y1:"0",x2:"1",y2:"0",children:[s.jsx("stop",{offset:"0%",stopOpacity:"0.55"}),s.jsx("stop",{offset:"50%",stopOpacity:"1"}),s.jsx("stop",{offset:"100%",stopOpacity:"0.7"})]}),s.jsxs("filter",{id:"sparklineGlow",x:"-50%",y:"-50%",width:"200%",height:"200%",children:[s.jsx("feGaussianBlur",{stdDeviation:"2.5",result:"blur"}),s.jsxs("feMerge",{children:[s.jsx("feMergeNode",{in:"blur"}),s.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),s.jsx("path",{d:x,fill:"none",stroke:"currentColor",strokeWidth:"5",strokeOpacity:"0.08",strokeLinecap:"round",strokeLinejoin:"round",filter:"url(#sparklineGlow)",className:"text-sky-400"}),s.jsx("path",{d:x,fill:"none",stroke:"url(#sparklineGradient)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"text-sky-300"}),m.length>0&&s.jsx("circle",{cx:m[m.length-1].x,cy:m[m.length-1].y,r:"2.5",fill:"currentColor",className:"text-sky-300"})]})}function Bm({data:e=[]}){const t=b.useMemo(()=>{const S=e.map((d,f)=>({label:String((d==null?void 0:d.label)??`W${f+1}`),value:Number.isFinite(Number(d==null?void 0:d.value))?Number(d.value):0})).slice(0,20);return S.length>0?S:[{label:"W1",value:68},{label:"W2",value:71},{label:"W3",value:69},{label:"W4",value:74},{label:"W5",value:76},{label:"W6",value:79},{label:"W7",value:81}]},[e]),n=900,r=280,l=30,i=28,a=t.map(S=>S.value),o=Math.max(0,Math.floor(Math.min(...a)/10)*10-10),u=Math.min(100,Math.ceil(Math.max(...a)/10)*10+10),c=Math.max(1,u-o),m=t.map((S,d)=>{const f=t.length===1?n/2:l+d/(t.length-1)*(n-l*2),h=r-i-(S.value-o)/c*(r-i*2);return{...S,x:f,y:h}}),x=m.map((S,d)=>`${d===0?"M":"L"} ${S.x} ${S.y}`).join(" "),p=m.length?`
        ${x}
        L ${m[m.length-1].x} ${r-i}
        L ${m[0].x} ${r-i}
        Z
      `:"",[g,v]=b.useState(null),j=g!==null?m[g]:null;return s.jsxs("div",{className:"relative h-full w-full select-none",children:[s.jsxs("svg",{viewBox:`0 0 ${n} ${r}`,preserveAspectRatio:"none",className:"h-[280px] w-full overflow-visible",onMouseLeave:()=>v(null),children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:"requireClearArea",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopOpacity:"0.24"}),s.jsx("stop",{offset:"100%",stopOpacity:"0"})]}),s.jsxs("linearGradient",{id:"requireClearLine",x1:"0",y1:"0",x2:"1",y2:"0",children:[s.jsx("stop",{offset:"0%",stopOpacity:"0.7"}),s.jsx("stop",{offset:"50%",stopOpacity:"1"}),s.jsx("stop",{offset:"100%",stopOpacity:"0.75"})]}),s.jsxs("filter",{id:"requireClearGlow",x:"-50%",y:"-50%",width:"200%",height:"200%",children:[s.jsx("feGaussianBlur",{stdDeviation:"5",result:"blur"}),s.jsxs("feMerge",{children:[s.jsx("feMergeNode",{in:"blur"}),s.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),[0,25,50,75,100].map(S=>{const d=r-i-(S-o)/c*(r-i*2);return d<i||d>r-i?null:s.jsxs("g",{children:[s.jsx("line",{x1:l,x2:n-l,y1:d,y2:d,stroke:"currentColor",strokeOpacity:"0.07",strokeDasharray:"4 8"}),s.jsx("text",{x:0,y:d+4,fill:"currentColor",fillOpacity:"0.35",fontSize:"10",children:S})]},S)}),s.jsx("path",{d:p,fill:"url(#requireClearArea)",className:"text-sky-400"}),s.jsx("path",{d:x,fill:"none",stroke:"currentColor",strokeWidth:"8",strokeOpacity:"0.08",filter:"url(#requireClearGlow)",className:"text-sky-400"}),s.jsx("path",{d:x,fill:"none",stroke:"url(#requireClearLine)",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",className:"text-sky-300"}),m.map((S,d)=>s.jsxs("g",{children:[s.jsx("circle",{cx:S.x,cy:S.y,r:g===d?6:3,fill:"currentColor",className:`
                  text-sky-300
                  transition-all
                  duration-150
                `}),s.jsx("circle",{cx:S.x,cy:S.y,r:"22",fill:"transparent",className:"cursor-crosshair",onMouseEnter:()=>v(d)})]},d))]}),s.jsx("div",{className:`
          mt-[-2px]
          flex
          justify-between
          px-7
          text-[9px]
          text-faint
        `,children:t.map((S,d)=>{const f=t.length<=8||d===0||d===t.length-1||d%Math.ceil(t.length/6)===0;return s.jsx("span",{className:f?"":"invisible",children:S.label},d)})}),j&&s.jsxs("div",{className:`
            pointer-events-none
            absolute
            right-4
            top-3
            z-20
            rounded-xl
            border
            border-white/[.1]
            bg-[#080d18]/95
            px-3
            py-2
            shadow-2xl
            backdrop-blur-xl
          `,children:[s.jsx("p",{className:`
              text-[9px]
              uppercase
              tracking-[.12em]
              text-faint
            `,children:j.label}),s.jsxs("p",{className:`
              mt-1
              font-mono
              text-sm
              font-bold
              text-sky-200
            `,children:[Math.round(j.value),s.jsx("span",{className:`
                ml-1
                text-[9px]
                font-normal
                text-faint
              `,children:"/ 100"})]})]})]})}function md({data:e,items:t,max:n}){const r=b.useMemo(()=>(e||t||[]).map((u,c)=>({label:String((u==null?void 0:u.label)??`Item ${c+1}`),value:Number.isFinite(Number(u==null?void 0:u.value))?Number(u.value):0})).filter(u=>u.label.trim()),[e,t]),[l,i]=b.useState(null);if(!r.length)return s.jsx("div",{className:`
          flex
          min-h-[180px]
          items-center
          justify-center
          rounded-2xl
          border
          border-dashed
          border-white/[.07]
          bg-white/[.015]
          text-xs
          text-faint
        `,children:"No module data available"});const a=n??Math.max(1,...r.map(o=>o.value));return s.jsx("div",{className:"space-y-4",children:r.map(o=>{const u=Math.max(0,Math.min(100,o.value/a*100)),c=l===o.label;return s.jsxs("div",{onMouseEnter:()=>i(o.label),onMouseLeave:()=>i(null),className:`
                group
                cursor-default
              `,children:[s.jsxs("div",{className:`
                  mb-2
                  flex
                  items-center
                  justify-between
                  gap-3
                `,children:[s.jsx("span",{className:`
                    min-w-0
                    truncate
                    text-[10px]
                    font-medium
                    text-muted
                    transition
                    group-hover:text-white
                  `,children:o.label}),s.jsx("span",{className:`
                    shrink-0
                    font-mono
                    text-[10px]
                    font-semibold
                    text-sky-200
                  `,children:Math.round(o.value)})]}),s.jsxs("div",{className:`
                  relative
                  h-2
                  overflow-hidden
                  rounded-full
                  bg-white/[.055]
                `,children:[s.jsx("div",{className:`
                    absolute
                    inset-y-0
                    left-0
                    rounded-full
                    bg-gradient-to-r
                    from-sky-400
                    to-violet-400
                    transition-all
                    duration-700
                    ease-out
                  `,style:{width:`${u}%`}}),s.jsx("div",{className:`
                    absolute
                    inset-y-0
                    left-0
                    rounded-full
                    bg-white/20
                    opacity-0
                    transition-opacity
                    group-hover:opacity-100
                  `,style:{width:`${u}%`}})]}),c&&s.jsxs("p",{className:`
                    mt-1.5
                    text-[8px]
                    text-faint
                  `,children:[Math.round(o.value)," ","quality score"]})]},o.label)})})}function Br({label:e,value:t,sub:n,icon:r,tone:l="cyan"}){const i=l==="bad"?"text-rose-400":l==="good"?"text-emerald-400":"text-cyan-400",a=l==="bad"?"bg-rose-500/10 text-rose-400 border-rose-500/20":l==="good"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":"bg-cyan-500/10 text-cyan-400 border-cyan-500/20";return s.jsxs(B,{className:"p-5 relative overflow-hidden transition-all duration-200 hover:border-cyan-500/40",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wider",children:e}),s.jsx("div",{className:`flex h-8 w-8 items-center justify-center rounded-xl border ${a}`,children:s.jsx(r,{className:"h-4 w-4"})})]}),s.jsx("div",{className:`mt-3 font-sans text-3xl font-black tracking-tight leading-none ${i}`,children:t}),s.jsxs("p",{className:"mt-2 text-[11px] font-medium text-faint flex items-center gap-1.5",children:[s.jsx("span",{className:"h-1 w-1 rounded-full bg-slate-500"}),n]})]})}function Wm({onNavigate:e}){const[t,n]=b.useState(Nn),[r,l]=b.useState(null),[i,a]=b.useState(null);b.useEffect(()=>{Promise.all([Kt(),ka(),km(),pd()]).then(([p,g,v,j])=>{p.length&&n(p.map(S=>({...S,id:String(S.id),refId:S.ref_id,qualityScore:S.quality_score,updatedAt:S.updated_at,linkedStoryIds:j.filter(d=>String(d.requirementId)===String(S.id)).map(d=>d.id)}))),l(g),a(v)}).catch(()=>{})},[]);const o=t.filter(p=>p.status==="flagged"),u=(r==null?void 0:r.average_score)??Math.round(t.reduce((p,g)=>p+g.qualityScore,0)/t.length),c=t.filter(p=>p.linkedStoryIds.length>0).length,m=Math.round(c/t.length*100),x=[...o].sort((p,g)=>p.qualityScore-g.qualityScore).slice(0,5);return s.jsxs("div",{className:"animate-fade-in space-y-6",children:[s.jsx(st,{eyebrow:"Commerce Platform · Workspace v2.0",action:i!=null&&i.ai_mode?s.jsxs("span",{className:"flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.08] px-3.5 py-1.5 text-xs font-semibold text-cyan-300 shadow-sm",children:[s.jsx(We,{className:"h-3.5 w-3.5 text-teal-400"}),"Engine: ",i.ai_mode]}):void 0,title:"Requirements are ready for review",description:`${o.length} requirements require engineering attention before sprint sign-off.`}),s.jsxs("div",{className:"grid grid-cols-2 gap-4 lg:grid-cols-4",children:[s.jsx(Br,{label:"Total requirements",value:String((r==null?void 0:r.requirements)??t.length),sub:"Synchronized repository",icon:Ye,tone:"cyan"}),s.jsx(Br,{label:"Flagged for review",value:String(o.length),sub:"Below threshold (50 score)",icon:xr,tone:"bad"}),s.jsx(Br,{label:"Avg. quality score",value:String(u),sub:"+4 vs. previous sprint",icon:Et,tone:"good"}),s.jsx(Br,{label:"Story coverage",value:`${m}%`,sub:`${c} of ${t.length} traced to stories`,icon:od,tone:"cyan"})]}),s.jsxs("div",{className:"grid grid-cols-1 gap-6 lg:grid-cols-5",children:[s.jsxs(B,{className:"lg:col-span-3",children:[s.jsx(ke,{title:"Needs review",subtitle:"Lowest-scoring requirements ordered by urgency",action:s.jsxs("button",{onClick:()=>e("requirements"),className:"flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition",children:["View all ",s.jsx(Je,{className:"h-3.5 w-3.5"})]})}),s.jsx("ul",{className:"divide-y divide-line/60",children:x.map(p=>s.jsx("li",{children:s.jsxs("button",{onClick:()=>e("analysis",p.id),className:"group flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-cyan-500/[0.06]",children:[s.jsx(dd,{score:p.qualityScore}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"font-mono text-xs font-bold text-cyan-300/80",children:p.refId}),s.jsx("span",{className:"truncate text-xs font-bold text-white group-hover:text-cyan-200",children:p.title})]}),s.jsx("p",{className:"mt-1 truncate text-xs text-muted font-medium",children:p.module})]}),s.jsx($m,{priority:p.priority}),s.jsx(Dm,{status:p.status})]})},p.id))})]}),s.jsxs(B,{className:"lg:col-span-2",children:[s.jsx(ke,{title:"Quality trend",subtitle:"7-point rolling average, last 12 weeks"}),s.jsxs("div",{className:"px-5 py-4",children:[s.jsx(Qm,{data:Qr.map(p=>p.avgScore)}),s.jsxs("div",{className:"mt-2.5 flex justify-between font-mono text-[10px] text-faint",children:[s.jsx("span",{children:Qr[0].label}),s.jsx("span",{children:Qr[Qr.length-1].label})]})]}),s.jsxs("div",{className:"border-t border-line px-5 py-4 bg-surface/30",children:[s.jsx("p",{className:"mb-3 text-xs font-bold text-slate-300 uppercase tracking-wider",children:"Score by module"}),s.jsx(md,{data:Lm.map(p=>({label:p.module,value:p.avgScore}))})]})]})]})]})}function cn(e){const t=String(e||"").toLowerCase().trim();return t.includes("high")||t.includes("risk")||t.includes("critical")?"high-risk":t.includes("ambiguous")||t.includes("unclear")?"ambiguous":t.includes("review")||t.includes("warning")?"needs-review":"clear"}function Do(e){switch(cn(e)){case"high-risk":return"High Risk";case"ambiguous":return"Ambiguous";case"needs-review":return"Needs Review";default:return"Clear"}}function $o(e){switch(cn(e)){case"high-risk":return`
        border-bad/20
        bg-bad/[.07]
        text-bad
      `;case"ambiguous":return`
        border-warn/20
        bg-warn/[.07]
        text-warn
      `;case"needs-review":return`
        border-violet-400/20
        bg-violet-400/[.07]
        text-violet-200
      `;default:return`
        border-good/20
        bg-good/[.07]
        text-good
      `}}function Hm(e){return e>=80?"text-good":e>=60?"text-sky-300":e>=40?"text-warn":"text-bad"}function Vm({onNavigate:e}){const[t,n]=b.useState([]),[r,l]=b.useState(!0),[i,a]=b.useState(""),[o,u]=b.useState(""),[c,m]=b.useState("all"),[x,p]=b.useState("all"),[g,v]=b.useState("newest"),[j,S]=b.useState(null),[d,f]=b.useState(null);async function h(){l(!0),a("");try{const C=await Kt();n(Array.isArray(C)?C:[])}catch(C){a(C instanceof Error?C.message:"Unable to load requirements.")}finally{l(!1)}}b.useEffect(()=>{h()},[]);const w=b.useMemo(()=>{const C=t.map(M=>String(M.module||"").trim()).filter(Boolean);return Array.from(new Set(C)).sort()},[t]),y=b.useMemo(()=>{const C=o.toLowerCase().trim();let M=t.filter(A=>{const _=!C||[A.ref_id,A.title,A.text,A.module,A.type,A.priority].filter(Boolean).some(Pe=>String(Pe).toLowerCase().includes(C)),L=cn(A.status),K=c==="all"||L===c,Re=x==="all"||String(A.module||"")===x;return _&&K&&Re});return M=[...M].sort((A,_)=>{if(g==="score-high")return Number(_.quality_score||0)-Number(A.quality_score||0);if(g==="score-low")return Number(A.quality_score||0)-Number(_.quality_score||0);const L=new Date(A.created_at||A.updated_at||0).getTime(),K=new Date(_.created_at||_.updated_at||0).getTime();return g==="oldest"?L-K:K-L}),M},[t,o,c,x,g]),N=b.useMemo(()=>{const C=t.length,M=t.filter(L=>cn(L.status)==="clear").length,A=t.filter(L=>cn(L.status)==="ambiguous").length,_=t.filter(L=>cn(L.status)==="high-risk").length;return{total:C,clear:M,ambiguous:A,highRisk:_}},[t]);async function I(C){if(window.confirm(`Delete ${C.ref_id} — ${C.title}?`)){S(C.id),a("");try{await Sm(C.id),n(A=>A.filter(_=>_.id!==C.id))}catch(A){a(A instanceof Error?A.message:"Unable to delete requirement.")}finally{S(null)}}}function q(C){e("analysis",String(C.id))}return s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:"Requirements · workspace",title:"Requirements",description:"Review, search and analyze every software requirement in your workspace.",action:s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsxs("button",{onClick:()=>e("new-requirement"),className:`
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-white/[.08]
                bg-white/[.025]
                px-3 py-2
                text-xs
                font-semibold
                text-muted
                transition
                hover:border-sky-400/20
                hover:bg-white/[.06]
                hover:text-white
              `,children:[s.jsx(Il,{className:"h-3.5 w-3.5"}),"Add requirement"]}),s.jsxs("button",{onClick:()=>e("analyze"),className:`
                flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-sky-400
                to-violet-400
                px-3.5 py-2
                text-xs
                font-bold
                text-[#050811]
                shadow-[0_0_30px_rgba(99,102,241,.16)]
                transition
                hover:-translate-y-0.5
                hover:shadow-[0_0_35px_rgba(99,102,241,.28)]
              `,children:[s.jsx(We,{className:"h-3.5 w-3.5"}),"Analyze new"]})]})}),i&&s.jsxs("div",{className:`
            mb-4
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-bad/20
            bg-bad/[.06]
            px-4 py-3
            text-xs
            text-bad
          `,children:[s.jsx(xr,{className:"h-4 w-4"}),s.jsx("span",{className:"flex-1",children:i}),s.jsx("button",{onClick:h,className:`
              rounded-lg
              border
              border-bad/20
              px-2.5 py-1.5
              text-[10px]
              font-semibold
              hover:bg-bad/[.08]
            `,children:"Retry"})]}),s.jsxs("div",{className:`
          mb-4
          grid
          grid-cols-2
          gap-3
          lg:grid-cols-4
        `,children:[s.jsx(Wr,{label:"Total",value:N.total,description:"All requirements"}),s.jsx(Wr,{label:"Clear",value:N.clear,description:"Ready for engineering",tone:"good"}),s.jsx(Wr,{label:"Ambiguous",value:N.ambiguous,description:"Need clarification",tone:"warn"}),s.jsx(Wr,{label:"High risk",value:N.highRisk,description:"Require attention",tone:"bad"})]}),s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsxs("div",{className:`
            flex
            flex-col
            gap-3
            border-b
            border-white/[.06]
            p-4
            xl:flex-row
            xl:items-center
          `,children:[s.jsxs("div",{className:`
              relative
              min-w-0
              flex-1
            `,children:[s.jsx(hr,{className:`
                pointer-events-none
                absolute
                left-3
                top-1/2
                h-3.5 w-3.5
                -translate-y-1/2
                text-faint
              `}),s.jsx("input",{value:o,onChange:C=>u(C.target.value),placeholder:"Search requirements, IDs, modules...",className:`
                h-10
                w-full
                rounded-xl
                border
                border-white/[.07]
                bg-white/[.025]
                pl-9 pr-3
                text-xs
                text-white
                outline-none
                placeholder:text-faint
                transition
                focus:border-sky-400/30
                focus:bg-white/[.04]
              `})]}),s.jsx(bs,{icon:s.jsx(tm,{className:"h-3.5 w-3.5"}),value:c,onChange:m,options:[{value:"all",label:"All status"},{value:"clear",label:"Clear"},{value:"needs-review",label:"Needs review"},{value:"ambiguous",label:"Ambiguous"},{value:"high-risk",label:"High risk"}]}),s.jsx(bs,{value:x,onChange:p,options:[{value:"all",label:"All modules"},...w.map(C=>({value:C,label:C}))]}),s.jsx(bs,{icon:s.jsx(Kp,{className:"h-3.5 w-3.5"}),value:g,onChange:C=>v(C),options:[{value:"newest",label:"Newest"},{value:"oldest",label:"Oldest"},{value:"score-high",label:"Score: high"},{value:"score-low",label:"Score: low"}]})]}),s.jsxs("div",{className:`
            hidden
            grid-cols-[100px_minmax(240px,1fr)_130px_110px_100px_70px]
            gap-4
            border-b
            border-white/[.05]
            px-5 py-3
            text-[9px]
            font-semibold
            uppercase
            tracking-[.14em]
            text-faint
            lg:grid
          `,children:[s.jsx("span",{children:"ID"}),s.jsx("span",{children:"Requirement"}),s.jsx("span",{children:"Module"}),s.jsx("span",{children:"Status"}),s.jsx("span",{children:"Quality"}),s.jsx("span",{})]}),r&&s.jsx("div",{className:`
              space-y-2
              p-4
            `,children:Array.from({length:5}).map((C,M)=>s.jsx("div",{className:`
                    h-20
                    animate-pulse
                    rounded-2xl
                    bg-white/[.025]
                  `},M))}),!r&&y.length===0&&s.jsxs("div",{className:`
                px-6
                py-16
                text-center
              `,children:[s.jsx("div",{className:`
                  mx-auto
                  flex
                  h-12 w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/[.07]
                  bg-white/[.025]
                `,children:s.jsx(hr,{className:`
                    h-5 w-5
                    text-faint
                  `})}),s.jsx("h3",{className:`
                  mt-4
                  text-sm
                  font-semibold
                `,children:"No requirements found"}),s.jsx("p",{className:`
                  mx-auto mt-2
                  max-w-sm
                  text-xs
                  leading-6
                  text-muted
                `,children:t.length===0?"Create your first requirement to start analyzing software requirements.":"Try changing your search or filters."}),t.length===0&&s.jsxs("button",{onClick:()=>e("new-requirement"),className:`
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-sky-400
                    to-violet-400
                    px-4 py-2.5
                    text-xs
                    font-bold
                    text-[#050811]
                  `,children:[s.jsx(Il,{className:"h-3.5 w-3.5"}),"Add requirement"]})]}),!r&&y.length>0&&s.jsx("div",{children:y.map(C=>{const M=Number(C.quality_score||0),A=d===C.id,_=j===C.id;return s.jsxs("div",{onMouseEnter:()=>f(C.id),onMouseLeave:()=>f(null),onClick:()=>q(C),className:`
                        group
                        relative
                        cursor-pointer
                        border-b
                        border-white/[.045]
                        px-5 py-4
                        transition
                        duration-200
                        last:border-b-0
                        hover:bg-white/[.025]
                      `,children:[s.jsxs("div",{className:`
                          grid
                          grid-cols-1
                          gap-3
                          lg:grid-cols-[100px_minmax(240px,1fr)_130px_110px_100px_70px]
                          lg:items-center
                          lg:gap-4
                        `,children:[s.jsx("div",{children:s.jsx("span",{className:`
                              font-mono
                              text-[10px]
                              font-semibold
                              text-sky-300
                            `,children:C.ref_id||`REQ-${C.id}`})}),s.jsxs("div",{className:`
                            min-w-0
                          `,children:[s.jsxs("div",{className:`
                              flex
                              items-center
                              gap-2
                            `,children:[s.jsx("h3",{className:`
                                truncate
                                text-xs
                                font-semibold
                                text-white
                                transition
                                group-hover:text-sky-100
                              `,children:C.title||"Untitled requirement"}),A&&s.jsx(Po,{className:`
                                  hidden
                                  h-3.5 w-3.5
                                  shrink-0
                                  text-sky-300
                                  lg:block
                                `})]}),s.jsx("p",{className:`
                              mt-1
                              line-clamp-1
                              text-[10px]
                              leading-5
                              text-faint
                            `,children:C.text}),s.jsxs("div",{className:`
                              mt-2
                              flex
                              items-center
                              gap-2
                              lg:hidden
                            `,children:[s.jsx("span",{className:`
                                rounded-full
                                border
                                px-2 py-0.5
                                text-[8px]
                                font-semibold
                                ${$o(C.status)}
                              `,children:Do(C.status)}),s.jsx("span",{className:`
                                text-[9px]
                                text-faint
                              `,children:C.module||"General"})]})]}),s.jsx("div",{className:`
                            hidden
                            truncate
                            text-[10px]
                            text-muted
                            lg:block
                          `,children:C.module||"General"}),s.jsx("div",{className:`
                            hidden
                            lg:block
                          `,children:s.jsx("span",{className:`
                              inline-flex
                              rounded-full
                              border
                              px-2 py-1
                              text-[8px]
                              font-semibold
                              uppercase
                              tracking-wide
                              ${$o(C.status)}
                            `,children:Do(C.status)})}),s.jsx("div",{className:`
                            hidden
                            lg:block
                          `,children:s.jsxs("div",{className:`
                              flex
                              items-center
                              gap-2
                            `,children:[s.jsx("span",{className:`
                                font-mono
                                text-xs
                                font-bold
                                ${Hm(M)}
                              `,children:M||"—"}),M>0&&s.jsx("div",{className:`
                                  h-1
                                  w-12
                                  overflow-hidden
                                  rounded-full
                                  bg-white/[.06]
                                `,children:s.jsx("div",{className:`
                                    h-full
                                    rounded-full
                                    bg-gradient-to-r
                                    from-sky-400
                                    to-violet-400
                                  `,style:{width:`${Math.min(M,100)}%`}})})]})}),s.jsxs("div",{className:`
                            flex
                            items-center
                            justify-end
                            gap-1
                          `,children:[s.jsx("button",{onClick:L=>{L.stopPropagation(),q(C)},title:"Open analysis",className:`
                              flex
                              h-8 w-8
                              items-center
                              justify-center
                              rounded-lg
                              border
                              border-white/[.07]
                              bg-white/[.025]
                              text-faint
                              opacity-100
                              transition
                              hover:border-sky-400/20
                              hover:bg-sky-400/[.08]
                              hover:text-sky-200
                              lg:opacity-0
                              lg:group-hover:opacity-100
                            `,children:s.jsx(Po,{className:`
                                h-3.5 w-3.5
                              `})}),s.jsx("button",{onClick:L=>{L.stopPropagation(),I(C)},disabled:_,title:"Delete requirement",className:`
                              flex
                              h-8 w-8
                              items-center
                              justify-center
                              rounded-lg
                              border
                              border-white/[.07]
                              bg-white/[.025]
                              text-faint
                              opacity-100
                              transition
                              hover:border-bad/20
                              hover:bg-bad/[.08]
                              hover:text-bad
                              disabled:cursor-not-allowed
                              disabled:opacity-40
                              lg:opacity-0
                              lg:group-hover:opacity-100
                            `,children:_?s.jsx("span",{className:`
                                  h-3
                                  w-3
                                  animate-spin
                                  rounded-full
                                  border
                                  border-faint
                                  border-t-transparent
                                `}):s.jsx(cm,{className:`
                                  h-3.5 w-3.5
                                `})})]})]}),s.jsx("div",{className:`
                          pointer-events-none
                          absolute
                          bottom-0
                          left-0
                          top-0
                          w-px
                          bg-gradient-to-b
                          from-transparent
                          via-sky-400/50
                          to-transparent
                          opacity-0
                          transition
                          group-hover:opacity-100
                        `})]},C.id)})}),!r&&y.length>0&&s.jsxs("div",{className:`
                flex
                items-center
                justify-between
                border-t
                border-white/[.05]
                px-5 py-3
                text-[9px]
                text-faint
              `,children:[s.jsxs("span",{children:["Showing"," ",s.jsx("strong",{className:"text-muted",children:y.length})," ","of"," ",s.jsx("strong",{className:"text-muted",children:t.length})," ","requirements"]}),s.jsx("button",{onClick:h,className:`
                  rounded-lg
                  px-2.5 py-1.5
                  transition
                  hover:bg-white/[.05]
                  hover:text-white
                `,children:"Refresh"})]})]})]})}function Wr({label:e,value:t,description:n,tone:r="default"}){const l=r==="good"?"text-good":r==="warn"?"text-warn":r==="bad"?"text-bad":"text-white";return s.jsxs("div",{className:`
        rounded-2xl
        border
        border-white/[.07]
        bg-white/[.025]
        p-4
        transition
        hover:border-white/[.12]
        hover:bg-white/[.04]
      `,children:[s.jsx("p",{className:`
          text-[9px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        `,children:e}),s.jsx("p",{className:`
          mt-2
          text-2xl
          font-semibold
          tracking-[-.04em]
          ${l}
        `,children:t}),s.jsx("p",{className:`
          mt-1
          text-[9px]
          text-faint
        `,children:n})]})}function bs({value:e,onChange:t,options:n,icon:r}){return s.jsxs("div",{className:`
        relative
        shrink-0
      `,children:[r&&s.jsx("span",{className:`
            pointer-events-none
            absolute
            left-3
            top-1/2
            z-10
            -translate-y-1/2
            text-faint
          `,children:r}),s.jsx("select",{value:e,onChange:l=>t(l.target.value),className:`
          h-10
          min-w-[135px]
          appearance-none
          rounded-xl
          border
          border-white/[.07]
          bg-white/[.025]
          py-2
          pr-8
          text-xs
          text-muted
          outline-none
          transition
          hover:bg-white/[.04]
          focus:border-sky-400/30
          ${r?"pl-9":"pl-3"}
        `,children:n.map(l=>s.jsx("option",{value:l.value,className:"bg-[#080d18]",children:l.label},l.value))}),s.jsx(va,{className:`
          pointer-events-none
          absolute
          right-2.5
          top-1/2
          h-3.5 w-3.5
          -translate-y-1/2
          text-faint
        `})]})}function Gm(e){return e>=80?"Excellent":e>=65?"Good":e>=50?"Needs review":"Critical"}function Ns(e){return e>=80?"text-good":e>=65?"text-sky-300":e>=50?"text-warn":"text-bad"}function Km(e){const t=e.toLowerCase();return t.includes("critical")||t.includes("high")?"border-bad/20 bg-bad/[.06] text-bad":t.includes("warning")||t.includes("medium")?"border-warn/20 bg-warn/[.06] text-warn":"border-sky-400/15 bg-sky-400/[.05] text-sky-200"}function Ym({onNavigate:e,id:t,requirementId:n}){var C,M,A;const r=t||(n??void 0),[l,i]=b.useState([]),[a,o]=b.useState(null),[u,c]=b.useState(null),[m,x]=b.useState(!0),[p,g]=b.useState(!1),[v,j]=b.useState(""),[S,d]=b.useState(null);b.useEffect(()=>{let _=!1;async function L(){x(!0),j("");try{const K=await Kt();if(_)return;i(K);let Re;if(r&&(Re=K.find(Pe=>String(Pe.id)===String(r)),Re||(Re=K.find(Pe=>Pe.ref_id===r))),!Re&&K.length&&(Re=K[0]),!Re)throw new Error("No requirements are available yet.");o(Re);try{const Pe=await Oo(Re.id);_||c(Pe)}catch{_||c(null)}}catch(K){_||j(K instanceof Error?K.message:"Unable to load requirement.")}finally{_||x(!1)}}return L(),()=>{_=!0}},[r]);async function f(_){const L=l.find(K=>K.id===_);if(L){o(L),c(null),j(""),x(!0);try{const K=await Oo(L.id);c(K)}catch{c(null)}finally{x(!1)}}}async function h(){if(!(!a||p)){g(!0),j("");try{const _=await gr({requirement_id:a.id,refId:a.ref_id,title:a.title,text:a.text});c(_)}catch(_){j(_ instanceof Error?_.message:"Analysis failed. Please try again.")}finally{g(!1)}}}const w=(u==null?void 0:u.quality_score)??0,y=(u==null?void 0:u.issues)??[],N=y.filter(_=>_.severity.toLowerCase().includes("critical")||_.severity.toLowerCase().includes("high")).length,I=y.filter(_=>_.severity.toLowerCase().includes("warning")||_.severity.toLowerCase().includes("medium")).length,q=b.useMemo(()=>{var _;return(_=u==null?void 0:u.sub_scores)!=null&&_.length?Math.round(u.sub_scores.reduce((L,K)=>L+Number(K.value||0),0)/u.sub_scores.length):0},[u]);return m?s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:"Requirements · analysis",title:"Requirement Analysis",description:"Loading the requirement intelligence workspace..."}),s.jsx("div",{className:`
            flex min-h-[420px]
            items-center
            justify-center
          `,children:s.jsxs("div",{className:`
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-white/[.07]
              bg-white/[.025]
              px-6 py-4
              text-sm
              text-muted
            `,children:[s.jsx(mr,{className:`
                h-5 w-5
                animate-spin
                text-sky-300
              `}),"Loading requirement intelligence..."]})})]}):a?s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:`Requirements · ${a.ref_id}`,title:"Requirement Analysis",description:"Turn this requirement into a clearer, testable and engineering-ready specification.",action:s.jsxs("button",{onClick:()=>e("requirements"),className:`
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/[.08]
              bg-white/[.025]
              px-3 py-2
              text-xs
              text-muted
              transition
              hover:bg-white/[.06]
              hover:text-white
            `,children:[s.jsx(td,{className:"h-3.5 w-3.5"}),"Requirements"]})}),s.jsx("div",{className:`
          mb-4
          rounded-2xl
          border
          border-white/[.07]
          bg-[#080d18]/80
          p-3
          shadow-[0_20px_80px_rgba(0,0,0,.2)]
        `,children:s.jsxs("div",{className:`
            flex
            flex-col
            gap-3
            md:flex-row
            md:items-center
            md:justify-between
          `,children:[s.jsxs("div",{className:`
              flex
              items-center
              gap-3
            `,children:[s.jsx("div",{className:`
                flex
                h-9 w-9
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-sky-400/20
                to-violet-400/20
                text-sky-200
              `,children:s.jsx(Ye,{className:"h-4 w-4"})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                  font-mono
                  text-[10px]
                  text-sky-300
                `,children:a.ref_id}),s.jsx("p",{className:`
                  mt-0.5
                  text-sm
                  font-semibold
                `,children:a.title})]})]}),s.jsxs("div",{className:`
              flex
              items-center
              gap-2
            `,children:[s.jsx("select",{value:a.id,onChange:_=>f(Number(_.target.value)),className:`
                max-w-[280px]
                rounded-xl
                border
                border-white/[.08]
                bg-[#080d18]
                px-3 py-2
                text-xs
                text-white
                outline-none
                focus:border-sky-400/40
              `,children:l.map(_=>s.jsxs("option",{value:_.id,children:[_.ref_id," · ",_.title]},_.id))}),s.jsxs("button",{onClick:h,disabled:p,className:`
                flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-sky-400
                to-violet-400
                px-4 py-2.5
                text-xs
                font-bold
                text-[#050811]
                shadow-[0_0_30px_rgba(99,102,241,.18)]
                transition
                hover:-translate-y-0.5
                hover:shadow-[0_0_40px_rgba(99,102,241,.3)]
                disabled:cursor-not-allowed
                disabled:opacity-50
              `,children:[p?s.jsx(mr,{className:`
                    h-3.5 w-3.5
                    animate-spin
                  `}):s.jsx(We,{className:"h-3.5 w-3.5"}),p?"Analyzing...":"Run AI Analysis"]})]})]})}),v&&s.jsxs("div",{className:`
            mb-4
            flex
            items-start
            gap-3
            rounded-2xl
            border
            border-bad/20
            bg-bad/[.06]
            p-4
            text-xs
            text-bad
          `,children:[s.jsx(rd,{className:`
              mt-0.5
              h-4 w-4
              shrink-0
            `}),s.jsxs("div",{className:"flex-1",children:[s.jsx("p",{className:"font-semibold",children:"Analysis issue"}),s.jsx("p",{className:"mt-1 opacity-80",children:v})]}),s.jsxs("button",{onClick:h,disabled:p,className:`
              flex
              items-center
              gap-1.5
              rounded-lg
              border
              border-bad/20
              px-2.5 py-1.5
              text-[10px]
              transition
              hover:bg-bad/[.08]
            `,children:[s.jsx(sd,{className:"h-3 w-3"}),"Retry"]})]}),s.jsxs(B,{glass:!0,className:`
          mb-4
          overflow-hidden
        `,children:[s.jsx(ke,{title:"Original requirement",subtitle:"The source text RequireClear is evaluating.",action:s.jsx("span",{className:`
                rounded-full
                border
                border-white/[.08]
                bg-white/[.025]
                px-2.5 py-1
                font-mono
                text-[9px]
                uppercase
                tracking-wider
                text-faint
              `,children:a.module})}),s.jsx("div",{className:`
            p-5
          `,children:s.jsx("div",{className:`
              rounded-2xl
              border
              border-white/[.06]
              bg-black/20
              p-5
            `,children:s.jsx("p",{className:`
                text-[13px]
                leading-7
                text-ink2
              `,children:a.text})})})]}),s.jsxs("div",{className:`
          grid
          grid-cols-1
          gap-4
          lg:grid-cols-5
        `,children:[s.jsxs(B,{glass:!0,className:`
            relative
            overflow-hidden
            lg:col-span-2
          `,children:[s.jsx("div",{className:`
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-52
              w-52
              rounded-full
              bg-violet-500/[.12]
              blur-3xl
            `}),s.jsxs("div",{className:"p-5",children:[s.jsxs("div",{className:`
                flex
                items-start
                justify-between
              `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[.16em]
                    text-faint
                  `,children:"Requirement quality"}),s.jsx("p",{className:`
                    mt-1
                    text-xs
                    text-muted
                  `,children:"Overall RequireClear score"})]}),s.jsx(ad,{className:`
                  h-4 w-4
                  text-violet-300
                `})]}),s.jsxs("div",{className:`
                mt-8
                flex
                items-end
                gap-3
              `,children:[s.jsx("span",{className:`
                  text-6xl
                  font-semibold
                  tracking-[-.06em]
                  ${Ns(w)}
                `,children:u?w:"—"}),u&&s.jsx("span",{className:`
                    mb-2
                    text-sm
                    text-faint
                  `,children:"/ 100"})]}),u?s.jsxs(s.Fragment,{children:[s.jsx("div",{className:`
                    mt-4
                    h-2
                    overflow-hidden
                    rounded-full
                    bg-white/[.06]
                  `,children:s.jsx("div",{className:`
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-sky-400
                      via-indigo-400
                      to-violet-400
                      transition-all
                      duration-1000
                    `,style:{width:`${w}%`}})}),s.jsxs("div",{className:`
                    mt-3
                    flex
                    items-center
                    justify-between
                  `,children:[s.jsx("span",{className:`
                      text-xs
                      font-semibold
                      ${Ns(w)}
                    `,children:Gm(w)}),s.jsx("span",{className:`
                      text-[10px]
                      text-faint
                    `,children:u.ai_mode==="local-fallback"?"RequireClear fallback engine":u.model||"AI analysis"})]})]}):s.jsxs("button",{onClick:h,disabled:p,className:`
                  mt-5
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-sky-400/20
                  bg-sky-400/[.06]
                  px-4 py-3
                  text-xs
                  font-semibold
                  text-sky-200
                  transition
                  hover:bg-sky-400/[.1]
                `,children:[s.jsx(Ao,{className:"h-3.5 w-3.5"}),"Analyze this requirement"]})]})]}),s.jsxs(B,{glass:!0,className:`
            lg:col-span-3
          `,children:[s.jsx(ke,{title:"Quality dimensions",subtitle:u?`${q}/100 average across ${u.sub_scores.length} dimensions`:"Run analysis to calculate dimensions"}),s.jsx("div",{className:"p-5",children:(C=u==null?void 0:u.sub_scores)!=null&&C.length?s.jsx("div",{className:`
                  grid
                  grid-cols-1
                  gap-3
                  sm:grid-cols-2
                `,children:u.sub_scores.map(_=>{const L=Number(_.value||0);return s.jsxs("div",{className:`
                          group
                          rounded-2xl
                          border
                          border-white/[.06]
                          bg-white/[.025]
                          p-4
                          transition
                          hover:border-violet-400/20
                          hover:bg-violet-400/[.035]
                        `,children:[s.jsxs("div",{className:`
                            flex
                            items-center
                            justify-between
                          `,children:[s.jsx("span",{className:`
                              text-xs
                              font-semibold
                            `,children:_.label}),s.jsx("span",{className:`
                              font-mono
                              text-sm
                              font-bold
                              ${Ns(L)}
                            `,children:L})]}),s.jsx("div",{className:`
                            mt-3
                            h-1.5
                            overflow-hidden
                            rounded-full
                            bg-white/[.06]
                          `,children:s.jsx("div",{className:`
                              h-full
                              rounded-full
                              bg-gradient-to-r
                              from-sky-400
                              to-violet-400
                              transition-all
                              duration-700
                            `,style:{width:`${L}%`}})}),s.jsx("p",{className:`
                            mt-2
                            text-[10px]
                            leading-5
                            text-faint
                          `,children:_.description})]},_.label)})}):s.jsx("div",{className:`
                  flex
                  min-h-[180px]
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-dashed
                  border-white/[.08]
                  bg-white/[.015]
                  text-center
                `,children:s.jsxs("div",{children:[s.jsx(We,{className:`
                      mx-auto
                      h-6 w-6
                      text-violet-300/60
                    `}),s.jsx("p",{className:`
                      mt-3
                      text-xs
                      font-medium
                    `,children:"Ready for analysis"}),s.jsx("p",{className:`
                      mt-1
                      text-[10px]
                      text-faint
                    `,children:"RequireClear will score clarity, completeness, testability and consistency."})]})})})]})]}),s.jsxs(B,{glass:!0,className:`
          mt-4
          overflow-hidden
        `,children:[s.jsx(ke,{title:"Detected issues",subtitle:u?`${y.length} issue${y.length===1?"":"s"} identified`:"Run analysis to detect requirement risks",action:u&&s.jsxs("div",{className:`
                  flex
                  items-center
                  gap-2
                  text-[9px]
                `,children:[N>0&&s.jsxs("span",{className:`
                      rounded-full
                      border
                      border-bad/20
                      bg-bad/[.06]
                      px-2 py-1
                      text-bad
                    `,children:[N," critical"]}),I>0&&s.jsxs("span",{className:`
                      rounded-full
                      border
                      border-warn/20
                      bg-warn/[.06]
                      px-2 py-1
                      text-warn
                    `,children:[I," warning"]})]})}),s.jsx("div",{className:"p-5",children:u?y.length===0?s.jsxs("div",{className:`
                flex
                items-center
                gap-4
                rounded-2xl
                border
                border-good/20
                bg-good/[.05]
                p-5
              `,children:[s.jsx("div",{className:`
                  flex
                  h-10 w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-good/[.1]
                `,children:s.jsx(Et,{className:`
                    h-5 w-5
                    text-good
                  `})}),s.jsxs("div",{children:[s.jsx("p",{className:`
                    text-sm
                    font-semibold
                    text-good
                  `,children:"No major issues detected"}),s.jsx("p",{className:`
                    mt-1
                    text-xs
                    text-muted
                  `,children:"This requirement passed the current RequireClear quality checks."})]})]}):s.jsx("div",{className:"space-y-3",children:y.map(_=>{const L=S===_.id;return s.jsxs("div",{className:`
                        overflow-hidden
                        rounded-2xl
                        border
                        border-white/[.06]
                        bg-white/[.02]
                      `,children:[s.jsxs("button",{onClick:()=>d(L?null:_.id),className:`
                          flex
                          w-full
                          items-center
                          gap-3
                          p-4
                          text-left
                          transition
                          hover:bg-white/[.035]
                        `,children:[L?s.jsx(va,{className:`
                              h-4 w-4
                              text-faint
                            `}):s.jsx(Zp,{className:`
                              h-4 w-4
                              text-faint
                            `}),s.jsx("span",{className:`
                            font-mono
                            text-[9px]
                            text-faint
                          `,children:_.id}),s.jsx("span",{className:`
                            flex-1
                            text-xs
                            font-semibold
                          `,children:_.category}),s.jsx("span",{className:`
                            rounded-full
                            border
                            px-2
                            py-1
                            text-[9px]
                            font-semibold
                            uppercase
                            ${Km(_.severity)}
                          `,children:_.severity})]}),L&&s.jsxs("div",{className:`
                            border-t
                            border-white/[.06]
                            px-11
                            pb-5
                            pt-4
                          `,children:[s.jsx("p",{className:`
                              text-xs
                              leading-6
                              text-muted
                            `,children:_.description}),_.span&&s.jsxs("div",{className:`
                                mt-3
                                rounded-xl
                                border
                                border-violet-400/15
                                bg-violet-400/[.04]
                                px-3 py-2
                                font-mono
                                text-[10px]
                                text-violet-200
                              `,children:["Detected text:",s.jsxs("span",{className:"ml-2",children:["“",_.span,"”"]})]})]})]},_.id)})}):s.jsxs("div",{className:`
                rounded-2xl
                border
                border-dashed
                border-white/[.08]
                p-8
                text-center
              `,children:[s.jsx(xr,{className:`
                  mx-auto
                  h-7 w-7
                  text-faint
                `}),s.jsx("p",{className:`
                  mt-3
                  text-xs
                  text-muted
                `,children:"No analysis yet."}),s.jsx("button",{onClick:h,className:`
                  mt-4
                  rounded-xl
                  bg-white/[.06]
                  px-4 py-2
                  text-xs
                  font-semibold
                  transition
                  hover:bg-white/[.1]
                `,children:"Run analysis"})]})})]}),u&&s.jsxs("div",{className:`
            mt-4
            grid
            grid-cols-1
            gap-4
            lg:grid-cols-2
          `,children:[s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"Engineering-ready recommendation",subtitle:"A clearer version that preserves the original intent.",action:s.jsx(Ao,{className:`
                    h-4 w-4
                    text-violet-300
                  `})}),s.jsxs("div",{className:"p-5",children:[s.jsx("div",{className:`
                  rounded-2xl
                  border
                  border-violet-400/15
                  bg-gradient-to-br
                  from-violet-400/[.06]
                  to-sky-400/[.035]
                  p-5
                `,children:s.jsx("p",{className:`
                    text-[13px]
                    leading-7
                    text-ink2
                  `,children:u.improved_text})}),((M=u.rationale)==null?void 0:M.length)>0&&s.jsx("div",{className:"mt-4 space-y-2",children:u.rationale.map((_,L)=>s.jsxs("div",{className:`
                          flex
                          gap-2
                          text-[10px]
                          leading-5
                          text-muted
                        `,children:[s.jsx(Et,{className:`
                            mt-0.5
                            h-3.5 w-3.5
                            shrink-0
                            text-sky-300
                          `}),_]},L))})]})]}),s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"Generated user story",subtitle:"A development-ready expression of the requirement.",action:s.jsx(Ye,{className:`
                    h-4 w-4
                    text-sky-300
                  `})}),s.jsx("div",{className:"p-5",children:u.story?s.jsxs(s.Fragment,{children:[s.jsx("div",{className:`
                      rounded-2xl
                      border
                      border-white/[.06]
                      bg-white/[.025]
                      p-4
                    `,children:s.jsxs("p",{className:`
                        text-sm
                        leading-6
                      `,children:["As a"," ",s.jsx("span",{className:`
                          font-semibold
                          text-sky-200
                        `,children:u.story.persona}),", I want to"," ",s.jsx("span",{className:`
                          font-semibold
                          text-violet-200
                        `,children:u.story.action}),", so that"," ",s.jsx("span",{className:`
                          font-semibold
                          text-sky-200
                        `,children:u.story.benefit}),"."]})}),((A=u.story.acceptanceCriteria)==null?void 0:A.length)>0&&s.jsxs("div",{className:"mt-4",children:[s.jsxs("div",{className:`
                          mb-3
                          flex
                          items-center
                          gap-2
                        `,children:[s.jsx(um,{className:`
                            h-3.5 w-3.5
                            text-violet-300
                          `}),s.jsx("span",{className:`
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[.14em]
                            text-faint
                          `,children:"Acceptance criteria"})]}),s.jsx("div",{className:"space-y-2",children:u.story.acceptanceCriteria.map(_=>s.jsxs("div",{className:`
                                  rounded-xl
                                  border
                                  border-white/[.06]
                                  bg-black/10
                                  p-3
                                `,children:[s.jsx("span",{className:`
                                    font-mono
                                    text-[9px]
                                    text-violet-300
                                  `,children:_.id}),s.jsxs("p",{className:`
                                    mt-2
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  `,children:[s.jsx("strong",{children:"Given:"})," ",_.given]}),s.jsxs("p",{className:`
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  `,children:[s.jsx("strong",{children:"When:"})," ",_.when]}),s.jsxs("p",{className:`
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  `,children:[s.jsx("strong",{children:"Then:"})," ",_.then]})]},_.id))})]})]}):s.jsx("div",{className:`
                    flex
                    min-h-[220px]
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-dashed
                    border-white/[.08]
                    text-center
                  `,children:s.jsxs("div",{children:[s.jsx(Ye,{className:`
                        mx-auto
                        h-6 w-6
                        text-faint
                      `}),s.jsx("p",{className:`
                        mt-3
                        text-xs
                        text-muted
                      `,children:"Run analysis to generate the user story."})]})})})]})]})]}):s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:"Requirements · analysis",title:"Requirement Analysis",description:"No requirement could be selected."}),s.jsxs(B,{glass:!0,className:"p-10 text-center",children:[s.jsx(Ye,{className:`
              mx-auto
              h-10 w-10
              text-faint
            `}),s.jsx("h3",{className:`
              mt-4
              text-base
              font-semibold
            `,children:"No requirement found"}),s.jsx("p",{className:`
              mx-auto mt-2
              max-w-md
              text-xs
              leading-6
              text-muted
            `,children:"Create a requirement first, then return here to analyze it."}),s.jsx("button",{onClick:()=>e("new-requirement"),className:`
              mt-5
              rounded-xl
              bg-gradient-to-r
              from-sky-400
              to-violet-400
              px-4 py-2.5
              text-xs
              font-bold
              text-[#050811]
            `,children:"Add requirement"})]})]})}const Xm=[{id:"s1",refId:"US-014",title:"Cancel a recent order",persona:"customer",action:"cancel an order within 60 minutes of placing it",benefit:"I can correct a mistake without contacting support",requirementId:"r1",status:"in-progress",points:3,acceptanceCriteria:[{id:"ac1",given:"an order was placed less than 60 minutes ago and has not entered processing",when:'the customer selects "Cancel order"',then:"the order status changes to Cancelled and a refund is initiated"},{id:"ac2",given:"an order was placed more than 60 minutes ago",when:"the customer opens the order detail page",then:'the "Cancel order" action is hidden and a "Start a return" link is shown instead'}]},{id:"s2",refId:"US-021",title:"Create a secure password",persona:"new user",action:"set a password that meets complexity requirements",benefit:"my account is protected against common attacks",requirementId:"r2",status:"done",points:2,acceptanceCriteria:[{id:"ac1",given:"a user is on the sign-up form",when:"they enter a password under 10 characters",then:"an inline error explains the minimum length"},{id:"ac2",given:"a password field has focus",when:"the user types",then:"a live checklist shows which complexity rules are satisfied"}]},{id:"s3",refId:"US-007",title:"Check out without an account",persona:"first-time shopper",action:"complete a purchase without creating an account",benefit:"I can buy quickly without extra friction",requirementId:"r4",status:"done",points:5,acceptanceCriteria:[{id:"ac1",given:"a shopper has items in their cart",when:"they proceed to checkout without signing in",then:"they are offered a guest checkout option alongside sign-in"},{id:"ac2",given:"a shopper completes guest checkout",when:"the order confirms",then:"no account-creation prompt is shown at any step"}]},{id:"s4",refId:"US-052",title:"Enroll in two-factor authentication",persona:"security-conscious user",action:"link an authenticator app to my account",benefit:"my account has an extra layer of protection",requirementId:"r6",status:"done",points:5,acceptanceCriteria:[{id:"ac1",given:"a signed-in user opens Security settings",when:'they select "Enable 2FA"',then:"a QR code is shown for linking an authenticator app"},{id:"ac2",given:"2FA is enabled",when:"the user signs in on a new device",then:"they are prompted for a time-based code after their password"}]},{id:"s5",refId:"US-053",title:"Re-verify after removing a 2FA device",persona:"returning user",action:"be re-verified if my authenticator device is removed",benefit:"my account stays protected if I lose my device",requirementId:"r6",status:"ready",points:3,acceptanceCriteria:[{id:"ac1",given:"a user removes their enrolled authenticator device",when:"they next sign in",then:"the system requires identity re-verification via email before restoring access"}]},{id:"s6",refId:"US-018",title:"Keep my cart across devices",persona:"returning shopper",action:"see the same cart on my phone and my laptop",benefit:"I don’t lose items I already picked out",requirementId:"r8",status:"in-progress",points:3,acceptanceCriteria:[{id:"ac1",given:"a signed-in user adds items on one device",when:"they sign in on a second device within 30 days",then:"the same items appear in their cart"},{id:"ac2",given:"a user added items while signed out, then signs in",when:"their account already has a saved cart",then:"the two carts are merged rather than one overwriting the other"}]},{id:"s7",refId:"US-039",title:"See accurate tax at checkout",persona:"customer",action:"see the correct sales tax for my shipping address",benefit:"I know the true total before I pay",requirementId:"r10",status:"done",points:5,acceptanceCriteria:[{id:"ac1",given:"a customer enters a shipping address",when:"they reach the payment step",then:"tax is calculated using that address’s jurisdiction rate"}]},{id:"s8",refId:"US-029",title:"Browse past orders without page reloads",persona:"returning customer",action:"scroll through my order history",benefit:"I can find a past order quickly",requirementId:"r12",status:"done",points:2,acceptanceCriteria:[{id:"ac1",given:"a user is viewing order history",when:"they scroll within 200px of the bottom",then:"the next 20 orders load in place without a full reload"}]},{id:"s9",refId:"US-057",title:"Return to where I left off after a timeout",persona:"signed-in user",action:"be returned to my previous page after re-signing in",benefit:"a session timeout doesn’t cost me my place",requirementId:"r14",status:"ready",points:2,acceptanceCriteria:[{id:"ac1",given:"a session has been inactive for 30 minutes",when:"the user next interacts with the page",then:"they are redirected to sign-in"},{id:"ac2",given:"a user signs in after a timeout redirect",when:"authentication succeeds",then:"they land back on the page they were viewing"}]}],Zm=[{key:"all",label:"All"},{key:"draft",label:"Draft"},{key:"ready",label:"Ready"},{key:"in-progress",label:"In progress"},{key:"done",label:"Done"}];function Jm({initialId:e,onNavigate:t}){const[n,r]=b.useState(""),[l,i]=b.useState("all"),[a,o]=b.useState(e),[u,c]=b.useState(Xm),[m,x]=b.useState(Nn);b.useEffect(()=>{Promise.all([pd(),Kt()]).then(([g,v])=>{g.length&&c(g),v.length&&x(v.map(j=>{var S;return{...j,id:((S=Nn.find(d=>d.refId===j.ref_id))==null?void 0:S.id)??String(j.id),refId:j.ref_id,qualityScore:j.quality_score,updatedAt:j.updated_at,linkedStoryIds:[]}}))}).catch(()=>{})},[]);const p=b.useMemo(()=>u.filter(g=>{const v=n.trim()===""||g.title.toLowerCase().includes(n.toLowerCase())||g.refId.toLowerCase().includes(n.toLowerCase())||g.persona.toLowerCase().includes(n.toLowerCase()),j=l==="all"||g.status===l;return v&&j}),[n,l,u]);return s.jsxs("div",{className:"animate-fade-in space-y-6",children:[s.jsx(st,{eyebrow:`${u.length} stories generated`,title:"User Stories",description:"Every story traces back to the requirement it was generated from with verified acceptance criteria."}),s.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[s.jsx(Am,{value:n,onChange:r,placeholder:"Filter stories by persona, title, or reference…",className:"w-full sm:w-80"}),s.jsx("div",{className:"flex flex-wrap gap-1 rounded-xl border border-line bg-surface/80 p-1 shadow-sm",children:Zm.map(g=>s.jsx("button",{onClick:()=>i(g.key),className:`rounded-lg px-3 py-1 text-xs font-semibold transition ${l===g.key?"bg-gradient-to-r from-cyan-400 to-teal-400 text-[#070c18] shadow-sm":"text-muted hover:text-white"}`,children:g.label},g.key))})]}),p.length===0?s.jsx(B,{children:s.jsx(Om,{title:"No stories match your filters",description:"Try clearing the status filter or search term."})}):s.jsx("div",{className:"space-y-3",children:p.map(g=>{const v=m.find(S=>String(S.id)===String(g.requirementId)||S.refId===g.requirement_ref_id),j=a===g.id;return s.jsxs(B,{className:`transition-all duration-200 ${j?"border-cyan-500/40 shadow-card-hover":""}`,children:[s.jsxs("button",{onClick:()=>o(j?null:g.id),className:"flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-cyan-500/[0.04]",children:[s.jsx("span",{className:"font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20",children:g.refId}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("p",{className:"truncate text-sm font-bold text-white",children:g.title}),s.jsxs("p",{className:"truncate text-xs text-muted font-medium mt-0.5",children:["As a ",s.jsx("span",{className:"text-cyan-300",children:g.persona}),", I want to ",g.action,"…"]})]}),s.jsxs("span",{className:"hidden shrink-0 rounded-lg border border-line bg-surface2 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300 sm:inline-block",children:[g.points," pts"]}),s.jsx(Fm,{status:g.status}),s.jsx(va,{className:`h-4 w-4 shrink-0 text-faint transition-transform duration-200 ${j?"rotate-180 text-cyan-400":""}`})]}),j&&s.jsx("div",{className:"animate-fade-in border-t border-line px-5 py-5 bg-surface/40",children:s.jsxs("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-2",children:[s.jsxs("div",{children:[s.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-wider text-cyan-400",children:"User Story Structure"}),s.jsxs("div",{className:"rounded-xl border border-line bg-surface2/80 p-4 text-xs leading-relaxed text-ink shadow-sm",children:[s.jsx("span",{className:"text-faint font-semibold",children:"As a "}),s.jsx("span",{className:"font-bold text-cyan-300",children:g.persona}),s.jsx("span",{className:"text-faint font-semibold",children:", I want to "}),s.jsx("span",{className:"font-bold text-white",children:g.action}),s.jsx("span",{className:"text-faint font-semibold",children:", so that "}),s.jsx("span",{className:"font-medium text-slate-200",children:g.benefit}),"."]}),v&&s.jsxs("button",{onClick:()=>t("analysis",v.id),className:"mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition",children:["Trace to ",v.refId," — ",v.title," ",s.jsx(Je,{className:"h-3.5 w-3.5"})]})]}),s.jsxs("div",{children:[s.jsxs("p",{className:"mb-2 text-xs font-bold uppercase tracking-wider text-cyan-400",children:["Gherkin Acceptance Criteria (",g.acceptanceCriteria.length,")"]}),s.jsx("ul",{className:"space-y-2.5",children:g.acceptanceCriteria.map((S,d)=>s.jsxs("li",{className:"rounded-xl border border-line bg-surface2/60 p-3.5 text-xs leading-relaxed text-slate-200",children:[s.jsxs("p",{className:"mb-1.5 font-mono text-[10px] font-bold text-cyan-400",children:["Scenario ",d+1]}),s.jsxs("div",{children:[s.jsx("span",{className:"font-bold text-teal-400",children:"Given "}),S.given]}),s.jsxs("div",{children:[s.jsx("span",{className:"font-bold text-cyan-400",children:"When "}),S.when]}),s.jsxs("div",{children:[s.jsx("span",{className:"font-bold text-emerald-400",children:"Then "}),S.then]})]},S.id))})]})]})})]},g.id)})})]})}const Fo=[{id:"r1",refId:"REQ-014",kind:"requirement",title:"Order cancellation window",coverage:"partial"},{id:"s1",refId:"US-014",kind:"story",title:"Cancel a recent order",coverage:"partial"},{id:"t1",refId:"TC-014-A",kind:"test",title:"Cancel within window succeeds",coverage:"covered"},{id:"r2",refId:"REQ-021",kind:"requirement",title:"Password complexity",coverage:"covered"},{id:"s2",refId:"US-021",kind:"story",title:"Create a secure password",coverage:"covered"},{id:"t2",refId:"TC-021-A",kind:"test",title:"Rejects short password",coverage:"covered"},{id:"t3",refId:"TC-021-B",kind:"test",title:"Live complexity checklist updates",coverage:"covered"},{id:"r4",refId:"REQ-007",kind:"requirement",title:"Guest checkout eligibility",coverage:"covered"},{id:"s3",refId:"US-007",kind:"story",title:"Check out without an account",coverage:"covered"},{id:"t4",refId:"TC-007-A",kind:"test",title:"Guest completes purchase",coverage:"covered"},{id:"r6",refId:"REQ-052",kind:"requirement",title:"2FA enrollment",coverage:"covered"},{id:"s4",refId:"US-052",kind:"story",title:"Enroll in 2FA",coverage:"covered"},{id:"s5",refId:"US-053",kind:"story",title:"Re-verify after device removal",coverage:"partial"},{id:"t5",refId:"TC-052-A",kind:"test",title:"QR enrollment flow",coverage:"covered"},{id:"r3",refId:"REQ-033",kind:"requirement",title:"Inventory sync latency",coverage:"missing"},{id:"r5",refId:"REQ-045",kind:"requirement",title:"Refund processing time",coverage:"missing"},{id:"r7",refId:"REQ-060",kind:"requirement",title:"Search result relevance",coverage:"missing"},{id:"r9",refId:"REQ-071",kind:"requirement",title:"Admin bulk export",coverage:"missing"},{id:"r13",refId:"REQ-096",kind:"requirement",title:"Wishlist item limit",coverage:"missing"},{id:"r10",refId:"REQ-039",kind:"requirement",title:"Tax calculation by region",coverage:"covered"},{id:"s7",refId:"US-039",kind:"story",title:"See accurate tax at checkout",coverage:"covered"},{id:"t6",refId:"TC-039-A",kind:"test",title:"Tax matches jurisdiction rate",coverage:"covered"}],eh=[{fromId:"r1",toId:"s1"},{fromId:"s1",toId:"t1"},{fromId:"r2",toId:"s2"},{fromId:"s2",toId:"t2"},{fromId:"s2",toId:"t3"},{fromId:"r4",toId:"s3"},{fromId:"s3",toId:"t4"},{fromId:"r6",toId:"s4"},{fromId:"r6",toId:"s5"},{fromId:"s4",toId:"t5"},{fromId:"r10",toId:"s7"},{fromId:"s7",toId:"t6"}],th={requirement:Ye,story:nd,test:nm},nh=[{key:"all",label:"All chains"},{key:"covered",label:"Covered"},{key:"partial",label:"Partial"},{key:"missing",label:"Missing"}];function Ss({node:e}){const t=th[e.kind],n=e.coverage==="covered"?"border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-300":e.coverage==="partial"?"border-amber-500/30 bg-amber-500/[0.08] text-amber-300":"border-rose-500/30 bg-rose-500/[0.08] text-rose-300";return s.jsxs("div",{className:`flex min-w-[200px] items-center gap-3 rounded-xl border px-3.5 py-2.5 ${n} transition-all`,children:[s.jsx("div",{className:"flex h-7 w-7 items-center justify-center rounded-lg bg-surface2/60 border border-line",children:s.jsx(t,{className:"h-3.5 w-3.5"})}),s.jsxs("div",{className:"min-w-0",children:[s.jsx("p",{className:"font-mono text-[10px] font-bold opacity-80",children:e.refId}),s.jsx("p",{className:"truncate text-xs font-semibold text-white",children:e.title})]})]})}function rh(){const[e,t]=b.useState("all"),[n,r]=b.useState([]);b.useEffect(()=>{_m().then(a=>{r(a.map(o=>({req:{id:`r-${o.requirement.id}`,refId:o.requirement.ref_id,kind:"requirement",title:o.requirement.title,coverage:o.requirement.coverage},stories:o.story?[{id:`s-${o.story.id}`,refId:o.story.ref_id,kind:"story",title:o.story.title,coverage:"covered"}]:[],tests:o.story?[{id:`t-${o.story.id}`,refId:`${o.story.ref_id}-T1`,kind:"test",title:"Acceptance criteria",coverage:"covered"}]:[]})))}).catch(()=>{const a=Fo.filter(o=>o.kind==="requirement");r(a.map(o=>{const u=eh.filter(c=>c.fromId===o.id).map(c=>c.toId);return{req:o,stories:Fo.filter(c=>u.includes(c.id)),tests:[]}}))})},[]);const l=n.filter(a=>e==="all"||a.req.coverage===e),i={covered:n.filter(a=>a.req.coverage==="covered").length,partial:n.filter(a=>a.req.coverage==="partial").length,missing:n.filter(a=>a.req.coverage==="missing").length};return s.jsxs("div",{className:"animate-fade-in space-y-6",children:[s.jsx(st,{eyebrow:"Verification Lineage",title:"Traceability Matrix",description:"Follow each requirement through to the generated user stories and tests that verify it."}),s.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[s.jsxs(B,{className:"p-5 border-emerald-500/25",children:[s.jsx("p",{className:"text-xs font-semibold text-emerald-400 uppercase tracking-wider",children:"Fully covered"}),s.jsx("p",{className:"mt-2 text-3xl font-black text-emerald-400",children:i.covered})]}),s.jsxs(B,{className:"p-5 border-amber-500/25",children:[s.jsx("p",{className:"text-xs font-semibold text-amber-400 uppercase tracking-wider",children:"Partially covered"}),s.jsx("p",{className:"mt-2 text-3xl font-black text-amber-400",children:i.partial})]}),s.jsxs(B,{className:"p-5 border-rose-500/25",children:[s.jsx("p",{className:"text-xs font-semibold text-rose-400 uppercase tracking-wider",children:"No coverage"}),s.jsx("p",{className:"mt-2 text-3xl font-black text-rose-400",children:i.missing})]})]}),s.jsx("div",{className:"flex w-fit items-center gap-1 rounded-xl border border-line bg-surface/80 p-1 shadow-sm",children:nh.map(a=>s.jsx("button",{onClick:()=>t(a.key),className:`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${e===a.key?"bg-gradient-to-r from-cyan-400 to-teal-400 text-[#070c18] shadow-sm":"text-muted hover:text-white"}`,children:a.label},a.key))}),s.jsxs(B,{children:[s.jsx(ke,{title:"Coverage chains",subtitle:`${l.length} requirement${l.length===1?"":"s"}`}),s.jsx("ul",{className:"divide-y divide-line/60",children:l.map(({req:a,stories:o,tests:u})=>s.jsxs("li",{className:"flex flex-wrap items-center gap-3 px-5 py-4 transition-colors hover:bg-cyan-500/[0.04]",children:[s.jsx(Ss,{node:a}),o.length?o.map(c=>s.jsxs("span",{className:"flex items-center gap-3",children:[s.jsx(Je,{className:"h-4 w-4 text-cyan-400/60"}),s.jsx(Ss,{node:c})]},c.id)):s.jsxs("span",{className:"flex items-center gap-3",children:[s.jsx(Je,{className:"h-4 w-4 text-faint"}),s.jsx("span",{className:"rounded-xl border border-dashed border-line bg-surface2/40 px-3.5 py-2.5 text-xs font-medium text-faint",children:"No story generated"})]}),u.map(c=>s.jsxs("span",{className:"flex items-center gap-3",children:[s.jsx(Je,{className:"h-4 w-4 text-cyan-400/60"}),s.jsx(Ss,{node:c})]},c.id)),s.jsx("div",{className:"ml-auto",children:s.jsx(Um,{state:a.coverage})})]},a.id))})]})]})}const _s=[{label:"Authentication",value:82,count:9,score:82},{label:"Payments",value:76,count:7,score:76},{label:"Dashboard",value:71,count:8,score:71},{label:"User Management",value:68,count:6,score:68},{label:"Notifications",value:63,count:5,score:63}];function Pt(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function lh(e,t){const n=e,r=String(n.label??n.category??n.module??n.name??`Module ${t+1}`),l=Pt(n.count??n.total??n.requirements??n.requirement_count,0),i=Pt(n.avgScore??n.avg_score??n.average_score??n.score??n.value,0);return{label:r,value:i,count:l,score:i}}function sh(e){const t=e||{};return{total:Pt(t.total??t.totalRequirements??t.total_requirements),clear:Pt(t.clear??t.clearRequirements??t.clear_requirements),ambiguous:Pt(t.ambiguous??t.ambiguousRequirements??t.ambiguous_requirements),highRisk:Pt(t.highRisk??t.high_risk??t.highRiskRequirements??t.high_risk_requirements),averageScore:Pt(t.averageScore??t.average_score??t.avgScore??t.avg_score)}}function ih(){const[e,t]=b.useState(null),[n,r]=b.useState(_s),[l,i]=b.useState(!0),[a,o]=b.useState("");async function u(){i(!0),o("");try{const[d,f]=await Promise.all([ka(),Cm()]);t(d),Array.isArray(f)&&f.length>0?r(f.map((h,w)=>lh(h,w))):r(_s)}catch(d){o(d instanceof Error?d.message:"Unable to load analytics."),r(_s)}finally{i(!1)}}b.useEffect(()=>{u()},[]);const c=b.useMemo(()=>sh(e),[e]),m=b.useMemo(()=>{const d=c.averageScore||(n.length?Math.round(n.reduce((h,w)=>h+w.score,0)/n.length):72);return[-7,-4,-6,-2,1,-1,2,0,3,2,5,4].map((h,w)=>({label:`W${w+1}`,value:Math.max(0,Math.min(100,d+h))}))},[c.averageScore,n]),x=b.useMemo(()=>n.filter(d=>d.label).map(d=>({label:d.label,value:Math.round(Math.max(0,Math.min(100,d.score)))})),[n]),p=c.total||n.reduce((d,f)=>d+f.count,0),g=c.clear,v=c.ambiguous,j=c.highRisk,S=c.averageScore||(n.length?Math.round(n.reduce((d,f)=>d+f.score,0)/n.length):0);return s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:"Workspace · intelligence",title:"Analytics",description:"Track requirement quality, risk concentration and engineering readiness across your workspace.",action:s.jsxs("button",{onClick:u,disabled:l,className:`
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/[.08]
              bg-white/[.025]
              px-3 py-2
              text-xs
              font-semibold
              text-muted
              transition
              hover:bg-white/[.06]
              hover:text-white
              disabled:opacity-50
            `,children:[s.jsx(sd,{className:`
                h-3.5 w-3.5
                ${l?"animate-spin":""}
              `}),"Refresh"]})}),a&&s.jsxs("div",{className:`
            mb-4
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-warn/20
            bg-warn/[.05]
            px-4 py-3
            text-xs
            text-warn
          `,children:[s.jsx(xr,{className:"h-4 w-4"}),s.jsx("span",{className:"flex-1",children:"Live analytics unavailable. Showing safe workspace data."}),s.jsx("button",{onClick:u,className:`
              rounded-lg
              border
              border-warn/20
              px-2.5 py-1.5
              text-[10px]
              font-semibold
            `,children:"Retry"})]}),s.jsxs("div",{className:`
          grid
          grid-cols-2
          gap-3
          lg:grid-cols-4
        `,children:[s.jsx(Hr,{icon:s.jsx(ad,{className:"h-4 w-4"}),label:"Requirements",value:p,description:"Tracked in workspace"}),s.jsx(Hr,{icon:s.jsx(Et,{className:"h-4 w-4"}),label:"Clear",value:g,description:"Engineering-ready",tone:"good"}),s.jsx(Hr,{icon:s.jsx(xr,{className:"h-4 w-4"}),label:"Ambiguous",value:v,description:"Need clarification",tone:"warn"}),s.jsx(Hr,{icon:s.jsx(om,{className:"h-4 w-4"}),label:"High risk",value:j,description:"Require attention",tone:"bad"})]}),s.jsxs("div",{className:`
          mt-4
          grid
          grid-cols-1
          gap-4
          xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]
        `,children:[s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"Quality trend",subtitle:"Workspace quality score over the latest analysis cycle.",action:s.jsxs("div",{className:`
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-good/15
                  bg-good/[.05]
                  px-2.5 py-1
                `,children:[s.jsx("span",{className:`
                    h-1.5 w-1.5
                    rounded-full
                    bg-good
                  `}),s.jsx("span",{className:`
                    text-[9px]
                    font-semibold
                    text-good
                  `,children:"Live"})]})}),s.jsxs("div",{className:`
              p-5
            `,children:[s.jsxs("div",{className:`
                mb-5
                flex
                items-end
                justify-between
              `,children:[s.jsxs("div",{children:[s.jsxs("div",{className:`
                    flex
                    items-baseline
                    gap-2
                  `,children:[s.jsx("span",{className:`
                      text-4xl
                      font-semibold
                      tracking-[-.05em]
                      text-white
                    `,children:S}),s.jsx("span",{className:`
                      text-xs
                      text-faint
                    `,children:"/ 100"})]}),s.jsxs("div",{className:`
                    mt-1
                    flex
                    items-center
                    gap-1.5
                    text-[10px]
                    text-good
                  `,children:[s.jsx(dm,{className:"h-3 w-3"}),"Quality baseline"]})]}),s.jsx(Lo,{className:`
                  h-5 w-5
                  text-sky-300
                `})]}),s.jsx("div",{className:`
                min-h-[280px]
              `,children:s.jsx(Bm,{data:m})})]})]}),s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"Quality by module",subtitle:"Average requirement score."}),s.jsxs("div",{className:`
              p-5
            `,children:[s.jsx(md,{data:x.length?x:[{label:"No data",value:0}]}),s.jsxs("div",{className:`
                mt-6
                rounded-2xl
                border
                border-white/[.06]
                bg-white/[.02]
                p-4
              `,children:[s.jsxs("div",{className:`
                  flex
                  items-center
                  justify-between
                `,children:[s.jsx("span",{className:`
                    text-[10px]
                    text-faint
                  `,children:"Strongest module"}),s.jsx("span",{className:`
                    text-[10px]
                    font-semibold
                    text-sky-200
                  `,children:n.length?[...n].sort((d,f)=>f.score-d.score)[0].label:"—"})]}),s.jsxs("div",{className:`
                  mt-2
                  flex
                  items-center
                  justify-between
                `,children:[s.jsx("span",{className:`
                    text-[10px]
                    text-faint
                  `,children:"Score"}),s.jsx("span",{className:`
                    font-mono
                    text-xs
                    font-bold
                    text-good
                  `,children:n.length?Math.round([...n].sort((d,f)=>f.score-d.score)[0].score):0})]})]})]})]})]}),s.jsxs("div",{className:`
          mt-4
          grid
          grid-cols-1
          gap-4
          md:grid-cols-3
        `,children:[s.jsx(Cs,{title:"Clarity coverage",value:p?Math.round(g/p*100):0,suffix:"%",description:"Requirements currently classified as clear.",tone:"good"}),s.jsx(Cs,{title:"Risk concentration",value:p?Math.round(j/p*100):0,suffix:"%",description:"Share of requirements currently marked high risk.",tone:"bad"}),s.jsx(Cs,{title:"Review queue",value:v+(c.total?Math.max(0,c.total-g-v-j):0),description:"Requirements that may need human review.",tone:"warn"})]}),s.jsxs(B,{glass:!0,className:`
          mt-4
          overflow-hidden
        `,children:[s.jsx(ke,{title:"Module intelligence",subtitle:"A compact view of requirement volume and quality."}),s.jsxs("div",{className:`
            overflow-x-auto
          `,children:[s.jsxs("div",{className:`
              grid
              min-w-[650px]
              grid-cols-[1fr_120px_120px_150px]
              gap-4
              border-b
              border-white/[.05]
              px-5 py-3
              text-[9px]
              font-semibold
              uppercase
              tracking-[.14em]
              text-faint
            `,children:[s.jsx("span",{children:"Module"}),s.jsx("span",{children:"Requirements"}),s.jsx("span",{children:"Quality"}),s.jsx("span",{children:"Readiness"})]}),s.jsx("div",{className:`
              min-w-[650px]
            `,children:n.map(d=>{const f=d.score>=80?"Ready":d.score>=60?"Review":"At risk",h=d.score>=80?"text-good bg-good/[.06] border-good/15":d.score>=60?"text-warn bg-warn/[.06] border-warn/15":"text-bad bg-bad/[.06] border-bad/15";return s.jsxs("div",{className:`
                      grid
                      grid-cols-[1fr_120px_120px_150px]
                      items-center
                      gap-4
                      border-b
                      border-white/[.045]
                      px-5 py-4
                      transition
                      last:border-b-0
                      hover:bg-white/[.025]
                    `,children:[s.jsxs("div",{children:[s.jsx("p",{className:`
                          text-xs
                          font-semibold
                        `,children:d.label}),s.jsx("p",{className:`
                          mt-1
                          text-[9px]
                          text-faint
                        `,children:"Requirement quality profile"})]}),s.jsx("span",{className:`
                        font-mono
                        text-xs
                        text-muted
                      `,children:d.count}),s.jsx("span",{className:`
                        font-mono
                        text-xs
                        font-bold
                        ${d.score>=80?"text-good":d.score>=60?"text-warn":"text-bad"}
                      `,children:Math.round(d.score)}),s.jsx("span",{className:`
                        inline-flex
                        w-fit
                        rounded-full
                        border
                        px-2.5 py-1
                        text-[9px]
                        font-semibold
                        ${h}
                      `,children:f})]},d.label)})})]})]}),s.jsxs("div",{className:`
          mt-4
          flex
          items-center
          gap-2
          text-[9px]
          text-faint
        `,children:[s.jsx(Lo,{className:"h-3 w-3"}),"Analytics update automatically when requirements are created or analyzed."]})]})}function Hr({icon:e,label:t,value:n,description:r,tone:l="default"}){const i=l==="good"?"text-good bg-good/[.07]":l==="warn"?"text-warn bg-warn/[.07]":l==="bad"?"text-bad bg-bad/[.07]":"text-sky-300 bg-sky-400/[.07]",a=l==="good"?"text-good":l==="warn"?"text-warn":l==="bad"?"text-bad":"text-white";return s.jsxs("div",{className:`
        rounded-2xl
        border
        border-white/[.07]
        bg-white/[.025]
        p-4
        transition
        hover:border-white/[.12]
        hover:bg-white/[.04]
      `,children:[s.jsx("div",{className:`
          flex
          h-8 w-8
          items-center
          justify-center
          rounded-xl
          ${i}
        `,children:e}),s.jsx("p",{className:`
          mt-4
          text-[9px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        `,children:t}),s.jsx("p",{className:`
          mt-1
          text-2xl
          font-semibold
          tracking-[-.04em]
          ${a}
        `,children:n}),s.jsx("p",{className:`
          mt-1
          text-[9px]
          text-faint
        `,children:r})]})}function Cs({title:e,value:t,suffix:n,description:r,tone:l}){const i=l==="good"?"text-good":l==="warn"?"text-warn":"text-bad";return s.jsxs(B,{glass:!0,className:"p-5",children:[s.jsx("p",{className:`
          text-[9px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        `,children:e}),s.jsxs("p",{className:`
          mt-3
          text-3xl
          font-semibold
          tracking-[-.05em]
          ${i}
        `,children:[t,n&&s.jsx("span",{className:`
              ml-1
              text-sm
              text-faint
            `,children:n})]}),s.jsx("p",{className:`
          mt-2
          text-[10px]
          leading-5
          text-muted
        `,children:r})]})}function ah({onNavigate:e}){const[t,n]=b.useState(""),[r,l]=b.useState(""),[i,a]=b.useState("Authentication"),[o,u]=b.useState("Functional"),[c,m]=b.useState("Medium"),[x,p]=b.useState(!1),[g,v]=b.useState(""),[j,S]=b.useState(!1);async function d(f){f.preventDefault();const h=t.trim(),w=r.trim();if(!h){v("Please enter a requirement title.");return}if(!w){v("Please describe the requirement before submitting.");return}if(w.length<10){v("Requirement description should contain a little more detail.");return}p(!0),v(""),S(!1);try{const y=await ja({title:h,text:w,module:i,type:o,priority:c});try{await gr({requirement_id:y.id,refId:y.ref_id,title:y.title,text:y.text})}catch{}S(!0),window.setTimeout(()=>{e("analysis",String(y.id))},500)}catch(y){v(y instanceof Error?y.message:"Unable to create the requirement.")}finally{p(!1)}}return s.jsxs("div",{className:"animate-fade-up",children:[s.jsx(st,{eyebrow:"Requirements · intake",title:"New Requirement",description:"Capture a requirement and let RequireClear turn it into an engineering-ready specification.",action:s.jsxs("button",{type:"button",onClick:()=>e("requirements"),className:`
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/[.08]
              bg-white/[.025]
              px-3 py-2
              text-xs
              text-muted
              transition
              hover:bg-white/[.06]
              hover:text-white
            `,children:[s.jsx(td,{className:"h-3.5 w-3.5"}),"Back to requirements"]})}),s.jsxs("div",{className:`
          grid
          grid-cols-1
          gap-4
          xl:grid-cols-[minmax(0,1fr)_340px]
        `,children:[s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"Requirement details",subtitle:"Describe the intended behavior as clearly as possible.",action:s.jsx(Ye,{className:`
                  h-4 w-4
                  text-sky-300
                `})}),s.jsxs("form",{onSubmit:d,className:"p-5",children:[s.jsxs("div",{className:"mb-5",children:[s.jsx("label",{htmlFor:"req-title",className:`
                  mb-2
                  block
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[.14em]
                  text-faint
                `,children:"Requirement title"}),s.jsx("input",{id:"req-title",value:t,onChange:f=>n(f.target.value),placeholder:"e.g. Password reset via verified email",disabled:x,className:`
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4
                  text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-faint
                  focus:border-sky-400/30
                  focus:bg-white/[.04]
                  disabled:opacity-50
                `})]}),s.jsxs("div",{className:"mb-5",children:[s.jsxs("div",{className:`
                  mb-2
                  flex
                  items-center
                  justify-between
                `,children:[s.jsx("label",{htmlFor:"req-description",className:`
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[.14em]
                    text-faint
                  `,children:"Requirement description"}),s.jsxs("span",{className:`
                    text-[9px]
                    text-faint
                  `,children:[r.length," characters"]})]}),s.jsx("textarea",{id:"req-description",value:r,onChange:f=>l(f.target.value),placeholder:"Describe what the system should do, who uses it, when it happens, and what outcome is expected...",disabled:x,rows:10,className:`
                  w-full
                  resize-y
                  rounded-2xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4 py-3
                  text-[13px]
                  leading-7
                  text-white
                  outline-none
                  transition
                  placeholder:text-faint
                  focus:border-sky-400/30
                  focus:bg-white/[.04]
                  disabled:opacity-50
                `}),s.jsx("p",{className:`
                  mt-2
                  text-[10px]
                  leading-5
                  text-faint
                `,children:"Tip: Include the actor, expected behavior, conditions and measurable outcome. RequireClear will identify missing or ambiguous details."})]}),s.jsxs("div",{className:`
                grid
                grid-cols-1
                gap-4
                md:grid-cols-3
              `,children:[s.jsx(Es,{label:"Module",value:i,onChange:a,disabled:x,options:["Authentication","Payments","Dashboard","User Management","Notifications","Reports","Search","API","Other"]}),s.jsx(Es,{label:"Requirement type",value:o,onChange:u,disabled:x,options:["Functional","Non-functional","Business","Technical","Security"]}),s.jsx(Es,{label:"Priority",value:c,onChange:m,disabled:x,options:["Low","Medium","High","Critical"]})]}),g&&s.jsx("div",{className:`
                  mt-5
                  rounded-2xl
                  border
                  border-bad/20
                  bg-bad/[.06]
                  px-4 py-3
                  text-xs
                  leading-5
                  text-bad
                `,children:g}),j&&s.jsxs("div",{className:`
                  mt-5
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-good/20
                  bg-good/[.05]
                  px-4 py-3
                  text-xs
                  text-good
                `,children:[s.jsx(Et,{className:"h-4 w-4"}),"Requirement created. Opening analysis..."]}),s.jsxs("div",{className:`
                mt-6
                flex
                flex-col-reverse
                gap-3
                sm:flex-row
                sm:items-center
                sm:justify-end
              `,children:[s.jsx("button",{type:"button",disabled:x,onClick:()=>e("requirements"),className:`
                  rounded-xl
                  border
                  border-white/[.08]
                  bg-white/[.025]
                  px-4 py-2.5
                  text-xs
                  font-semibold
                  text-muted
                  transition
                  hover:bg-white/[.06]
                  hover:text-white
                  disabled:opacity-40
                `,children:"Cancel"}),s.jsxs("button",{type:"submit",disabled:x||j,className:`
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-sky-400
                  to-violet-400
                  px-5 py-2.5
                  text-xs
                  font-bold
                  text-[#050811]
                  shadow-[0_0_30px_rgba(99,102,241,.18)]
                  transition
                  hover:-translate-y-0.5
                  hover:shadow-[0_0_40px_rgba(99,102,241,.3)]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                `,children:[x?s.jsx(mr,{className:`
                      h-3.5 w-3.5
                      animate-spin
                    `}):s.jsx(We,{className:`
                      h-3.5 w-3.5
                    `}),x?"Creating...":"Create & Analyze"]})]})]})]}),s.jsxs("div",{className:"space-y-4",children:[s.jsxs(B,{glass:!0,className:"overflow-hidden",children:[s.jsx(ke,{title:"What happens next?",subtitle:"RequireClear automatically prepares the requirement for engineering review."}),s.jsxs("div",{className:"space-y-1 p-4",children:[s.jsx(Vr,{number:"01",title:"Create",description:"Your requirement is saved to the workspace."}),s.jsx(Vr,{number:"02",title:"Analyze",description:"RequireClear evaluates clarity, completeness, testability and consistency."}),s.jsx(Vr,{number:"03",title:"Improve",description:"The system generates clarification guidance and an improved specification."}),s.jsx(Vr,{number:"04",title:"Handoff",description:"A user story and acceptance criteria are prepared for engineering."})]})]}),s.jsx(B,{glass:!0,className:`
              overflow-hidden
              border-violet-400/10
            `,children:s.jsxs("div",{className:"p-5",children:[s.jsx("div",{className:`
                  flex
                  h-9 w-9
                  items-center
                  justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-sky-400/15
                  to-violet-400/15
                `,children:s.jsx(We,{className:`
                    h-4 w-4
                    text-violet-200
                  `})}),s.jsx("h3",{className:`
                  mt-4
                  text-sm
                  font-semibold
                `,children:"Write for the analyzer"}),s.jsx("p",{className:`
                  mt-2
                  text-[11px]
                  leading-6
                  text-muted
                `,children:"Avoid vague phrases such as “fast”, “easy to use” or “as soon as possible”. Give RequireClear something measurable to evaluate."}),s.jsxs("div",{className:`
                  mt-4
                  rounded-xl
                  border
                  border-white/[.06]
                  bg-white/[.025]
                  p-3
                `,children:[s.jsx("p",{className:`
                    text-[9px]
                    uppercase
                    tracking-[.12em]
                    text-faint
                  `,children:"Example"}),s.jsx("p",{className:`
                    mt-2
                    text-[10px]
                    leading-5
                    text-muted
                  `,children:"“When a customer requests a password reset, the system shall send a verification link to the registered email address and expire the link after 15 minutes.”"})]})]})})]})]})]})}function Es({label:e,value:t,onChange:n,options:r,disabled:l}){return s.jsxs("div",{children:[s.jsx("label",{className:`
          mb-2
          block
          text-[10px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        `,children:e}),s.jsx("select",{value:t,onChange:i=>n(i.target.value),disabled:l,className:`
          h-10
          w-full
          appearance-none
          rounded-xl
          border
          border-white/[.08]
          bg-[#080d18]
          px-3
          text-xs
          text-white
          outline-none
          transition
          focus:border-sky-400/30
          disabled:opacity-50
        `,children:r.map(i=>s.jsx("option",{value:i,className:"bg-[#080d18]",children:i},i))})]})}function Vr({number:e,title:t,description:n}){return s.jsxs("div",{className:`
        flex
        gap-3
        rounded-xl
        p-3
        transition
        hover:bg-white/[.025]
      `,children:[s.jsx("div",{className:`
          flex
          h-7 w-7
          shrink-0
          items-center
          justify-center
          rounded-lg
          border
          border-white/[.07]
          bg-white/[.025]
          font-mono
          text-[8px]
          text-sky-300
        `,children:e}),s.jsxs("div",{children:[s.jsx("p",{className:`
            text-xs
            font-semibold
          `,children:t}),s.jsx("p",{className:`
            mt-1
            text-[10px]
            leading-5
            text-faint
          `,children:n})]})]})}function oh(){const[e,t]=b.useState("landing"),[n,r]=b.useState(null),[l,i]=b.useState(null),[a,o]=b.useState(!1),[u,c]=b.useState(()=>Nn.filter(x=>x.status==="flagged").length);b.useEffect(()=>{ka().then(x=>c(x.flagged??u)).catch(()=>{})},[e]);function m(x,p){t(x),x==="analysis"&&p&&r(p),x==="stories"&&p&&i(p),window.scrollTo({top:0,behavior:"smooth"})}return b.useEffect(()=>{const x=p=>{var g,v;p.key==="/"&&((g=document.activeElement)==null?void 0:g.tagName)!=="INPUT"&&((v=document.activeElement)==null?void 0:v.tagName)!=="TEXTAREA"&&(p.preventDefault(),o(!0)),p.key==="Escape"&&o(!1)};return addEventListener("keydown",x),()=>removeEventListener("keydown",x)},[]),e==="landing"?s.jsx(Tm,{onAnalyze:()=>m("analyze"),onDemo:()=>m("overview")}):s.jsxs(gm,{page:e,onNavigate:m,flaggedCount:u,onSearchClick:()=>o(!0),onNewRequirement:()=>m("new-requirement"),onAnalyze:()=>m("analyze"),children:[e==="analyze"&&s.jsx(zm,{onNavigate:m})," ",e==="overview"&&s.jsx(Wm,{onNavigate:m})," ",e==="requirements"&&s.jsx(Vm,{onNavigate:m})," ",e==="analysis"&&s.jsx(Ym,{requirementId:n,onNavigate:m})," ",e==="stories"&&s.jsx(Jm,{initialId:l,onNavigate:m})," ",e==="traceability"&&s.jsx(rh,{})," ",e==="analytics"&&s.jsx(ih,{})," ",e==="new-requirement"&&s.jsx(ah,{onNavigate:m})," ",a&&s.jsx(Rm,{onClose:()=>o(!1),onSelect:x=>{m("analysis",x),o(!1)}})]})}class uh extends b.Component{constructor(){super(...arguments);Na(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(n){return{hasError:!0,message:n.message}}componentDidCatch(n,r){console.error(n)}render(){return this.state.hasError?s.jsx("div",{className:"min-h-screen bg-paper p-8 text-ink",children:s.jsxs("div",{className:"mx-auto mt-20 max-w-lg rounded-2xl border hairline bg-surface p-7",children:[s.jsx("p",{className:"font-mono text-2xs uppercase tracking-[.16em] text-bad",children:"UI recovery"}),s.jsx("h1",{className:"mt-2 text-xl font-semibold",children:"RequireClear hit an unexpected error."}),s.jsx("p",{className:"mt-2 text-sm text-muted",children:"Refresh the page to recover. The error was isolated from the rest of the application."}),s.jsx("pre",{className:"mt-4 overflow-auto rounded-xl bg-black/30 p-3 text-xs text-faint",children:this.state.message}),s.jsx("button",{onClick:()=>location.reload(),className:"mt-5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-paper",children:"Reload RequireClear"})]})}):this.props.children}}Rs.createRoot(document.getElementById("root")).render(s.jsx(Td.StrictMode,{children:s.jsx(uh,{children:s.jsx(oh,{})})}));
